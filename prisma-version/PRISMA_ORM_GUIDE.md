# Hướng Dẫn Về Prisma ORM và SQL

Việc sử dụng một ORM (Object-Relational Mapping) như **Prisma** mang lại lợi ích khổng lồ trong việc xử lý cơ sở dữ liệu. Nó đóng vai trò như một "phiên dịch viên", giúp bạn **không cần phải viết các câu lệnh SQL thuần túy (Raw SQL)** (như `SELECT`, `INSERT`, `JOIN`...) phức tạp và dễ mắc lỗi. Thay vào đó, bạn sẽ sử dụng các **hàm JavaScript/TypeScript có sẵn** vô cùng trực quan.

Dựa trên cấu trúc dự án Rạp chiếu phim (`CinemaRoom`, `User`, `Seat`), dưới đây là cách Prisma hỗ trợ và các method (phương thức) tiêu biểu của nó:

## 1. Thay thế hoàn toàn SQL cơ bản (CRUD)
Prisma cung cấp sẵn các method cho mọi thao tác Thêm - Đọc - Sửa - Xóa (CRUD).

### Tạo mới (INSERT INTO)
Sử dụng method `create()`
```javascript
// SQL: INSERT INTO User (email, password, role) VALUES (...)
const newUser = await prisma.user.create({
  data: {
    email: 'test@example.com',
    password: 'hashed_password',
    role: 'User'
  }
});
```

### Lấy dữ liệu (SELECT)
Sử dụng các method `findMany()`, `findUnique()`, `findFirst()`
```javascript
// SQL: SELECT * FROM CinemaRoom WHERE status = 1;
const activeRooms = await prisma.cinemaRoom.findMany({
  where: {
    status: 1
  }
});

// SQL: SELECT * FROM User WHERE email = 'test@example.com' LIMIT 1;
const user = await prisma.user.findUnique({
  where: { email: 'test@example.com' }
});
```

### Cập nhật (UPDATE)
Sử dụng method `update()`, `updateMany()`
```javascript
// SQL: UPDATE User SET role = 'Admin' WHERE id = 1;
await prisma.user.update({
  where: { id: 1 },
  data: { role: 'Admin' }
});
```

### Xóa (DELETE)
Sử dụng method `delete()`, `deleteMany()`
```javascript
// SQL: DELETE FROM Seat WHERE id = 5;
await prisma.seat.delete({
  where: { id: 5 }
});
```

## 2. Xử lý câu lệnh JOIN phức tạp vô cùng dễ dàng
Đây là điểm "ăn tiền" nhất của ORM. Thay vì phải viết những câu lệnh `LEFT JOIN`, `INNER JOIN` lằng nhằng để lấy dữ liệu từ nhiều bảng, Prisma dùng cơ chế `include`.

Ví dụ: Bảng `CinemaRoom` có quan hệ 1-Nhiều với bảng `Seat`. Bạn muốn lấy thông tin Phòng số 1 kèm theo toàn bộ Ghế của phòng đó:
```javascript
// Dịch ra SQL sẽ là một câu lệnh JOIN rất dài.
// Nhưng với Prisma, bạn chỉ cần:
const roomWithSeats = await prisma.cinemaRoom.findUnique({
  where: { cinemaRoomId: 1 },
  include: {
    seats: true, // Tự động "JOIN" bảng Seat và nhét vào một mảng
    roomDetails: true // Tự động "JOIN" thêm cả bảng Chi tiết phòng
  }
});

// Kết quả trả về rất gọn gàng: 
// { cinemaRoomId: 1, cinemaRoomName: 'A1', seats: [{...}, {...}], roomDetails: [{...}] }
```

## 3. Hỗ trợ Phân trang, Lọc và Sắp xếp (Pagination, Filter, Sort)
Prisma có sẵn các tham số hỗ trợ cực mạnh mà không cần nhẩm tính SQL:
```javascript
const listUsers = await prisma.user.findMany({
  where: { 
    email: { contains: '@gmail.com' } // SQL: WHERE email LIKE '%@gmail.com%'
  },
  orderBy: {
    createdAt: 'desc' // SQL: ORDER BY createdAt DESC
  },
  skip: 10, // Bỏ qua 10 người đầu tiên (OFFSET)
  take: 5   // Lấy 5 người tiếp theo (LIMIT) - Tuyệt vời để làm Phân trang (Pagination)!
});
```

## 4. Code Auto-complete (Gợi ý code) và Tránh lỗi Typo
Khi dùng Prisma, vì nó đã đọc qua file `schema.prisma`, nó biết chính xác database có những bảng nào, cột nào. 
Khi bạn gõ code JS, trình soạn thảo (như VS Code) sẽ tự động gợi ý tên các cột (`cinemaRoomName`, `seatColumn`, `seatType`...). Bạn sẽ không bao giờ sợ gõ sai tên cột dẫn đến lỗi sập ứng dụng. Hơn nữa, nó giúp **ngăn chặn hoàn toàn lỗi bảo mật SQL Injection**.

## 5. Vẫn cho phép viết SQL thuần (Nếu cần thiết)
Nếu dự án yêu cầu một câu truy vấn thống kê quá phức tạp mà các hàm trên không đáp ứng nổi, Prisma vẫn cho phép bạn viết câu lệnh SQL thuần với hàm `$queryRaw`:
```javascript
const customResult = await prisma.$queryRaw`SELECT * FROM User WHERE role = 'Admin'`;
```
