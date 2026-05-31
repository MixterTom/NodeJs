// ==========================================
// ROLE MIDDLEWARE (Phân Quyền - Authorization)
// Kiểm tra xem User có đủ quyền (Role) để thực hiện hành động không.
// Phải chạy sau authMiddleware (đã có req.user)
// ==========================================

const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        // req.user được gán từ authMiddleware (trong lúc giải mã JWT)
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: 'Forbidden - No role found' });
        }

        // Kiểm tra xem role của user hiện tại có nằm trong mảng allowedRoles không
        if (allowedRoles.includes(req.user.role)) {
            next(); // Hợp lệ -> cho đi tiếp
        } else {
            res.status(403).json({ message: 'Forbidden - You do not have permission to perform this action' });
        }
    };
};

export default checkRole;
