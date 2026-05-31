// ==========================================
// BUSINESS LOGIC (Service Layer) VỚI MONGOOSE
// Sử dụng các hàm cực kỳ quen thuộc của Mongoose:
// .findOne(), .create(), .findById()
// ==========================================

import User from './userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AuthServiceMongoose {
    async register(name, email, password) {
        const existingUser = await User.findOne({ email: email });
        
        if (existingUser) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name: name,
            email: email,
            password: hashedPassword,
            role: 'User',
            status: 'Active'
        });

        const userObj = newUser.toObject(); 
        delete userObj.password; 

        return userObj;
    }

    async login(email, password) {
        const user = await User.findOne({ email: email });
        
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        const payload = {
            user: {
                id: user._id,
                role: user.role
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

        return {
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        };
    }
}

export default new AuthServiceMongoose();
