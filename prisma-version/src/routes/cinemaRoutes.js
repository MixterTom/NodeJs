import express from 'express';
import cinemaController from '../controllers/cinemaController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import checkRole from '../middlewares/roleMiddleware.js';

const router = express.Router();

// Tất cả các route dưới đây đều phải đi qua authMiddleware (Phải đăng nhập mới có Token)
router.use(authMiddleware);

// ==========================================
// CÁC ROUTE PHÂN QUYỀN VỚI CINEMA
// ==========================================

// 1. Tạo phòng chiếu: Chỉ Admin và Manager mới được phép
router.post('/rooms', checkRole('Admin', 'Manager'), cinemaController.createRoom);

// 2. Xem phòng chiếu: Ai đăng nhập rồi cũng xem được (Admin, Manager, User)
router.get('/rooms/:roomId', checkRole('Admin', 'Manager', 'User'), cinemaController.getRoomInfo);

// 3. Đặt ghế: User thông thường hoặc Admin đều đặt được
router.post('/book', checkRole('Admin', 'Manager', 'User'), cinemaController.bookSeat);

export default router;
