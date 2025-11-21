# Next.js Full Stack Application

Ứng dụng Next.js đầy đủ tính năng với authentication, database, và API routes.

## ✨ Tính năng

- ✅ Next.js 14 với App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ NextAuth.js cho authentication
- ✅ Prisma ORM với PostgreSQL
- ✅ **Role-Based Access Control (RBAC)** - Quản lý quyền và vai trò
- ✅ Server Components & Client Components
- ✅ API Routes (RESTful)
- ✅ Protected routes với middleware
- ✅ Form validation với Zod
- ✅ Audit logging

## 🚀 Bắt đầu

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Thiết lập database

Tạo file `.env` trong thư mục gốc:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

**Lưu ý:** Tạo một secret key mạnh cho `NEXTAUTH_SECRET`. Bạn có thể tạo bằng lệnh:
```bash
openssl rand -base64 32
```

### 3. Chạy Prisma migrations

```bash
# Generate Prisma Client
npm run db:generate

# Push schema vào database
npm run db:push
```

### 4. Chạy development server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## 📁 Cấu trúc thư mục

```
├── app/                    # App Router
│   ├── api/               # API Routes
│   │   ├── auth/         # NextAuth routes
│   │   ├── users/        # Users API
│   │   └── posts/        # Posts API
│   ├── auth/             # Auth pages
│   │   ├── signin/       # Đăng nhập
│   │   └── signup/       # Đăng ký
│   ├── dashboard/        # Protected dashboard
│   ├── users/            # Users page
│   ├── about/            # About page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── lib/                   # Utilities
│   ├── auth.ts           # NextAuth config
│   └── prisma.ts         # Prisma client
├── prisma/
│   └── schema.prisma     # Database schema
└── types/
    └── next-auth.d.ts    # TypeScript types
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Đăng ký user mới
- `GET/POST /api/auth/[...nextauth]` - NextAuth routes

### Users
- `GET /api/users` - Lấy danh sách users
- `GET /api/users/[id]/roles` - Lấy roles của user
- `POST /api/users/[id]/roles` - Gán role cho user (admin only)
- `DELETE /api/users/[id]/roles` - Xóa role của user (admin only)

### Posts
- `GET /api/posts` - Lấy danh sách posts
- `POST /api/posts` - Tạo post mới (cần permission: post.create)
- `GET /api/posts/[id]` - Lấy post theo ID
- `PUT /api/posts/[id]` - Cập nhật post (author hoặc post.manage_all)
- `DELETE /api/posts/[id]` - Xóa post (author hoặc post.manage_all)

### Roles & Permissions (RBAC)
- `GET /api/roles` - Lấy danh sách roles (cần permission: role.read)
- `POST /api/roles` - Tạo role mới (admin only)
- `GET /api/roles/[id]` - Lấy role theo ID
- `PUT /api/roles/[id]` - Cập nhật role (admin only)
- `DELETE /api/roles/[id]` - Xóa role (admin only)
- `GET /api/roles/[id]/permissions` - Lấy permissions của role
- `POST /api/roles/[id]/permissions` - Cập nhật permissions của role (admin only)
- `GET /api/permissions` - Lấy danh sách permissions (cần permission: permission.read)

## 🔐 Authentication

Ứng dụng sử dụng NextAuth.js với Credentials provider:
- Đăng ký: `/auth/signup`
- Đăng nhập: `/auth/signin`
- Đăng xuất: `/api/auth/signout`

## 📄 Pages

- `/` - Trang chủ
- `/about` - Giới thiệu
- `/dashboard` - Dashboard (protected)
- `/users` - Danh sách users
- `/auth/signin` - Đăng nhập
- `/auth/signup` - Đăng ký

## 🛠️ Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run start` - Chạy production server
- `npm run lint` - Chạy ESLint
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema vào database
- `npm run db:studio` - Mở Prisma Studio
- `npm run db:seed` - Seed database với roles, permissions và admin user
- `npm run db:test` - Test kết nối database

## 📝 Database Schema

### User
- `id` - String (CUID)
- `email` - String (unique)
- `name` - String (optional)
- `password` - String (hashed)
- `isActive` - Boolean
- `createdAt` - DateTime
- `updatedAt` - DateTime

### Post
- `id` - String (CUID)
- `title` - String
- `content` - String (optional)
- `published` - Boolean
- `authorId` - String (foreign key)
- `createdAt` - DateTime
- `updatedAt` - DateTime

### Role (RBAC)
- `id` - String (CUID)
- `name` - String (unique) - admin, moderator, editor, user
- `displayName` - String
- `description` - String (optional)
- `isActive` - Boolean

### Permission (RBAC)
- `id` - String (CUID)
- `name` - String (unique) - post.create, user.manage, etc.
- `displayName` - String
- `resource` - String - post, user, role, permission
- `action` - String - create, read, update, delete, manage

### RolePermission
- Quan hệ many-to-many giữa Role và Permission

### UserRole
- Quan hệ many-to-many giữa User và Role

### AuditLog
- Theo dõi hoạt động của users (login, create, update, delete)

## 🔒 Security

- Passwords được hash bằng bcrypt
- JWT sessions
- Protected API routes
- Input validation với Zod

## 📚 Tài liệu tham khảo

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

MIT

