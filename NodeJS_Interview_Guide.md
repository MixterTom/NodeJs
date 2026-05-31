# Hướng dẫn Phỏng vấn Node.js & Giải thích Kiến trúc Dự án

Chào bạn, đây là tài liệu tổng hợp những kiến thức cốt lõi nhất về Node.js dựa trên dự án chúng ta vừa xây dựng. Tài liệu này sẽ giúp bạn hình dung toàn bộ luồng đi của dữ liệu, cách tổ chức code chuyên nghiệp, và cách trả lời các câu hỏi phỏng vấn thường gặp.

---

## 1. Cấu trúc và Kiến trúc Dự án (Controller - Service - Model)

Bạn hoàn toàn đúng! Trong thực tế, để tuân thủ chặt chẽ tính đóng gói và Single Responsibility Principle (nguyên lý đơn trách nhiệm) của OOP, kiến trúc chuẩn nhất thường được chia làm 3 lớp (3-Tier Architecture):

*   **`controllers/` (Presentation/Transport Layer)**: Chỉ làm duy nhất một việc là nhận HTTP Request (`req.body`, `req.params`), kiểm tra tính hợp lệ sơ bộ, gọi xuống Service, và trả về HTTP Response (VD: `res.status(200).json()`).
*   **`services/` (Business Logic Layer)**: *Đây là lớp mình vừa bổ sung vào dự án (file `authService.js`).* Toàn bộ "chất xám", logic nghiệp vụ (như kiểm tra email trùng, băm mật khẩu, tạo token) đều nằm ở đây. Tách ra như vậy giúp bạn có thể tái sử dụng logic này ở nhiều nơi khác nhau mà không bị dính dáng đến Request/Response của HTTP.
*   **`models/` (Data Access Layer / Repository)**: Chịu trách nhiệm tương tác trực tiếp với Database.

**Lập trình Hướng đối tượng (OOP) trong Node.js:**
Node.js hoàn toàn hỗ trợ OOP rất mạnh mẽ thông qua ES6 Classes. Như bạn thấy trong bản cập nhật mình vừa làm, mình đã chuyển đổi `AuthController` và `AuthService` thành các `class`. Điều này giúp code gọn gàng hơn, hỗ trợ tính kế thừa (Inheritance) và tiêm phụ thuộc (Dependency Injection) rất tốt như các ngôn ngữ Java/C#.

---

## 1.5. Node.js có ORM không?

**Câu trả lời là CÓ, và rất nhiều!**
Trong dự án này mình đang dùng `node-persist` (lưu file trực tiếp) để bạn dễ hình dung. Nhưng với dự án thực tế dùng SQL/NoSQL, người ta gần như luôn dùng ORM/ODM.

**ORM (Object-Relational Mapping)** dùng cho CSDL quan hệ (SQL):
1.  **Sequelize**: Lâu đời và phổ biến nhất trong Node.js. Hỗ trợ MySQL, PostgreSQL, SQLite. Rất mạnh nhưng đôi khi hơi nặng.
2.  **Prisma**: ORM thế hệ mới, hiện đang được coi là **"vua" ORM** của hệ sinh thái Node.js/TypeScript. Nó tự động sinh ra Type an toàn, truy vấn siêu nhanh và dễ viết. Nếu đi phỏng vấn bạn nhắc đến Prisma sẽ được đánh giá cực cao.
3.  **TypeORM**: Thường được sử dụng kèm với framework NestJS, có syntax dùng Decorators (`@Entity`, `@Column`) rất giống với Hibernate của Java hay Entity Framework của C#.

**ODM (Object-Document Mapping)** dùng cho CSDL NoSQL (MongoDB):
1.  **Mongoose**: Tiêu chuẩn vàng để làm việc với MongoDB trong Node.js. Nó giúp định nghĩa Schema và Validation rất trực quan.

---

## 2. Authentication & JWT (JSON Web Token)

Chức năng Đăng nhập & Đăng ký đã được xây dựng giống 100% dự án thực tế.

### Luồng Đăng nhập (Login Flow)
1.  Người dùng gửi Email & Password lên `/api/auth/login`.
2.  `authController` tìm User trong DB theo Email.
3.  So sánh Password (dùng `bcryptjs.compare` vì Password trong DB đã được băm - hashed).
4.  Nếu đúng, dùng `jsonwebtoken` (`jwt.sign`) tạo ra một Token (chứa thông tin ID user) và ký bằng `JWT_SECRET` lấy từ file `.env`.
5.  Trả Token về cho client. Client sẽ lưu vào LocalStorage/Cookie.

