import authService from '../services/authService.js';

class AuthController {
    async register(req, res, next) {
        try {
            const { name, email, password } = req.body;
            const user = await authService.register(name, email, password);
            res.status(201).json({ message: 'Success', user });
        } catch (error) {
            next(error);
        }
    }
}
export default new AuthController();