# Giải Thích Cấu Trúc Database (Prisma Schema)

Tài liệu này giải thích chi tiết cấu trúc file `src/models/schema.prisma`. Đây là "trái tim" của hệ thống khi sử dụng Prisma ORM, đóng vai trò như bản thiết kế (blueprint) định nghĩa các bảng và mối quan hệ trong cơ sở dữ liệu.

---

## 1. Phần Cấu Hình Khởi Tạo (Configuration)
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```
* **`generator client`**: Lệnh này báo cho Prisma biết: *"Sau khi đọc xong file này, hãy tự động sinh ra thư viện JavaScript (Prisma Client) để sử dụng trong code Node.js"*. (Đây là cơ chế giúp bạn gõ `prisma.user.findFirst()` và có auto-complete).
* **`datasource db`**: Khai báo hệ quản trị CSDL đang dùng. Ở đây hệ thống đang dùng **SQLite** (một loại CSDL dạng file siêu nhẹ), và file CSDL đó được lưu tại `./dev.db`.

---

## 2. Định nghĩa các Thực Thể (Models)
Từ khóa `model` trong Prisma tương đương với việc tạo một Bảng (Table) trong SQL.

### A. Bảng Người Dùng (`User`)
Bảng này dùng để lưu thông tin tài khoản đăng nhập và phân quyền.
* **Các Attribute (Thuộc tính):** Dùng các kiểu dữ liệu cơ bản như `Int`, `String`, `DateTime`.
* `@id @default(autoincrement())`: Đánh dấu trường `id` là Khóa chính (Primary Key) và tự động tăng dần (1, 2, 3...).
* `@unique`: Đảm bảo không có 2 user nào đăng ký cùng một `email` (Không trùng lặp).
* `@default("Active")`: Gán giá trị mặc định cho cột nếu lúc tạo mới không truyền dữ liệu vào.

### B. Bảng Phòng Chiếu (`CinemaRoom`)
Bảng này lưu thông tin tổng quan của một phòng chiếu phim.
* **Quy tắc Ánh Xạ Tên (`@map` và `@@map`)**:
  * Code Node.js thường viết theo chuẩn `camelCase` (ví dụ: `cinemaRoomId`).
  * Database chuẩn SQL thường viết hoa có gạch dưới `SNAKE_CASE` (ví dụ: `CINEMA_ROOM_ID`). 
  * ➔ Lệnh `@map("TÊN_CỘT_DB")` giúp "phiên dịch" giữa 2 chuẩn này. Trong code JS gọi là `cinemaRoomId`, nhưng khi lưu xuống DB sẽ vào cột `CINEMA_ROOM_ID`. Tương tự, `@@map("CINEMA_ROOM")` dùng để ép tên Bảng trong DB.
* **Mối Quan Hệ (Relationships)**:
  ```prisma
  seats       Seat[]
  roomDetails CinemaRoomDetail[]
  ```
  Khai báo mảng `[]` báo cho Prisma biết đây là quan hệ **1 - Nhiều (1 to Many)**: *"1 Phòng chiếu sẽ có Nhiều Ghế (Seat) và có Nhiều Chi tiết ngày chiếu (CinemaRoomDetail)"*.

### C. Bảng Ghế Ngồi (`Seat`)
Bảng này lưu trạng thái từng chiếc ghế cụ thể trong rạp.
* `cinemaRoomId`: Đây là **Khóa ngoại (Foreign Key)**, lưu lại ID của phòng chiếu mà chiếc ghế này được đặt vào.
* **Định nghĩa Ràng Buộc Quan Hệ**:
  ```prisma
  cinemaRoom CinemaRoom @relation(fields: [cinemaRoomId], references: [cinemaRoomId], onDelete: Cascade)
  ```
  * Lệnh `@relation` là cốt lõi để liên kết 2 bảng. Nó quy định: Cột `cinemaRoomId` của bảng `Seat` sẽ trỏ (tham chiếu) tới cột `cinemaRoomId` của bảng `CinemaRoom`.
  * **`onDelete: Cascade`** (Rất quan trọng): Nghĩa là nếu bạn **xóa một Phòng Chiếu**, toàn bộ **Ghế** thuộc phòng đó trong bảng này sẽ bị **xóa sạch tự động** theo. Giúp CSDL không bị rác.

### D. Bảng Chi Tiết Phòng Chiếu (`CinemaRoomDetail`)
Bảng này dùng để thiết lập giá vé (`roomRate`) cho phòng chiếu tùy theo từng ngày cụ thể (`activeDate`).
* Giống bảng `Seat`, bảng này cũng chứa Khóa ngoại `cinemaRoomId` và nối ngược vào `CinemaRoom` với cơ chế xóa `Cascade`.
* Cột `activeDate` có thêm `@db.Date`: Yêu cầu Database ép kiểu chỉ lưu "Ngày/Tháng/Năm" (bỏ qua phần Giờ/Phút/Giây) thay vì lấy toàn bộ chuỗi thời gian DateTime thông thường.

---

## 3. Tổng Quan Kiến Trúc (ERD)
Tóm tắt luồng dữ liệu rạp chiếu phim hiện tại:
1. **[Phòng Chiếu]** (1) ➔ (N) **[Ghế]** *(Mỗi ghế có thông tin dòng, cột, loại ghế VIP/Thường, trạng thái Trống/Đã đặt).*
2. **[Phòng Chiếu]** (1) ➔ (N) **[Chi Tiết Giá]** *(Ví dụ: Phòng A ngày lễ giá 150k, ngày thường giá 100k).*
3. **[Người Dùng]** hiện đang đứng độc lập. *(Thường sẽ được nối vào bảng [Vé / Booking] trong tương lai để biết user nào đặt ghế nào).*
