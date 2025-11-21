# ⚡ Quick Fix: Lỗi 404 /auth/signin

## 🔍 Vấn đề
Bạn đang truy cập `http://localhost:3000/auth/signin` nhưng nhận lỗi 404.

## ✅ Giải pháp nhanh

### Bước 1: Kiểm tra port đúng
Xem terminal đang chạy `npm run dev`, tìm dòng:
```
- Local:        http://localhost:XXXX
```

**Nếu thấy port 3001:**
- Truy cập: **http://localhost:3001/auth/signin**

**Nếu thấy port 3000:**
- Tiếp tục bước 2

### Bước 2: Restart Server
```bash
# 1. Dừng server (Ctrl+C trong terminal đang chạy npm run dev)

# 2. Xóa cache
rmdir /s /q .next

# 3. Restart
npm run dev
```

### Bước 3: Thử lại
Truy cập lại: http://localhost:3000/auth/signin (hoặc port bạn thấy)

## 🎯 Các URL đúng

- Trang chủ: http://localhost:3000/ (hoặc 3001)
- Đăng nhập: http://localhost:3000/auth/signin (hoặc 3001)
- Đăng ký: http://localhost:3000/auth/signup (hoặc 3001)
- Dashboard: http://localhost:3000/dashboard (hoặc 3001)

## ❓ Vẫn không được?

1. **Kiểm tra terminal có lỗi không**
   - Xem có lỗi TypeScript không
   - Xem có lỗi compile không

2. **Kiểm tra file tồn tại**
   - File phải ở: `app/auth/signin/page.tsx`
   - Chạy: `Test-Path app/auth/signin/page.tsx` (phải trả về True)

3. **Clear toàn bộ và rebuild**
   ```bash
   # Dừng server
   rmdir /s /q .next
   rmdir /s /q node_modules\.cache
   npm run dev
   ```

