# Hướng Dẫn Phát Triển (Development Guide)

Tài liệu này mô tả quy trình tiêu chuẩn để phát triển một chức năng mới cho một thực thể (Entity) trong hệ thống sử dụng kiến trúc 3 lớp (3-Tier Architecture) với Express.js và Prisma.

Cách tiếp cận chuẩn nhất là đi từ **dưới lên trên (Bottom-Up)**: `Database ➔ Service ➔ Controller ➔ Route`.

---

## 5 Bước Xây Dựng Một Chức Năng Mới

Ví dụ dưới đây mô phỏng việc tạo mới một thực thể **Product (Sản phẩm)**.

### Bước 1: Định nghĩa Model trong Database (Prisma)
Mọi thứ đều bắt đầu từ dữ liệu. Bạn cần cho hệ thống biết cấu trúc dữ liệu của bạn trông như thế nào.

* **File chỉnh sửa:** `prisma/schema.prisma`
* **Công việc:** Thêm block `model` mới.
```prisma
model Product {
  id    Int     @id @default(autoincrement())
  name  String
  price Float
}
```
* **Câu lệnh bắt buộc:** Sau khi lưu schema, chạy lệnh sau ở terminal để đồng bộ Database và tạo code auto-complete:
```bash
npx prisma db push
# hoặc: npx prisma migrate dev
```

### Bước 2: Viết Logic Nghiệp vụ (Service Layer)
Nơi chứa toàn bộ cốt lõi xử lý, tính toán, và tương tác với Database. Lớp này **KHÔNG** làm việc với HTTP `req` hay `res`.

* **Tạo file:** `src/services/productService.js`
* **Công việc:** Viết các hàm thực thi nghiệp vụ dùng Prisma Client.
```javascript
import prisma from './db.js';

class ProductService {
    async createProduct(name, price) {
        // Có thể thêm kiểm tra logic nghiệp vụ ở đây
        const newProduct = await prisma.product.create({
            data: { name, price }
        });
        return newProduct;
    }
}
export default new ProductService();
```

### Bước 3: Xử lý Request/Response (Controller Layer)
Nơi tiếp nhận dữ liệu từ người dùng gửi lên (HTTP request), gọi Service để xử lý, và trả kết quả về cho người dùng (HTTP response).

* **Tạo file:** `src/controllers/productController.js`
* **Công việc:** 
```javascript
import productService from '../services/productService.js';

class ProductController {
    async create(req, res, next) {
        try {
            // 1. Lấy dữ liệu request từ người dùng
            const { name, price } = req.body;
            
            // 2. Gọi Service xử lý
            const product = await productService.createProduct(name, price);
            
            // 3. Trả về Response
            res.status(201).json({ message: 'Tạo sản phẩm thành công', data: product });
        } catch (error) {
            // Đẩy lỗi cho Middleware xử lý lỗi chung
            next(error); 
        }
    }
}
export default new ProductController();
```

### Bước 4: Mở cổng API (Router Layer)
Định nghĩa đường dẫn (URL) nào và phương thức (Method) nào sẽ gọi tới Controller tương ứng.

* **Tạo file:** `src/routes/productRoutes.js`
* **Công việc:**
```javascript
import express from 'express';
import productController from '../controllers/productController.js';

const router = express.Router();

// Khi có request POST tới '/create', chạy hàm productController.create
router.post('/create', productController.create);

export default router;
```

### Bước 5: Cắm Router vào App (Main / Index)
Bước cuối cùng để kích hoạt cụm API vừa tạo vào hệ thống chung.

* **File chỉnh sửa:** Thường là `src/index.js` (hoặc file cấu hình route chính).
* **Công việc:**
```javascript
import productRoutes from './routes/productRoutes.js';

// ... các code setup express khác ...

// Đăng ký route: Mọi URL bắt đầu bằng '/api/products' sẽ được điều hướng vào productRoutes
app.use('/api/products', productRoutes);
```

---

## Luồng Hoạt Động (Data Flow)

Khi User gọi API tạo sản phẩm, luồng dữ liệu sẽ đi qua các lớp như sau:

1. `User` gọi HTTP POST đến `/api/products/create`
2. **Router** nhận diện URL và Method, đẩy request vào **Controller**.
3. **Controller** tách dữ liệu từ `req.body`, truyền cho **Service**.
4. **Service** thực thi logic nghiệp vụ và dùng **Prisma Client** tương tác với Database.
5. **Database** trả kết quả cho **Service**.
6. **Service** trả kết quả cho **Controller**.
7. **Controller** đóng gói thành chuỗi JSON và trả `res` về cho `User`.
