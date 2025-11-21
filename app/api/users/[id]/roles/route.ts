import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { assignRole, removeRole } from "@/lib/permissions";
import { z } from "zod";

const assignRoleSchema = z.object({
  roleId: z.string(),
});

const removeRoleSchema = z.object({
  roleId: z.string(),
});

// GET - Lấy roles của user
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

    const userRoles = await prisma.userRole.findMany({
      where: { userId: params.id },
      include: {
        role: true,
      },
    });

    return NextResponse.json({ userRoles });
  } catch (error) {
    console.error("Error fetching user roles:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy roles của user" },
      { status: 500 }
    );
  }
}

// POST - Gán role cho user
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

    // Chỉ admin mới được gán role
    const isAdmin = (session.user as any).roles?.includes("admin");
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Chỉ admin mới được gán role" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { roleId } = assignRoleSchema.parse(body);

    const userRole = await assignRole(params.id, roleId, session.user.id);

    return NextResponse.json({ userRole }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error assigning role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi gán role" },
      { status: 500 }
    );
  }
}

// DELETE - Xóa role của user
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

    const { searchParams } = new URL(request.url);
    const roleId = searchParams.get("roleId");

    if (!roleId) {
      return NextResponse.json(
        { error: "Thiếu roleId" },
        { status: 400 }
      );
    }

    await removeRole(params.id, roleId);

    return NextResponse.json({ message: "Đã xóa role thành công" });
  } catch (error) {
    console.error("Error removing role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi xóa role" },
      { status: 500 }
    );
  }
}

