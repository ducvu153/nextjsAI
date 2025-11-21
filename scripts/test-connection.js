/**
 * Script để test kết nối database
 * Chạy: node scripts/test-connection.js
 */

require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testConnection() {
  console.log('🔍 Đang kiểm tra kết nối database...\n');

  try {
    // Test connection
    await prisma.$connect();
    console.log('✅ Kết nối database thành công!\n');

    // Test query
    const userCount = await prisma.user.count();
    console.log(`📊 Số lượng users trong database: ${userCount}`);

    const postCount = await prisma.post.count();
    console.log(`📊 Số lượng posts trong database: ${postCount}\n`);

    // Kiểm tra tables
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `;
    
    console.log('📋 Các tables trong database:');
    tables.forEach(table => {
      console.log(`   - ${table.table_name}`);
    });

    console.log('\n✅ Database đã sẵn sàng sử dụng!');
  } catch (error) {
    console.error('\n❌ Lỗi kết nối database:');
    console.error(error.message);
    console.error('\n💡 Kiểm tra:');
    console.error('   1. PostgreSQL đang chạy');
    console.error('   2. DATABASE_URL trong file .env đúng');
    console.error('   3. Database đã được tạo');
    console.error('   4. Đã chạy: npm run db:push');
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();

