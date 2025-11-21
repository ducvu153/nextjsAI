# Hướng dẫn Setup Database

## Bước 1: Cài đặt PostgreSQL

### Windows:
1. Tải PostgreSQL từ: https://www.postgresql.org/download/windows/
2. Cài đặt với các thông tin mặc định:
   - Port: 5432
   - Username: postgres
   - Password: (bạn tự đặt, nhớ lưu lại!)

### Hoặc dùng Docker (nhanh hơn):
```bash
docker run --name postgres-nextjs -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=nextjs_db -p 5432:5432 -d postgres
```

## Bước 2: Tạo Database

### Cách 1: Dùng pgAdmin (GUI)
1. Mở pgAdmin
2. Kết nối đến PostgreSQL server
3. Right-click vào "Databases" → Create → Database
4. Đặt tên: `nextjs_db` (hoặc tên bạn muốn)

### Cách 2: Dùng Command Line (psql)
```bash
# Kết nối đến PostgreSQL
psql -U postgres

# Tạo database
CREATE DATABASE nextjs_db;

# Thoát
\q
```

### Cách 3: Dùng Docker (nếu dùng Docker ở trên)
Database `nextjs_db` đã được tạo tự động!

## Bước 3: Tạo file .env

Tạo file `.env` trong thư mục gốc với nội dung:

```env
# Database Connection
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/nextjs_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
```

**Lưu ý:**
- Thay `YOUR_PASSWORD` bằng password PostgreSQL của bạn
- Thay `nextjs_db` bằng tên database bạn đã tạo
- Tạo NEXTAUTH_SECRET bằng lệnh: `openssl rand -base64 32`

## Bước 4: Cài đặt dependencies và setup Prisma

```bash
# Cài đặt packages
npm install

# Generate Prisma Client
npm run db:generate

# Push schema vào database (tạo tables)
npm run db:push
```

## Bước 5: Kiểm tra kết nối

```bash
# Mở Prisma Studio để xem database
npm run db:studio
```

## Troubleshooting

### Lỗi kết nối:
- Kiểm tra PostgreSQL đang chạy
- Kiểm tra password trong DATABASE_URL
- Kiểm tra port (mặc định 5432)
- Kiểm tra database đã được tạo chưa

### Lỗi permission:
- Đảm bảo user `postgres` có quyền tạo database
- Hoặc tạo user mới với quyền phù hợp

