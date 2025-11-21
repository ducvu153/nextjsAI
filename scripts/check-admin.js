/**
 * Script để kiểm tra admin user
 */
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function checkAdmin() {
  try {
    console.log('🔍 Đang kiểm tra admin user...\n');

    const admin = await prisma.user.findUnique({
      where: { email: 'admin@example.com' },
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!admin) {
      console.log('❌ Admin user không tồn tại!');
      console.log('💡 Chạy: npm run db:seed để tạo admin user\n');
      return;
    }

    console.log('✅ Admin user đã tồn tại:');
    console.log(`   Email: ${admin.email}`);
    console.log(`   Name: ${admin.name}`);
    console.log(`   Is Active: ${admin.isActive}`);
    console.log(`   Roles: ${admin.userRoles.map(ur => ur.role.name).join(', ')}\n`);

    // Test password
    const testPassword = 'admin123';
    const isValid = await bcrypt.compare(testPassword, admin.password);
    
    if (isValid) {
      console.log('✅ Password "admin123" là đúng\n');
    } else {
      console.log('❌ Password "admin123" không đúng!');
      console.log('💡 Có thể password đã bị thay đổi hoặc user được tạo với password khác\n');
    }

  } catch (error) {
    console.error('❌ Lỗi:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkAdmin();