### Luồng Xác thực (JWT Verification Flow)
Khi User muốn gọi API bảo mật (như `/api/users`), họ phải đính kèm Token vào Header (`Authorization: Bearer <token>`).
1.  Request đi qua `authMiddleware` trước.
2.  Middleware lấy Token ra, dùng `jwt.verify` với `JWT_SECRET` để giải mã.
3.  Nếu Token hợp lệ (không bị giả mạo, chưa hết hạn), nó sẽ gắn thông tin user vào `req.user` và gọi hàm `next()` để chuyển tiếp đến `userController`.
4.  Nếu Token sai, trả về lỗi 401 Unauthorized ngay lập tức.

### Câu hỏi phỏng vấn về JWT:
*   **Q:** JWT gồm mấy phần? **A:** 3 phần (Header, Payload chứa data, Signature để chống giả mạo).
*   **Q:** Lưu JWT ở đâu trên Frontend? **A:** Thường lưu ở `HttpOnly Cookies` (để chống XSS) hoặc `LocalStorage` (nhưng dễ bị tấn công XSS).
*   **Q:** Có nên lưu Password hoặc dữ liệu nhạy cảm vào JWT Payload không? **A:** KHÔNG. Payload chỉ được encode dạng Base64 (ai cũng đọc được), KHÔNG phải mã hóa.

---

## 3. Unit Test (Jest & Supertest)

Viết Unit Test chứng tỏ bạn là một lập trình viên có kinh nghiệm, quan tâm đến chất lượng code.

*   **Jest**: Framework chạy test, cung cấp các hàm `describe` (gom nhóm test), `it` (từng case cụ thể), `expect` (kỳ vọng kết quả).
*   **Supertest**: Thư viện dùng để giả lập gọi HTTP request (GET, POST...) vào ứng dụng Express mà không cần phải thực sự mở port server.

*Trong file `tests/auth.test.js` và `tests/user.test.js`, chúng ta đã test các kịch bản:*
1.  Đăng ký thành công -> Expect trả về 201 Created.
2.  Đăng ký trùng Email -> Expect trả về 400 Bad Request.
3.  Đăng nhập sai Pass -> Expect trả về 401 Unauthorized.
4.  Gọi API `/api/users` mà không có Token -> Expect trả về 401.

---

## 4. Các câu hỏi lý thuyết Node.js cốt lõi thường gặp nhất

Để pass phỏng vấn Node.js, bạn BẮT BUỘC phải hiểu rõ các khái niệm này:

**1. Node.js là gì? Đặc điểm chính?**
> Là môi trường chạy JavaScript bên ngoài trình duyệt (dựa trên V8 Engine của Chrome). Đặc điểm: Single-threaded (đơn luồng), Non-blocking I/O (I/O không chặn), Asynchronous (Bất đồng bộ), Event-driven (Hướng sự kiện).

**2. Giải thích Event Loop trong Node.js?**
> Event Loop là cơ chế giúp Node.js thực hiện các hoạt động I/O không chặn dù chỉ có một luồng. Khi có một tác vụ nặng (như đọc file, gọi DB), Node.js giao việc đó cho hệ điều hành xử lý dưới nền (Thread pool). Khi xong, OS báo lại cho Event Loop, Event Loop sẽ đẩy callback của tác vụ đó vào hàng đợi (Callback Queue) để Call Stack thực thi khi Call Stack trống.

**3. Sự khác biệt giữa `process.nextTick()` và `setImmediate()`?**
> `process.nextTick()` được ưu tiên chạy ngay lập tức sau khi operation hiện tại hoàn thành, trước khi Event Loop chuyển sang phase tiếp theo. `setImmediate()` được xếp hàng để chạy trong phase Check của Event Loop (sau phase I/O callbacks).

**4. Middleware trong Express là gì?**
> Là các hàm có quyền truy cập vào request object (`req`), response object (`res`), và hàm `next()`. Nhiệm vụ: Chỉnh sửa req/res, kết thúc chu kỳ request-response (như trả về lỗi 401 ở file authMiddleware), hoặc gọi `next()` để chuyển sang middleware tiếp theo.

**5. Cách xử lý lỗi (Error Handling) tốt nhất trong Express?**
> Sử dụng **Global Error Handler Middleware**. Đây là một middleware có 4 tham số `(err, req, res, next)`. Mọi lỗi trong catch blocks sẽ gọi `next(error)` để đẩy lỗi về middleware tập trung này xử lý và trả về JSON chuẩn hóa (như file `errorHandler.js` trong dự án).

---

Hy vọng tài liệu này kết hợp với source code dự án sẽ giúp bạn tự tin vượt qua bất kỳ buổi phỏng vấn Node.js nào!
