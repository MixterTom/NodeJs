import cinemaService from '../services/cinemaService.js';

class CinemaController {
    // [POST] Tạo phòng chiếu mới (Chỉ Admin mới được làm)
    async createRoom(req, res, next) {
        try {
            const { name, quantity, rate, description } = req.body;
            
            if (!name || !quantity || !rate) {
                return res.status(400).json({ message: 'Vui lòng cung cấp đủ thông tin phòng chiếu' });
            }

            const newRoom = await cinemaService.createCinemaRoomWithDetail(name, quantity, rate, description);
            
            // Tự động sinh ghế cho phòng vừa tạo
            const seatsCount = await cinemaService.generateSeatsForRoom(newRoom.cinemaRoomId, quantity);

            res.status(201).json({ 
                message: 'Tạo phòng chiếu và sinh ghế thành công!', 
                room: newRoom,
                seatsGenerated: seatsCount
            });
        } catch (error) {
            next(error);
        }
    }

    // [GET] Xem chi tiết phòng chiếu (Ai cũng xem được, miễn là đã đăng nhập)
    async getRoomInfo(req, res, next) {
        try {
            const { roomId } = req.params;
            const room = await cinemaService.getRoomWithSeats(parseInt(roomId, 10));
            res.status(200).json(room);
        } catch (error) {
            next(error);
        }
    }

    // [POST] Đặt ghế (User hoặc Admin đều làm được)
    async bookSeat(req, res, next) {
        try {
            const { seatId } = req.body;
            const userId = req.user.id; // Lấy từ authMiddleware

            if (!seatId) {
                return res.status(400).json({ message: 'Vui lòng chọn ghế (seatId)' });
            }

            const result = await cinemaService.bookSeat(parseInt(seatId, 10), userId);
            res.status(200).json({ message: 'Đặt ghế thành công!', seat: result });
        } catch (error) {
            if (error.message.includes('already booked')) {
                return res.status(400).json({ message: error.message });
            }
            next(error);
        }
    }
}

export default new CinemaController();
