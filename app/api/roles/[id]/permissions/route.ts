import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const updatePermissionsSchema = z.object({
  permissionIds: z.array(z.string()),
});

// GET - Lấy permissions của role
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập" },
        { status: 401 }
      );
    }

    const rolePermissions = await prisma.rolePermission.findMany({
      where: { roleId: params.id },
      include: {
        permission: true,
      },
    });

    return NextResponse.json({ rolePermissions });
  } catch (error) {
    console.error("Error fetching role permissions:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy permissions của role" },
      { status: 500 }
    );
  }
}

// POST - Cập nhật permissions của role
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập" },
        { status: 401 }
      );
    }

    // Chỉ admin mới được cập nhật permissions
    const isAdmin = (session.user as any).roles?.includes("admin");
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Chỉ admin mới được cập nhật permissions" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { permissionIds } = updatePermissionsSchema.parse(body);

    // Xóa tất cả permissions hiện tại
    await prisma.rolePermission.deleteMany({
      where: { roleId: params.id },
    });

    // Thêm permissions mới
    const rolePermissions = await prisma.rolePermission.createMany({
      data: permissionIds.map((permissionId: string) => ({
        roleId: params.id,
        permissionId,
      })),
    });

    return NextResponse.json({
      message: "Đã cập nhật permissions thành công",
      rolePermissions,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error updating role permissions:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi cập nhật permissions" },
      { status: 500 }
    );
  }
}

