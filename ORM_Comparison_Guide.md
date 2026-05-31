# So sánh chi tiết ORM trong Node.js: Prisma vs Mongoose

Tài liệu này giải thích chi tiết sự khác biệt về cách triển khai, kiến trúc và tư duy khi sử dụng 2 công cụ kết nối Database lớn nhất hiện nay trong hệ sinh thái Node.js.

## 1. Bản chất công nghệ

| Tiêu chí | Mongoose | Prisma |
| :--- | :--- | :--- |
| **Loại CSDL** | NoSQL (MongoDB) | SQL (MySQL, PostgreSQL, SQLite, SQL Server) & MongoDB (bản mới hỗ trợ) |
| **Loại thư viện** | ODM (Object-Document Mapper) | Thế hệ mới ORM (Tự định nghĩa là Next-generation Node.js and TypeScript ORM) |
| **Cách định nghĩa Schema** | Viết bằng JavaScript/TypeScript thông qua `new mongoose.Schema({})` | Viết bằng ngôn ngữ riêng biệt: **Prisma Schema Language** (đuôi `.prisma`) |
| **Kiểu dữ liệu (Types)** | Cần tự thiết lập Types nếu dùng TypeScript. Rất lỏng lẻo vì bản chất NoSQL. | Type-safe 100%. Prisma tự động sinh (generate) Types dựa vào file schema, đảm bảo lúc gõ code không bao giờ lỗi type. |

---

## 2. Cách định nghĩa Dữ liệu (Schema)

### Mongoose (Tư duy Object)
Với Mongoose, bạn khai báo các ràng buộc (Validation) trực tiếp trong file JS. Vì MongoDB là "Schemaless" (không ràng buộc cứng cấu trúc), Mongoose phải đứng ra làm lớp bảo vệ này.
```javascript
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
```
*Đặc điểm:* Validate dữ liệu ở TẦNG APPLICATION (Node.js). CSDL MongoDB bên dưới không hề cấm lưu một document rác nếu bạn vô tình bỏ qua Mongoose.

### Prisma (Tư duy Declarative)
Prisma thiết kế một ngôn ngữ riêng rất trực quan. Sau khi viết xong, bạn chạy lệnh `prisma db push` (hoặc `migrate`), nó sẽ lấy cấu trúc này xuống ép trực tiếp lên Database.
```prisma
model User {
  id       Int    @id @default(autoincrement())
  email    String @unique
  password String
}
```
*Đặc điểm:* Validate dữ liệu ở TẦNG DATABASE. An toàn tuyệt đối ở mọi cấp độ.

---

## 3. Cách truy vấn Dữ liệu (Querying)

### Mongoose:
Cú pháp y hệt như đang truy vấn trực tiếp trên MongoDB shell (dạng JSON).
*   **Tìm một:** `User.findOne({ email: 'a@a.com' })`
*   **Tạo mới:** `User.create({ email, password })`
*   **Vấn đề:** Mặc định Mongoose sẽ trả về TOÀN BỘ dữ liệu của document (bao gồm cả password). Nếu muốn bỏ trường password, bạn phải gọi thêm `.select('-password')` hoặc biến document đó thành object JS thường (`.toObject()`) rồi `delete obj.password`.

### Prisma:
Cú pháp siêu thân thiện, có gợi ý code (IntelliSense) hoàn hảo.
*   **Tìm một:** `prisma.user.findUnique({ where: { email: 'a@a.com' } })`
*   **Tạo mới:** `prisma.user.create({ data: { email, password } })`
*   **Điểm mạnh vượt trội (Select & Include):** Prisma cho phép lọc dữ liệu ngay trong lúc gọi hàm để tiết kiệm dung lượng mạng.
```javascript
const user = await prisma.user.create({
    data: { email, password },
    select: { id: true, email: true } // SẼ KHÔNG BAO GIỜ TRẢ VỀ PASSWORD!
});
```

---

## 4. Nên chọn công cụ nào khi đi làm thực tế?

1.  **Dự án Startup / Xây dựng nhanh (Rapid Prototyping) / Cần lưu dữ liệu phi cấu trúc (Log, Chat, Analytics):** 
    👉 Chắc chắn chọn **MongoDB + Mongoose**. Tốc độ phát triển siêu nhanh, đổi cấu trúc DB không cần suy nghĩ nhiều.
2.  **Dự án Doanh nghiệp (Enterprise) / Cần tính toàn vẹn dữ liệu cao (Tài chính, Đơn hàng, Quản trị Nhân sự):** 
    👉 Bắt buộc dùng CSDL Quan hệ (SQL). Và trong mảng này hiện tại **Prisma** đang là xu hướng số 1, đánh bại hoàn toàn các đối thủ cũ như Sequelize về trải nghiệm cho Developer.

*(Ghi chú: Nếu có cơ hội phỏng vấn, hãy nhấn mạnh rằng Prisma có "Type-Safety" tự sinh ra từ schema, nó giúp giảm thiểu đến 90% các lỗi runtime ngớ ngẩn do sai tên trường hay sai kiểu dữ liệu)*
