import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const postSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional(),
  published: z.boolean().optional(),
});

// GET - Lấy danh sách posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi lấy danh sách posts" },
      { status: 500 }
    );
  }
}

// POST - Tạo post mới (cần đăng nhập và có quyền)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Bạn cần đăng nhập để tạo post" },
        { status: 401 }
      );
    }

    // Kiểm tra quyền tạo post
    const userPermissions = (session.user as any).permissions || [];
    const isAdmin = (session.user as any).roles?.includes("admin");
    const canCreate = userPermissions.includes("post.create") || isAdmin;

    if (!canCreate) {
      return NextResponse.json(
        { error: "Bạn không có quyền tạo post" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, content, published } = postSchema.parse(body);

    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published ?? false,
        authorId: session.user.id,
      },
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

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi tạo post" },
      { status: 500 }
    );
  }
}

