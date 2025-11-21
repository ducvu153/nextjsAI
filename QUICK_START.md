# 🚀 Quick Start - Setup Database

## Các bước nhanh để setup database:

### 1️⃣ Cài đặt PostgreSQL

**Option A: Docker (Khuyến nghị - Nhanh nhất)**
```bash
docker run --name postgres-nextjs -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=nextjs_db -p 5432:5432 -d postgres
```

**Option B: Cài đặt trực tiếp**
- Tải từ: https://www.postgresql.org/download/windows/
- Cài đặt với password bạn muốn (nhớ lưu lại!)

### 2️⃣ Tạo file .env

Tạo file `.env` trong thư mục gốc với nội dung:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nextjs_db?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="change-this-to-a-random-secret-key"
```

**Lưu ý:**
- Nếu dùng Docker ở trên: password là `postgres`
- Nếu cài đặt trực tiếp: thay `postgres` bằng password của bạn
- Tạo NEXTAUTH_SECRET: chạy `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`

### 3️⃣ Cài đặt và setup

```bash
# Cài đặt dependencies
npm install

# Generate Prisma Client
npm run db:generate

# Tạo tables trong database
npm run db:push
```

### 4️⃣ Kiểm tra

```bash
# Mở Prisma Studio để xem database
npm run db:studio
```

Sau đó mở http://localhost:5555 trong trình duyệt.

### 5️⃣ Chạy ứng dụng

```bash
npm run dev
```

Mở http://localhost:3000

---

## ✅ Checklist

- [ ] PostgreSQL đã được cài đặt và đang chạy
- [ ] Database `nextjs_db` đã được tạo
- [ ] File `.env` đã được tạo với DATABASE_URL đúng
- [ ] Đã chạy `npm install`
- [ ] Đã chạy `npm run db:generate`
- [ ] Đã chạy `npm run db:push`
- [ ] Có thể mở Prisma Studio thành công

---

## 🆘 Gặp vấn đề?

### Lỗi: "Can't reach database server"
- Kiểm tra PostgreSQL đang chạy: `docker ps` (nếu dùng Docker)
- Hoặc kiểm tra service PostgreSQL trong Services (Windows)

### Lỗi: "password authentication failed"
- Kiểm tra password trong DATABASE_URL khớp với password PostgreSQL

### Lỗi: "database does not exist"
- Tạo database: `CREATE DATABASE nextjs_db;` trong psql hoặc pgAdmin

