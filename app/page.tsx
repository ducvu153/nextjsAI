import Link from "next/link";
import { getServerSession } from "@/lib/get-session";

export default async function Home() {
  const session = await getServerSession();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          Chào mừng đến với Next.js Full Stack App
        </h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Trạng thái đăng nhập</h2>
          {session ? (
            <div>
              <p className="text-green-600 mb-2">
                ✅ Bạn đã đăng nhập với email: {session.user?.email}
              </p>
              <Link 
                href="/api/auth/signout"
                className="inline-block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Đăng xuất
              </Link>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-4">Bạn chưa đăng nhập</p>
              <Link 
                href="/auth/signin"
                className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
              >
                Đăng nhập
              </Link>
              <Link 
                href="/auth/signup"
                className="inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3">📄 Pages</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-blue-500 hover:underline">
                  /about - Giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-blue-500 hover:underline">
                  /dashboard - Dashboard (cần đăng nhập)
                </Link>
              </li>
              <li>
                <Link href="/users" className="text-blue-500 hover:underline">
                  /users - Danh sách users
                </Link>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3">🔌 API Routes</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/api/users" className="text-blue-500 hover:underline">
                  /api/users - Lấy danh sách users
                </Link>
              </li>
              <li>
                <Link href="/api/posts" className="text-blue-500 hover:underline">
                  /api/posts - CRUD Posts
                </Link>
              </li>
              <li>
                <span className="text-gray-500">/api/auth/* - NextAuth routes</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-3">✨ Tính năng</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Next.js 14 với App Router</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>NextAuth.js cho authentication</li>
            <li>Prisma ORM với PostgreSQL</li>
            <li>Server Components & Client Components</li>
            <li>API Routes</li>
            <li>Protected routes</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

