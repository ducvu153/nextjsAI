import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Giới thiệu</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Đây là một ứng dụng Next.js đầy đủ tính năng được xây dựng với:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Next.js 14 với App Router</li>
            <li>TypeScript cho type safety</li>
            <li>Tailwind CSS cho styling</li>
            <li>NextAuth.js cho authentication</li>
            <li>Prisma ORM cho database</li>
            <li>Server-side rendering và API routes</li>
          </ul>
          <div className="pt-4">
            <Link 
              href="/"
              className="text-blue-500 hover:underline"
            >
              ← Quay lại trang chủ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

