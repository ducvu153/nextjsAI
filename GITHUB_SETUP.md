# 🚀 Hướng dẫn đưa Project lên GitHub

## Bước 1: Khởi tạo Git Repository

```bash
# Khởi tạo git repo
git init

# Thêm tất cả files
git add .

# Tạo commit đầu tiên
git commit -m "Initial commit: Next.js Full Stack App with RBAC"
```

## Bước 2: Tạo Repository trên GitHub

1. Đăng nhập vào [GitHub](https://github.com)
2. Click **"New repository"** (hoặc vào https://github.com/new)
3. Điền thông tin:
   - **Repository name**: `nextjs-fullstack-rbac` (hoặc tên bạn muốn)
   - **Description**: "Next.js Full Stack Application with Role-Based Access Control"
   - **Visibility**: Public hoặc Private (tùy bạn)
   - **KHÔNG** tích "Initialize with README" (vì đã có rồi)
4. Click **"Create repository"**

## Bước 3: Kết nối và Push lên GitHub

```bash
# Thêm remote (thay YOUR_USERNAME và REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Đổi tên branch thành main (nếu cần)
git branch -M main

# Push lên GitHub
git push -u origin main
```

## Bước 4: Xác thực (nếu cần)

Nếu GitHub yêu cầu authentication:
- Sử dụng **Personal Access Token** (không dùng password)
- Tạo token tại: https://github.com/settings/tokens
- Chọn quyền: `repo` (full control)

## ✅ Checklist trước khi push

- [ ] Đã kiểm tra `.gitignore` (không commit `.env`, `node_modules`, etc.)
- [ ] Đã xóa file `.env` khỏi git (nếu đã commit nhầm)
- [ ] README.md đã đầy đủ thông tin
- [ ] Không có thông tin nhạy cảm trong code
- [ ] Đã test project chạy được

## 🔒 Security Notes

**QUAN TRỌNG:** Đảm bảo không commit:
- ❌ File `.env` (chứa DATABASE_URL, NEXTAUTH_SECRET)
- ❌ `node_modules/`
- ❌ `.next/` (build files)
- ❌ Database credentials
- ❌ Private keys

**Đã được bảo vệ trong `.gitignore`:**
- ✅ `.env`
- ✅ `.env*.local`
- ✅ `node_modules/`
- ✅ `.next/`
- ✅ `*.log`

## 📝 Tạo .env.example

Tạo file `.env.example` để người khác biết cần config gì:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## 🎯 Sau khi push

1. **Thêm badges vào README** (tùy chọn)
2. **Thêm topics/tags** trên GitHub:
   - `nextjs`
   - `typescript`
   - `prisma`
   - `nextauth`
   - `rbac`
   - `postgresql`
3. **Thêm description** cho repo
4. **Tạo LICENSE file** (nếu muốn)

## 🔄 Cập nhật sau này

```bash
# Thêm changes
git add .

# Commit
git commit -m "Mô tả thay đổi"

# Push
git push
```

## 📚 GitHub Actions (Tùy chọn)

Có thể setup CI/CD với GitHub Actions để:
- Auto test khi push
- Auto deploy
- Code quality checks

## 🆘 Troubleshooting

### Lỗi: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Lỗi: "failed to push"
```bash
# Pull trước
git pull origin main --allow-unrelated-histories

# Push lại
git push -u origin main
```

### Xóa file đã commit nhầm
```bash
# Xóa file khỏi git (nhưng giữ lại local)
git rm --cached .env

# Commit
git commit -m "Remove .env from git"

# Push
git push
```

