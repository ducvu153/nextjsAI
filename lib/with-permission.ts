import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { hasPermission, PermissionName } from "./permissions";
import { NextResponse } from "next/server";

/**
 * HOC để protect API routes với permission check
 */
export async function withPermission(
  permission: PermissionName | PermissionName[],
  handler: (req: Request, context?: any) => Promise<Response>
) {
  return async (req: Request, context?: any) => {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const permissions = Array.isArray(permission) ? permission : [permission];
    const userPermissions = (session.user as any).permissions || [];

    const hasRequiredPermission = permissions.some(perm =>
      userPermissions.includes(perm)
    );

    // Admin có tất cả quyền
    const isAdmin = (session.user as any).roles?.includes("admin");

    if (!hasRequiredPermission && !isAdmin) {
      return NextResponse.json(
        { error: "Forbidden: Bạn không có quyền thực hiện hành động này" },
        { status: 403 }
      );
    }

    return handler(req, context);
  };
}

/**
 * HOC để protect API routes với role check
 */
export async function withRole(
  role: string | string[],
  handler: (req: Request, context?: any) => Promise<Response>
) {
  return async (req: Request, context?: any) => {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const roles = Array.isArray(role) ? role : [role];
    const userRoles = (session.user as any).roles || [];

    const hasRequiredRole = roles.some(r => userRoles.includes(r));

    if (!hasRequiredRole) {
      return NextResponse.json(
        { error: "Forbidden: Bạn không có quyền truy cập" },
        { status: 403 }
      );
    }

    return handler(req, context);
  };
}

