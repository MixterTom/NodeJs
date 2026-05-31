# Dự án Quản lý Người Dùng (User Management Project)

Chào bạn, dựa trên yêu cầu tạo một "dự án đầy đủ 1 dự án quản lí" và hình ảnh bạn đang xem (cấu trúc thư mục chuẩn cho dự án Node.js), mình đã xây dựng một **Hệ thống Quản lý Người Dùng (User Management Dashboard)** cơ bản nhưng hoàn chỉnh, áp dụng mô hình thiết kế chuẩn (MVC-like) cho Node.js/Express.

Dưới đây là chi tiết những gì mình vừa thực hiện:

## 1. Cấu trúc thư mục chuẩn (Node.js Best Practices)

Mình đã tạo ra các thư mục và phân chia code một cách có hệ thống, tương tự như tài liệu GeeksforGeeks bạn đang xem:

```text
f:\NodeJs\
├── controllers/
│   └── userController.js  # Xử lý logic API (nhận Request, trả về Response)
├── middlewares/
│   └── errorHandler.js    # Bắt và xử lý lỗi tập trung cho toàn bộ app
├── models/
│   └── userModel.js       # Tương tác với cơ sở dữ liệu (ở đây dùng node-persist)
├── public/                # Thư mục chứa giao diện Frontend (Client-side)
│   ├── index.html         # Giao diện Dashboard quản lý (UI đẹp, hiện đại)
│   ├── script.js          # Logic Frontend (gọi API bằng fetch)
│   └── style.css          # CSS thiết kế giao diện (Responsive, Dark mode/Light mode)
├── routes/
│   └── userRoutes.js      # Định nghĩa các endpoint API (/api/users)
├── index.js               # Điểm bắt đầu của ứng dụng (Entry point)
└── package.json           # Chứa thông tin thư viện
```

## 2. Chi tiết các thành phần (Backend)

*   **`models/userModel.js`**: Vì dự án của bạn đã có cài sẵn thư viện `node-persist`, mình đã sử dụng nó như một cơ sở dữ liệu (database) đơn giản lưu trữ dưới dạng file. Model này cung cấp các hàm CRUD (Create, Read, Update, Delete) như `getAllUsers()`, `createUser()`, v.v.
*   **`controllers/userController.js`**: Nơi tiếp nhận các yêu cầu HTTP từ phía client, gọi các hàm từ Model để xử lý dữ liệu và trả kết quả dưới dạng JSON (RESTful API).
*   **`routes/userRoutes.js`**: Khai báo các đường dẫn API tương ứng:
    *   `GET /api/users` (Lấy danh sách người dùng)
    *   `POST /api/users` (Thêm người dùng mới)
    *   `PUT /api/users/:id` (Cập nhật thông tin người dùng)
    *   `DELETE /api/users/:id` (Xóa người dùng)
*   **`index.js`**: Mình đã thay đổi hoàn toàn file này từ server HTTP thuần thành ứng dụng **Express**, tích hợp middleware bắt lỗi (`errorHandler.js`), mount routes và thiết lập để phục vụ file tĩnh từ thư mục `public/`.

## 3. Giao diện (Frontend)

*   Mình đã thiết kế một giao diện Admin Dashboard chuyên nghiệp ở thư mục `public/`. Giao diện này không cần dùng thư viện bên thứ 3 như React hay Vue mà sử dụng **Vanilla JavaScript và CSS hiện đại**.
*   Các tính năng trên giao diện:
    *   Bảng danh sách người dùng.
    *   Hiển thị Avatar tự động sinh từ tên người dùng.
    *   Nút Thêm mới, Sửa và Xóa người dùng.
    *   Modal (Popup) để điền thông tin (Tên, Email, Vai trò, Trạng thái).
*   Tất cả thao tác trên giao diện đều gọi API trực tiếp đến Backend mà không cần load lại trang.

## Hướng dẫn chạy dự án

1.  Mở Terminal (hoặc Command Prompt) tại thư mục `f:\NodeJs`
2.  Chạy lệnh: `npm start` (hoặc `node index.js`)
3.  Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000)

Bạn có thể bắt đầu thêm, sửa, xóa người dùng trên giao diện để xem hệ thống hoạt động nhé!
