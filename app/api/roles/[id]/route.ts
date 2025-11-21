import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const updateRoleSchema = z.object({
  displayName: z.string().min(1).optional(),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
});

// GET - Lấy role theo ID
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

    const role = await prisma.role.findUnique({
      where: { id: params.id },
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
        userRoles: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!role) {
      return NextResponse.json(
        { error: "Không tìm thấy role" },
        { status: 404 }
      );
    }

    return NextResponse.json({ role });
  } catch (error) {
    console.error("Error fetching role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy role" },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật role
export async function PUT(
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

    // Chỉ admin mới được cập nhật role
    const isAdmin = (session.user as any).roles?.includes("admin");
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Chỉ admin mới được cập nhật role" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const data = updateRoleSchema.parse(body);

    const role = await prisma.role.update({
      where: { id: params.id },
      data,
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    return NextResponse.json({ role });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error updating role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi cập nhật role" },
      { status: 500 }
    );
  }
}

// DELETE - Xóa role
export async function DELETE(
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

    // Chỉ admin mới được xóa role
    const isAdmin = (session.user as any).roles?.includes("admin");
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Chỉ admin mới được xóa role" },
        { status: 403 }
      );
    }

    await prisma.role.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "Đã xóa role thành công" });
  } catch (error) {
    console.error("Error deleting role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi xóa role" },
      { status: 500 }
    );
  }
}

