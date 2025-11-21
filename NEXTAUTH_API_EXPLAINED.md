# 📚 Giải thích NextAuth API Endpoints

## 🔐 POST /api/auth/callback/credentials

### Endpoint này làm gì?

Đây là **endpoint tự động được tạo bởi NextAuth.js** khi bạn sử dụng `CredentialsProvider`. Nó xử lý quá trình đăng nhập với email/password.

### Quy trình hoạt động

```
1. User nhập email/password và submit form
   ↓
2. Client gọi: signIn("credentials", { email, password })
   ↓
3. NextAuth tự động POST đến: /api/auth/callback/credentials
   ↓
4. NextAuth gọi hàm authorize() trong lib/auth.ts
   ↓
5. authorize() kiểm tra:
   - User có tồn tại không?
   - Password có đúng không?
   - User có active không?
   - Lấy roles và permissions
   ↓
6. Nếu thành công:
   - Tạo JWT token
   - Lưu vào session
   - Trả về success
   ↓
7. Nếu thất bại:
   - Trả về error
```

### Request Body

```json
{
  "email": "admin@example.com",
  "password": "admin123",
  "csrfToken": "...",
  "callbackUrl": "/dashboard",
  "json": true
}
```

### Response

**Thành công:**
```json
{
  "url": "/dashboard",
  "ok": true,
  "status": 200,
  "error": null
}
```

**Thất bại:**
```json
{
  "url": "/auth/signin?error=CredentialsSignin",
  "ok": false,
  "status": 401,
  "error": "CredentialsSignin"
}
```

### Code liên quan

**1. Route handler** (`app/api/auth/[...nextauth]/route.ts`):
```typescript
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

**2. Authorize function** (`lib/auth.ts`):
```typescript
async authorize(credentials) {
  // 1. Kiểm tra credentials
  // 2. Tìm user trong database
  // 3. Verify password
  // 4. Lấy roles và permissions
  // 5. Trả về user object hoặc null
}
```

**3. Client-side call** (`app/auth/signin/page.tsx`):
```typescript
const result = await signIn("credentials", {
  email,
  password,
  redirect: false,
});
```

### Các bước chi tiết trong authorize()

1. **Validate credentials**
   ```typescript
   if (!credentials?.email || !credentials?.password) {
     return null; // Trả về null = đăng nhập thất bại
   }
   ```

2. **Tìm user trong database**
   ```typescript
   const user = await prisma.user.findUnique({
     where: { email: credentials.email }
   });
   ```

3. **Kiểm tra user**
   - User có tồn tại không?
   - User có password không?
   - User có active không?

4. **Verify password**
   ```typescript
   const isPasswordValid = await bcrypt.compare(
     credentials.password,
     user.password
   );
   ```

5. **Lấy roles và permissions**
   ```typescript
   const { roles, permissions, roleDetails } = 
     await getUserRolesAndPermissions(user.id);
   ```

6. **Trả về user object**
   ```typescript
   return {
     id: user.id,
     email: user.email,
     name: user.name,
     roles,
     permissions,
     roleDetails,
   };
   ```

### Callbacks

Sau khi authorize() thành công, NextAuth chạy các callbacks:

**1. JWT Callback** (`lib/auth.ts`):
```typescript
async jwt({ token, user }) {
  if (user) {
    token.id = user.id;
    token.roles = user.roles;
    token.permissions = user.permissions;
  }
  return token;
}
```

**2. Session Callback** (`lib/auth.ts`):
```typescript
async session({ session, token }) {
  session.user.id = token.id;
  session.user.roles = token.roles;
  session.user.permissions = token.permissions;
  return session;
}
```

### Logs bạn sẽ thấy

Khi đăng nhập, bạn sẽ thấy logs trong terminal:

```
[2024-01-01T10:00:00.000Z] 🔍 [DEBUG] Attempting login { email: 'admin@example.com' }
[2024-01-01T10:00:00.100Z] ✅ [INFO] Password validated { email: 'admin@example.com' }
[2024-01-01T10:00:00.200Z] ✅ [INFO] Login successful { email: 'admin@example.com', userId: '...', roles: 1, permissions: 20 }
```

### Các NextAuth API endpoints khác

NextAuth tự động tạo các endpoints sau:

- `GET /api/auth/providers` - Lấy danh sách providers
- `GET /api/auth/session` - Lấy session hiện tại
- `POST /api/auth/signin` - Đăng nhập (redirect đến callback)
- `POST /api/auth/callback/credentials` - Xử lý đăng nhập credentials
- `POST /api/auth/signout` - Đăng xuất
- `GET /api/auth/csrf` - Lấy CSRF token

### Security

1. **CSRF Protection**: NextAuth tự động bảo vệ CSRF
2. **Password Hashing**: Passwords được hash bằng bcrypt
3. **JWT Tokens**: Session được lưu trong JWT token (không lưu trong cookie)
4. **Secure Headers**: NextAuth tự động thêm security headers

### Troubleshooting

**Lỗi 401 Unauthorized:**
- Kiểm tra email/password có đúng không
- Kiểm tra user có active không
- Xem logs trong terminal để biết lỗi cụ thể

**Lỗi 500 Internal Server Error:**
- Kiểm tra database connection
- Kiểm tra Prisma Client đã được generate chưa
- Xem logs trong terminal

### Tóm tắt

`POST /api/auth/callback/credentials` là endpoint **tự động** của NextAuth.js để:
- ✅ Xử lý đăng nhập với email/password
- ✅ Gọi hàm `authorize()` để verify credentials
- ✅ Tạo JWT token và session
- ✅ Trả về kết quả đăng nhập

Bạn **không cần** tạo endpoint này thủ công, NextAuth tự động tạo cho bạn!

