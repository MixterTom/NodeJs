// ==========================================
// CÀI ĐẶT PRISMA CLIENT
// Để sử dụng Prisma, ta chỉ cần khởi tạo PrismaClient.
// Trong ứng dụng thực tế, người ta thường xuất (export) 
// một instance (phiên bản) duy nhất của PrismaClient 
// để tránh việc mở quá nhiều kết nối vào CSDL.
// ==========================================

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
