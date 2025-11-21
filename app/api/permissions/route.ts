import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";

// GET - Lấy danh sách permissions
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập" },
        { status: 401 }
      );
    }

    // Kiểm tra quyền đọc permissions
    const canRead = await hasPermission(session.user.id, "permission.read");
    const isAdmin = (session.user as any).roles?.includes("admin");

    if (!canRead && !isAdmin) {
      return NextResponse.json(
        { error: "Bạn không có quyền xem permissions" },
        { status: 403 }
      );
    }

    const permissions = await prisma.permission.findMany({
      orderBy: [
        { resource: "asc" },
        { action: "asc" },
      ],
    });

    // Nhóm theo resource
    const grouped = permissions.reduce((acc, perm) => {
      if (!acc[perm.resource]) {
        acc[perm.resource] = [];
      }
      acc[perm.resource].push(perm);
      return acc;
    }, {} as Record<string, typeof permissions>);

    return NextResponse.json({
      permissions,
      grouped,
    });
  } catch (error) {
    console.error("Error fetching permissions:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy danh sách permissions" },
      { status: 500 }
    );
  }
}

