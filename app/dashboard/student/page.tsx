import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login");
  }

  // Fetch student stats
  const enrolledCourses = await prisma.enrollment.count({
    where: { studentId: session.user.id },
  });

  const totalAttendance = await prisma.attendance.count({
    where: {
      enrollment: {
        studentId: session.user.id,
      },
      checkIn: { not: null },
    },
  });

  const clearedCourses = await prisma.enrollment.count({
    where: {
      studentId: session.user.id,
      // This would need more complex logic based on attendance threshold
    },
  });

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Student Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {session.user.name}! Track your learning progress.
          </p>
        </div>
        <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border">
          Student Account
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Enrolled Courses
              </h3>
              <p className="text-3xl font-bold text-blue-600">
                {enrolledCourses}
              </p>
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Total Attendance
              </h3>
              <p className="text-3xl font-bold text-green-600">
                {totalAttendance}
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
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700">
                Cleared Courses
              </h3>
              <p className="text-3xl font-bold text-purple-600">
                {clearedCourses}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Quick Access
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/dashboard/student/join"
            className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition-all group"
          >
            <div className="text-blue-600 text-2xl mb-2 group-hover:scale-110 transition-transform">
              +
            </div>
            <div className="text-blue-600 text-lg font-semibold">
              Join Course
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Enroll in new course
            </div>
          </a>
          <a
            href="/dashboard/student/attendance"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-green-500 hover:bg-green-50 transition-all group"
          >
            <div className="text-green-600 text-2xl mb-2">📝</div>
            <div className="text-green-600 text-lg font-semibold">
              Mark Attendance
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Check in/out for sessions
            </div>
          </a>
          <a
            href="/dashboard/student/progress"
            className="p-6 border border-gray-200 rounded-lg text-center hover:border-purple-500 hover:bg-purple-50 transition-all group"
          >
            <div className="text-purple-600 text-2xl mb-2">📊</div>
            <div className="text-purple-600 text-lg font-semibold">
              View Progress
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Track your attendance
            </div>
          </a>
        </div>
      </div>

      {/* Upcoming Sessions Placeholder */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Today&apos;s Sessions
        </h2>
        <div className="text-center py-8 text-gray-500">
          <svg
            className="w-12 h-12 mx-auto text-gray-400"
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
          <p className="mt-2">No active sessions today</p>
          <p className="text-sm">
            Check back when your instructor opens a session
          </p>
        </div>
      </div>
    </div>
  );
}
