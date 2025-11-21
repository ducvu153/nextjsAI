import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Bắt đầu seed database...\n');

  // 1. Tạo Permissions
  console.log('📝 Tạo Permissions...');
  const permissions = [
    // Post permissions
    { name: 'post.create', displayName: 'Tạo bài viết', resource: 'post', action: 'create' },
    { name: 'post.read', displayName: 'Xem bài viết', resource: 'post', action: 'read' },
    { name: 'post.update', displayName: 'Sửa bài viết', resource: 'post', action: 'update' },
    { name: 'post.delete', displayName: 'Xóa bài viết', resource: 'post', action: 'delete' },
    { name: 'post.publish', displayName: 'Xuất bản bài viết', resource: 'post', action: 'publish' },
    { name: 'post.manage_all', displayName: 'Quản lý tất cả bài viết', resource: 'post', action: 'manage_all' },
    
    // User permissions
    { name: 'user.read', displayName: 'Xem người dùng', resource: 'user', action: 'read' },
    { name: 'user.create', displayName: 'Tạo người dùng', resource: 'user', action: 'create' },
    { name: 'user.update', displayName: 'Sửa người dùng', resource: 'user', action: 'update' },
    { name: 'user.delete', displayName: 'Xóa người dùng', resource: 'user', action: 'delete' },
    { name: 'user.manage', displayName: 'Quản lý người dùng', resource: 'user', action: 'manage' },
    
    // Role permissions
    { name: 'role.read', displayName: 'Xem vai trò', resource: 'role', action: 'read' },
    { name: 'role.create', displayName: 'Tạo vai trò', resource: 'role', action: 'create' },
    { name: 'role.update', displayName: 'Sửa vai trò', resource: 'role', action: 'update' },
    { name: 'role.delete', displayName: 'Xóa vai trò', resource: 'role', action: 'delete' },
    { name: 'role.assign', displayName: 'Gán vai trò', resource: 'role', action: 'assign' },
    
    // Permission permissions
    { name: 'permission.read', displayName: 'Xem quyền', resource: 'permission', action: 'read' },
    { name: 'permission.manage', displayName: 'Quản lý quyền', resource: 'permission', action: 'manage' },
    
    // System permissions
    { name: 'system.manage', displayName: 'Quản lý hệ thống', resource: 'system', action: 'manage' },
    { name: 'audit.read', displayName: 'Xem nhật ký', resource: 'audit', action: 'read' },
  ];

  const createdPermissions = [];
  for (const perm of permissions) {
    const permission = await prisma.permission.upsert({
      where: { name: perm.name },
      update: perm,
      create: perm,
    });
    createdPermissions.push(permission);
  }
  console.log(`✅ Đã tạo ${createdPermissions.length} permissions\n`);

  // 2. Tạo Roles
  console.log('👥 Tạo Roles...');
  
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {
      displayName: 'Quản trị viên',
      description: 'Có toàn quyền quản lý hệ thống',
      isActive: true,
    },
    create: {
      name: 'admin',
      displayName: 'Quản trị viên',
      description: 'Có toàn quyền quản lý hệ thống',
      isActive: true,
    },
  });

  const moderatorRole = await prisma.role.upsert({
    where: { name: 'moderator' },
    update: {
      displayName: 'Điều hành viên',
      description: 'Quản lý nội dung và người dùng',
      isActive: true,
    },
    create: {
      name: 'moderator',
      displayName: 'Điều hành viên',
      description: 'Quản lý nội dung và người dùng',
      isActive: true,
    },
  });

  const editorRole = await prisma.role.upsert({
    where: { name: 'editor' },
    update: {
      displayName: 'Biên tập viên',
      description: 'Tạo và quản lý bài viết',
      isActive: true,
    },
    create: {
      name: 'editor',
      displayName: 'Biên tập viên',
      description: 'Tạo và quản lý bài viết',
      isActive: true,
    },
  });

  const userRole = await prisma.role.upsert({
    where: { name: 'user' },
    update: {
      displayName: 'Người dùng',
      description: 'Người dùng thông thường',
      isActive: true,
    },
    create: {
      name: 'user',
      displayName: 'Người dùng',
      description: 'Người dùng thông thường',
      isActive: true,
    },
  });

  console.log('✅ Đã tạo 4 roles\n');

  // 3. Gán Permissions cho Roles
  console.log('🔗 Gán Permissions cho Roles...');

  // Admin: Tất cả quyền
  for (const perm of createdPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Moderator: Quản lý posts và users
  const moderatorPerms = createdPermissions.filter(p => 
    p.name.includes('post.') || 
    p.name.includes('user.read') ||
    p.name.includes('user.update') ||
    p.name.includes('audit.read')
  );
  for (const perm of moderatorPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: moderatorRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: moderatorRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Editor: Quản lý posts
  const editorPerms = createdPermissions.filter(p => 
    p.name.includes('post.')
  );
  for (const perm of editorPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: editorRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: editorRole.id,
        permissionId: perm.id,
      },
    });
  }

  // User: Chỉ đọc và tạo post của mình
  const userPerms = createdPermissions.filter(p => 
    p.name === 'post.read' || 
    p.name === 'post.create' ||
    p.name === 'post.update' // Chỉ update post của mình (sẽ check trong code)
  );
  for (const perm of userPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: userRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: userRole.id,
        permissionId: perm.id,
      },
    });
  }

  console.log('✅ Đã gán permissions cho roles\n');

  // 4. Tạo Admin user mặc định
  console.log('👤 Tạo Admin user mặc định...');
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Administrator',
      password: hashedPassword,
      isActive: true,
    },
  });

  // Gán role admin cho user
  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  console.log('✅ Đã tạo admin user: admin@example.com / admin123\n');

  console.log('🎉 Seed database hoàn tất!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

