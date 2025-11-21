# 📋 Hướng dẫn xem Log phía Server

## 1. Xem Log trong Terminal

### Khi chạy Development Server

Khi bạn chạy `npm run dev`, tất cả logs sẽ hiển thị trong terminal đó.

**Cách xem:**
1. Mở terminal đang chạy `npm run dev`
2. Tất cả logs sẽ hiển thị real-time ở đó
3. Logs bao gồm:
   - Next.js compilation logs
   - API request logs
   - Error logs
   - Custom logs từ code

**Ví dụ output:**
```
> nextjs-full-stack-app@0.1.0 dev
> next dev

  ▲ Next.js 14.2.33
  - Local:        http://localhost:3001

 ✓ Ready in 2.3s

[2024-01-01T10:00:00.000Z] 🔍 [DEBUG] Attempting login { email: 'admin@example.com' }
[2024-01-01T10:00:00.100Z] ✅ [INFO] Password validated { email: 'admin@example.com' }
[2024-01-01T10:00:00.200Z] ✅ [INFO] Login successful { email: 'admin@example.com', userId: '...', roles: 1, permissions: 20 }
```

## 2. Lưu Log vào File

### Cách 1: Redirect output vào file

**Windows (PowerShell):**
```powershell
npm run dev *> server.log
```

**Windows (CMD):**
```cmd
npm run dev > server.log 2>&1
```

**Linux/Mac:**
```bash
npm run dev 2>&1 | tee server.log
```

Sau đó mở file `server.log` để xem.

### Cách 2: Dùng script tự động

Tạo file `scripts/run-with-log.js`:
```javascript
const { spawn } = require('child_process');
const fs = require('fs');

const logFile = fs.createWriteStream('server.log', { flags: 'a' });

const child = spawn('npm', ['run', 'dev'], {
  stdio: ['inherit', 'pipe', 'pipe']
});

child.stdout.pipe(logFile);
child.stderr.pipe(logFile);
child.stdout.pipe(process.stdout);
child.stderr.pipe(process.stderr);
```

## 3. Xem Log trong Browser (Client-side)

### Browser Console (F12)

1. Mở Browser DevTools (F12)
2. Chọn tab **Console**
3. Xem các logs từ client-side code

**Lưu ý:** Chỉ thấy logs từ client-side, không thấy server logs.

### Network Tab

1. Mở Browser DevTools (F12)
2. Chọn tab **Network**
3. Xem các API requests và responses
4. Click vào request để xem chi tiết:
   - Headers
   - Payload
   - Response
   - Status code

## 4. Xem Log từ API Routes

Tất cả API routes đã có logging. Khi có request đến, logs sẽ hiển thị trong terminal.

**Ví dụ:**
```javascript
// Trong API route
logger.info("API request received", { path: "/api/users", method: "GET" });
logger.error("Error occurred", error);
```

## 5. Debug Mode

### Bật Debug Mode

Thêm vào file `.env`:
```env
NODE_ENV=development
DEBUG=true
```

### Xem chi tiết hơn

Trong code, sử dụng:
```typescript
import { logger } from "@/lib/logger";

logger.debug("Debug message", { data: "value" });
logger.info("Info message");
logger.warn("Warning message");
logger.error("Error message", error);
```

## 6. Xem Log từ Database

### Prisma Logging

Prisma đã được cấu hình để log queries. Xem trong terminal khi có database queries.

### Prisma Studio

```bash
npm run db:studio
```

Mở http://localhost:5555 để xem database trực quan.

## 7. Các Logs Quan Trọng

### Authentication Logs
- ✅ Login attempts
- ✅ Login success/failure
- ✅ Session creation
- ❌ Authentication errors

### API Logs
- ✅ API requests
- ✅ API responses
- ❌ API errors
- ⚠️ Permission denied

### Database Logs
- ✅ Database queries
- ❌ Database errors
- ⚠️ Slow queries

## 8. Troubleshooting

### Không thấy logs?

1. **Kiểm tra terminal đang chạy server**
   - Đảm bảo terminal đang hiển thị
   - Scroll lên để xem logs cũ

2. **Kiểm tra NODE_ENV**
   - Debug logs chỉ hiển thị khi `NODE_ENV=development`

3. **Clear terminal**
   - Có thể logs đã bị scroll qua
   - Restart server để xem logs mới

### Logs quá nhiều?

1. **Filter logs**
   - Chỉ log errors: `logger.error()`
   - Chỉ log important: `logger.info()`

2. **Disable Prisma query logs**
   - Trong `lib/prisma.ts`, xóa `log: ["query"]`

## 9. Production Logging

Trong production, nên dùng:
- **Winston** hoặc **Pino** cho structured logging
- **Sentry** cho error tracking
- **Log aggregation services** (Datadog, LogRocket, etc.)

## 10. Quick Commands

```bash
# Xem logs real-time
npm run dev

# Lưu logs vào file
npm run dev > server.log 2>&1

# Xem file log
cat server.log        # Linux/Mac
type server.log       # Windows CMD
Get-Content server.log # Windows PowerShell

# Filter logs (Linux/Mac)
npm run dev 2>&1 | grep "ERROR"

# Xem last 100 lines
tail -n 100 server.log
```

