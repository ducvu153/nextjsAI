import { prisma } from './prisma';

export type PermissionName = 
  | 'post.create' | 'post.read' | 'post.update' | 'post.delete' | 'post.publish' | 'post.manage_all'
  | 'user.read' | 'user.create' | 'user.update' | 'user.delete' | 'user.manage'
  | 'role.read' | 'role.create' | 'role.update' | 'role.delete' | 'role.assign'
  | 'permission.read' | 'permission.manage'
  | 'system.manage' | 'audit.read';

/**
 * Lấy tất cả roles và permissions của user
 */
export async function getUserRolesAndPermissions(userId: string) {
  try {
    const userRoles = await prisma.userRole.findMany({
      where: {
        userId,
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

    const roles = userRoles.map(ur => ur.role.name);
    const permissions = new Set<string>();

    userRoles.forEach(userRole => {
      userRole.role.permissions.forEach(rp => {
        permissions.add(rp.permission.name);
      });
    });

    return {
      roles: roles,
      permissions: Array.from(permissions),
      roleDetails: userRoles.map(ur => ({
        id: ur.role.id,
        name: ur.role.name,
        displayName: ur.role.displayName,
      })),
    };
  } catch (error) {
    console.error("Error in getUserRolesAndPermissions:", error);
    // Trả về empty nếu có lỗi để không block đăng nhập
    return {
      roles: [],
      permissions: [],
      roleDetails: [],
    };
  }
}

/**
 * Kiểm tra user có permission không
 */
export async function hasPermission(
  userId: string,
  permissionName: PermissionName
): Promise<boolean> {
  const userPermissions = await getUserRolesAndPermissions(userId);
  return userPermissions.permissions.includes(permissionName);
}

/**
 * Kiểm tra user có role không
 */
export async function hasRole(
  userId: string,
  roleName: string
): Promise<boolean> {
  const userRoles = await getUserRolesAndPermissions(userId);
  return userRoles.roles.includes(roleName);
}

/**
 * Kiểm tra user có một trong các roles không
 */
export async function hasAnyRole(
  userId: string,
  roleNames: string[]
): Promise<boolean> {
  const userRoles = await getUserRolesAndPermissions(userId);
  return roleNames.some(role => userRoles.roles.includes(role));
}

/**
 * Kiểm tra user có tất cả permissions không
 */
export async function hasAllPermissions(
  userId: string,
  permissionNames: PermissionName[]
): Promise<boolean> {
  const userPermissions = await getUserRolesAndPermissions(userId);
  return permissionNames.every(perm => 
    userPermissions.permissions.includes(perm)
  );
}

/**
 * Kiểm tra user có một trong các permissions không
 */
export async function hasAnyPermission(
  userId: string,
  permissionNames: PermissionName[]
): Promise<boolean> {
  const userPermissions = await getUserRolesAndPermissions(userId);
  return permissionNames.some(perm => 
    userPermissions.permissions.includes(perm)
  );
}

/**
 * Kiểm tra user có phải admin không
 */
export async function isAdmin(userId: string): Promise<boolean> {
  return hasRole(userId, 'admin');
}

/**
 * Gán role cho user
 */
export async function assignRole(
  userId: string,
  roleId: string,
  assignedBy?: string
) {
  return prisma.userRole.create({
    data: {
      userId,
      roleId,
      assignedBy,
    },
  });
}

/**
 * Xóa role của user
 */
export async function removeRole(userId: string, roleId: string) {
  return prisma.userRole.deleteMany({
    where: {
      userId,
      roleId,
    },
  });
}

/**
 * Tạo audit log
 */
export async function createAuditLog(data: {
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
}) {
  return prisma.auditLog.create({
    data: {
      userId: data.userId,
      action: data.action,
      resource: data.resource,
      resourceId: data.resourceId,
      details: data.details ? JSON.stringify(data.details) : null,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
    },
  });
}

