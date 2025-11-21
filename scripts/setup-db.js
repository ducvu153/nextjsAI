/**
 * Script helper để setup database
 * Chạy: node scripts/setup-db.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

console.log('🚀 Bắt đầu setup database...\n');

// Kiểm tra file .env
const envPath = path.join(process.cwd(), '.env');
const envExamplePath = path.join(process.cwd(), '.env.example');

if (!fs.existsSync(envPath)) {
  console.log('📝 Tạo file .env...');
  
  let envContent = '';
  
  if (fs.existsSync(envExamplePath)) {
    envContent = fs.readFileSync(envExamplePath, 'utf-8');
  } else {
    // Tạo NEXTAUTH_SECRET
    const secret = crypto.randomBytes(32).toString('base64');
    
    envContent = `# Database
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/nextjs_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="${secret}"
`;
  }
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Đã tạo file .env');
  console.log('⚠️  Vui lòng chỉnh sửa DATABASE_URL trong file .env với thông tin database của bạn!\n');
} else {
  console.log('✅ File .env đã tồn tại\n');
}

// Kiểm tra Prisma
console.log('📦 Kiểm tra Prisma...');
try {
  execSync('npx prisma --version', { stdio: 'ignore' });
  console.log('✅ Prisma đã được cài đặt\n');
} catch (error) {
  console.log('❌ Prisma chưa được cài đặt. Đang cài đặt...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Đã cài đặt dependencies\n');
}

// Generate Prisma Client
console.log('🔧 Generate Prisma Client...');
try {
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('✅ Đã generate Prisma Client\n');
} catch (error) {
  console.log('❌ Lỗi khi generate Prisma Client');
  process.exit(1);
}

// Hướng dẫn tiếp theo
console.log('\n📋 Các bước tiếp theo:');
console.log('1. Chỉnh sửa file .env với DATABASE_URL của bạn');
console.log('2. Đảm bảo PostgreSQL đang chạy');
console.log('3. Chạy: npm run db:push (để tạo tables trong database)');
console.log('4. Chạy: npm run db:studio (để mở Prisma Studio và xem database)\n');

