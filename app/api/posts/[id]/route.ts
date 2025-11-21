import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const updatePostSchema = z.object({
  title: z.string().min(1).optional(),
  content: z.string().optional(),
  published: z.boolean().optional(),
});

// GET - Lấy post theo ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    if (!post) {
      return NextResponse.json(
        { error: "Không tìm thấy post" },
        { status: 404 }
      );
    }

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy post" },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật post (chỉ author mới được update)
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập để cập nhật post" },
        { status: 401 }
      );
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!post) {
      return NextResponse.json(
        { error: "Không tìm thấy post" },
        { status: 404 }
      );
    }

    // Kiểm tra quyền: author hoặc có quyền manage_all hoặc admin
    const userPermissions = (session.user as any).permissions || [];
    const isAdmin = (session.user as any).roles?.includes("admin");
    const canManageAll = userPermissions.includes("post.manage_all") || isAdmin;
    const isAuthor = post.authorId === session.user.id;

    if (!isAuthor && !canManageAll) {
      return NextResponse.json(
        { error: "Bạn không có quyền cập nhật post này" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const data = updatePostSchema.parse(body);

    const updatedPost = await prisma.post.update({
      where: { id: params.id },
      data,
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json({ post: updatedPost });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error updating post:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi cập nhật post" },
      { status: 500 }
    );
  }
}

// DELETE - Xóa post (chỉ author mới được xóa)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập để xóa post" },
        { status: 401 }
      );
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!post) {
      return NextResponse.json(
        { error: "Không tìm thấy post" },
        { status: 404 }
      );
    }

    // Kiểm tra quyền: author hoặc có quyền manage_all hoặc admin
    const userPermissions = (session.user as any).permissions || [];
    const isAdmin = (session.user as any).roles?.includes("admin");
    const canManageAll = userPermissions.includes("post.manage_all") || isAdmin;
    const isAuthor = post.authorId === session.user.id;

    if (!isAuthor && !canManageAll) {
      return NextResponse.json(
        { error: "Bạn không có quyền xóa post này" },
        { status: 403 }
      );
    }

    await prisma.post.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "Đã xóa post thành công" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi xóa post" },
      { status: 500 }
    );
  }
}

