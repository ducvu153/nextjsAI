/**
 * Script để test toàn bộ auth flow
 */
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testAuthFlow() {
  try {
    console.log('🔍 Đang test auth flow...\n');

    const email = 'admin@example.com';
    const password = 'admin123';

    // 1. Tìm user
    console.log('1️⃣ Tìm user...');
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log('❌ User không tồn tại!');
      return;
    }
    console.log('✅ User tồn tại');

    // 2. Kiểm tra password
    console.log('\n2️⃣ Kiểm tra password...');
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('❌ Password không đúng!');
      return;
    }
    console.log('✅ Password đúng');

    // 3. Test getUserRolesAndPermissions
    console.log('\n3️⃣ Test getUserRolesAndPermissions...');
    try {
      const userRoles = await prisma.userRole.findMany({
        where: {
          userId: user.id,
          role: {
            isActive: true,
          },
        },
        include: {
          role: {
            include: {
              permissions: {
                include: {
                  permission: true,
                },
              },
            },
          },
        },
      });

      console.log(`✅ Tìm thấy ${userRoles.length} role(s)`);
      
      const roles = userRoles.map(ur => ur.role.name);
      const permissions = new Set();
      userRoles.forEach(userRole => {
        userRole.role.permissions.forEach(rp => {
          permissions.add(rp.permission.name);
        });
      });

      console.log(`✅ Roles: [${roles.join(', ')}]`);
      console.log(`✅ Permissions: ${permissions.size} permissions`);
      
      if (roles.length === 0) {
        console.log('⚠️  User không có roles! Có thể gây lỗi khi đăng nhập.');
      }

    } catch (error) {
      console.log('❌ Lỗi khi lấy roles/permissions:', error.message);
      console.log('💡 Có thể Prisma Client chưa được generate lại');
      console.log('   Chạy: npm run db:generate');
      throw error;
    }

    console.log('\n✅ Tất cả các bước đều thành công!');
    console.log('💡 Nếu vẫn không đăng nhập được:');
    console.log('   1. Kiểm tra browser console (F12) xem có lỗi gì không');
    console.log('   2. Kiểm tra Network tab xem request nào trả về 401');
    console.log('   3. Kiểm tra server logs xem có lỗi gì không');

  } catch (error) {
    console.error('\n❌ Lỗi:', error.message);
    console.error(error.stack);
  } finally {
    await prisma.$disconnect();
  }
}

testAuthFlow();

