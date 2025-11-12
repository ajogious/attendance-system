import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function SuperAdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "SUPERADMIN") {
    redirect("/login");
  }

  // Fetch system stats
  const totalUsers = await prisma.user.count();
  const totalInstructors = await prisma.user.count({
    where: { role: "ADMIN" },
  });
  const totalCourses = await prisma.course.count();
  const activeSessions = await prisma.session.count({
    where: {
      date: {
        gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    },
  });

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Super Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            System Overview - {session.user.name}
          </p>
        </div>
        <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border">
          Super Administrator
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-500 text-white mr-4">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Total Users
              </h3>
              <p className="text-3xl font-bold text-blue-600">{totalUsers}</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-500 text-white mr-4">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Instructors
              </h3>
              <p className="text-3xl font-bold text-green-600">
                {totalInstructors}
              </p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-500 text-white mr-4">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">Courses</h3>
              <p className="text-3xl font-bold text-purple-600">
                {totalCourses}
              </p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-500 text-white mr-4">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Active Sessions
              </h3>
              <p className="text-3xl font-bold text-orange-600">
                {activeSessions}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          System Management
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/dashboard/superadmin/instructors"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition-all group"
          >
            <div className="text-blue-600 text-2xl mb-2">👨‍🏫</div>
            <div className="text-blue-600 text-lg font-semibold">
              Manage Instructors
            </div>
            <div className="text-sm text-gray-600 mt-1">
              View/approve instructors
            </div>
          </a>
          <a
            href="/dashboard/superadmin/courses"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-green-500 hover:bg-green-50 transition-all group"
          >
            <div className="text-green-600 text-2xl mb-2">📚</div>
            <div className="text-green-600 text-lg font-semibold">
              All Courses
            </div>
            <div className="text-sm text-gray-600 mt-1">
              View system courses
            </div>
          </a>
          <a
            href="/dashboard/superadmin/reports"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-purple-500 hover:bg-purple-50 transition-all group"
          >
            <div className="text-purple-600 text-2xl mb-2">📊</div>
            <div className="text-purple-600 text-lg font-semibold">Reports</div>
            <div className="text-sm text-gray-600 mt-1">System analytics</div>
          </a>
          <a
            href="/dashboard/admin"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-orange-500 hover:bg-orange-50 transition-all group"
          >
            <div className="text-orange-600 text-2xl mb-2">🔄</div>
            <div className="text-orange-600 text-lg font-semibold">
              Instructor View
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Switch to instructor mode
            </div>
          </a>
        </div>
      </div>

      {/* System Status */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          System Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-green-200 rounded-lg bg-green-50">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
              <span className="font-medium text-green-800">Database</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              Connected and operational
            </p>
          </div>
          <div className="p-4 border border-green-200 rounded-lg bg-green-50">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
              <span className="font-medium text-green-800">Authentication</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              System secure and running
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
