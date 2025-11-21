/**
 * Script để test quá trình đăng nhập
 */
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testLogin() {
  try {
    console.log('🔍 Đang test quá trình đăng nhập...\n');

    const email = 'admin@example.com';
    const password = 'admin123';

    // Bước 1: Tìm user
    console.log('1️⃣ Tìm user...');
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log('❌ User không tồn tại!');
      return;
    }
    console.log('✅ User tồn tại:', user.email);

    // Bước 2: Kiểm tra isActive
    console.log('\n2️⃣ Kiểm tra isActive...');
    if (!user.isActive) {
      console.log('❌ User không active!');
      return;
    }
    console.log('✅ User is active');

    // Bước 3: Kiểm tra password
    console.log('\n3️⃣ Kiểm tra password...');
    if (!user.password) {
      console.log('❌ User không có password!');
      return;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('❌ Password không đúng!');
      return;
    }
    console.log('✅ Password đúng');

    // Bước 4: Lấy roles và permissions
    console.log('\n4️⃣ Lấy roles và permissions...');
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
      userRoles.forEach(ur => {
        console.log(`   - Role: ${ur.role.name} (${ur.role.displayName})`);
        console.log(`     Permissions: ${ur.role.permissions.length}`);
      });

      const roles = userRoles.map(ur => ur.role.name);
      const permissions = new Set();
      userRoles.forEach(userRole => {
        userRole.role.permissions.forEach(rp => {
          permissions.add(rp.permission.name);
        });
      });

      console.log(`\n✅ Roles: [${roles.join(', ')}]`);
      console.log(`✅ Permissions: ${permissions.size} permissions`);
      console.log(`   ${Array.from(permissions).slice(0, 5).join(', ')}...`);

    } catch (error) {
      console.log('❌ Lỗi khi lấy roles/permissions:', error.message);
      console.log('💡 Có thể Prisma Client chưa được generate lại');
      console.log('   Chạy: npm run db:generate');
    }

    console.log('\n✅ Tất cả các bước đều thành công!');
    console.log('💡 Nếu vẫn không đăng nhập được, kiểm tra:');
    console.log('   1. Server đang chạy chưa?');
    console.log('   2. Có lỗi trong console của browser không?');
    console.log('   3. Có lỗi trong terminal của server không?');

  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    console.error(error.stack);
  } finally {
    await prisma.$disconnect();
  }
}

testLogin();

