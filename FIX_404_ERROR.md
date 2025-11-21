# 🔧 Fix Lỗi 404 cho /auth/signin

## Vấn đề
GET http://localhost:3000/auth/signin 404 (Not Found)

## Nguyên nhân có thể

### 1. Server đang chạy trên port khác
Next.js có thể đã tự động chuyển sang port 3001 nếu port 3000 đã bị chiếm.

**Giải pháp:**
- Kiểm tra terminal xem server đang chạy trên port nào
- Thử truy cập: http://localhost:3001/auth/signin

### 2. Route chưa được compile
Next.js cần compile routes trước khi sử dụng.

**Giải pháp:**
1. Dừng server (Ctrl+C)
2. Xóa folder `.next`:
   ```bash
   rmdir /s /q .next
   ```
3. Restart server:
   ```bash
   npm run dev
   ```

### 3. File có lỗi syntax
File `app/auth/signin/page.tsx` có thể có lỗi khiến Next.js không compile được.

**Giải pháp:**
- Kiểm tra terminal xem có lỗi compile không
- Sửa lỗi nếu có

## Cách kiểm tra

### Bước 1: Kiểm tra port
Xem terminal đang chạy `npm run dev`, tìm dòng:
```
- Local:        http://localhost:XXXX
```

### Bước 2: Kiểm tra routes
Truy cập các URL sau:
- http://localhost:3000/ (hoặc port bạn thấy)
- http://localhost:3000/about
- http://localhost:3000/auth/signin

### Bước 3: Kiểm tra terminal
Xem có lỗi compile không:
- Lỗi TypeScript
- Lỗi import
- Lỗi syntax

## Giải pháp nhanh

### Option 1: Restart server
```bash
# Dừng server (Ctrl+C)
npm run dev
```

### Option 2: Clear cache và restart
```bash
# Dừng server
# Xóa .next folder
rmdir /s /q .next

# Restart
npm run dev
```

### Option 3: Kiểm tra port đúng
Nếu server chạy trên port 3001:
- Truy cập: http://localhost:3001/auth/signin

## Kiểm tra file tồn tại

File phải tồn tại tại:
```
app/auth/signin/page.tsx
```

Nếu không có, tạo lại file.

