import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { z } from "zod";

const roleSchema = z.object({
  name: z.string().min(1),
  displayName: z.string().min(1),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
});

// GET - Lấy danh sách roles
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập" },
        { status: 401 }
      );
    }

    // Kiểm tra quyền đọc roles
    const canRead = await hasPermission(session.user.id, "role.read");
    const isAdmin = (session.user as any).roles?.includes("admin");

    if (!canRead && !isAdmin) {
      return NextResponse.json(
        { error: "Bạn không có quyền xem roles" },
        { status: 403 }
      );
    }

    const roles = await prisma.role.findMany({
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
        _count: {
          select: {
            userRoles: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ roles });
  } catch (error) {
    console.error("Error fetching roles:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy danh sách roles" },
      { status: 500 }
    );
  }
}

// POST - Tạo role mới
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập" },
        { status: 401 }
      );
    }

    // Chỉ admin mới được tạo role
    const isAdmin = (session.user as any).roles?.includes("admin");
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Chỉ admin mới được tạo role" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { name, displayName, description, isActive } = roleSchema.parse(body);

    // Kiểm tra role đã tồn tại chưa
    const existingRole = await prisma.role.findUnique({
      where: { name },
    });

    if (existingRole) {
      return NextResponse.json(
        { error: "Role đã tồn tại" },
        { status: 400 }
      );
    }

    const role = await prisma.role.create({
      data: {
        name,
        displayName,
        description,
        isActive: isActive ?? true,
      },
    });

    return NextResponse.json({ role }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating role:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi tạo role" },
      { status: 500 }
    );
  }
}

