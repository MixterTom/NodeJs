// ==========================================
// BUSINESS LOGIC (Service Layer) VỚI PRISMA
// Khác với Mongoose (dùng findOne, create), Prisma dùng:
// .findUnique(), .findFirst(), .create(), .update()
// Cú pháp của Prisma rất an toàn và có auto-complete hoàn hảo.
// ==========================================

import prisma from './db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AuthServicePrisma {
    async register(name, email, password) {
        const existingUser = await prisma.user.findUnique({
            where: { email: email }
        });
        
        if (existingUser) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword,
                role: 'User',
                status: 'Active'
            },
            select: { 
                id: true,
                name: true,
                email: true,
                role: true,
                status: true,
                createdAt: true,
                updatedAt: true
            }
        });

        return newUser;
    }

    async login(email, password) {
        const user = await prisma.user.findUnique({
            where: { email: email }
        });
        
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        const payload = {
            user: {
                id: user.id, 
                role: user.role
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

        return {
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        };
    }
}

export default new AuthServicePrisma();
