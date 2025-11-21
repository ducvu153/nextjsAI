/**
 * Script để fix Prisma Client
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Đang fix Prisma Client...\n');

try {
  // Xóa .prisma folder nếu có
  const prismaClientPath = path.join(process.cwd(), 'node_modules', '.prisma');
  if (fs.existsSync(prismaClientPath)) {
    console.log('📁 Xóa .prisma folder cũ...');
    try {
      fs.rmSync(prismaClientPath, { recursive: true, force: true });
      console.log('✅ Đã xóa .prisma folder\n');
    } catch (error) {
      console.log('⚠️  Không thể xóa .prisma folder (có thể đang được sử dụng)');
      console.log('💡 Hãy dừng dev server và chạy lại script này\n');
    }
  }

  // Generate Prisma Client
  console.log('🔨 Generate Prisma Client...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('\n✅ Đã generate Prisma Client thành công!');
  console.log('\n💡 Bây giờ bạn có thể chạy: npm run dev');

} catch (error) {
  console.error('\n❌ Lỗi:', error.message);
  console.log('\n💡 Hãy đảm bảo:');
  console.log('   1. Dev server đã được dừng (Ctrl+C)');
  console.log('   2. Không có process nào đang sử dụng Prisma Client');
  console.log('   3. Chạy lại: node scripts/fix-prisma.js');
}

