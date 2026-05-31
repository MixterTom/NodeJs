// ==========================================
// ĐỊNH NGHĨA MODEL BẰNG MONGOOSE
// Mongoose bắt buộc phải định nghĩa "Schema" (Cấu trúc dữ liệu)
// mặc dù MongoDB là CSDL không có cấu trúc cố định (Schemaless).
// Điều này giúp bảo vệ dữ liệu, tránh việc lưu rác vào DB.
// ==========================================

import mongoose from 'mongoose';

// 1. Khai báo cấu trúc bảng (Collection) User
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ['User', 'Admin', 'Manager'],
        default: 'User'
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    }
}, {
    timestamps: true 
});

// 2. Tạo Model từ Schema
const User = mongoose.model('User', userSchema);

export default User;
