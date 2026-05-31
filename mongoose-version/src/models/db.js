// ==========================================
// PHIÊN BẢN MONGOOSE (Dành cho MongoDB - NoSQL)
// Mongoose là ODM (Object-Document Mapper)
// ==========================================

import mongoose from 'mongoose';

// Hàm kết nối đến CSDL MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/my_database', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('MongoDB Connected successfully!');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
