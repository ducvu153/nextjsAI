import { getServerSession } from "@/lib/get-session";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Dashboard</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-lg mb-4">
            Chào mừng, <strong>{session.user?.email}</strong>!
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Đây là trang dashboard được bảo vệ. Chỉ người dùng đã đăng nhập mới có thể truy cập.
          </p>
          <div className="space-x-4">
            <Link 
              href="/"
              className="text-blue-500 hover:underline"
            >
              ← Trang chủ
            </Link>
            <Link 
              href="/api/auth/signout"
              className="text-red-500 hover:underline"
            >
              Đăng xuất
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

