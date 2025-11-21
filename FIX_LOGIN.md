# 🔧 Hướng dẫn Fix Lỗi Đăng Nhập

## Vấn đề
Không thể đăng nhập mặc dù email và password đúng.

## Nguyên nhân
Prisma Client chưa được generate lại sau khi thêm các models mới (Role, Permission, etc.)

## Cách fix

### Bước 1: Dừng Dev Server
- Tìm terminal đang chạy `npm run dev`
- Nhấn `Ctrl + C` để dừng server

### Bước 2: Generate Prisma Client
Chạy một trong các lệnh sau:

**Cách 1: Dùng script tự động**
```bash
node scripts/fix-prisma.js
```

**Cách 2: Generate thủ công**
```bash
npm run db:generate
```

**Cách 3: Nếu vẫn lỗi, xóa và generate lại**
```bash
# Xóa .prisma folder
rmdir /s /q node_modules\.prisma

# Generate lại
npm run db:generate
```

### Bước 3: Khởi động lại Server
```bash
npm run dev
```

### Bước 4: Thử đăng nhập lại
- Email: `admin@example.com`
- Password: `admin123`

## Kiểm tra

Nếu vẫn không được, chạy script test:
```bash
node scripts/test-login.js
```

Script này sẽ kiểm tra:
- ✅ User có tồn tại không
- ✅ Password có đúng không
- ✅ Roles và permissions có được load không

## Thông tin đăng nhập Admin
- **Email**: `admin@example.com`
- **Password**: `admin123`

## Nếu vẫn lỗi

1. Kiểm tra console của browser (F12) xem có lỗi gì không
2. Kiểm tra terminal của server xem có lỗi gì không
3. Đảm bảo database đang chạy và kết nối được
4. Chạy: `npm run db:test` để kiểm tra kết nối database

