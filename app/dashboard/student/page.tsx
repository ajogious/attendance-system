import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login");
  }

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
        <div className="text-sm text-gray-600">
          Welcome back, {session.user.name}!
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Enrolled Courses
          </h3>
          <p className="text-3xl font-bold text-blue-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Active courses</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Attendance Rate
          </h3>
          <p className="text-3xl font-bold text-green-600">0%</p>
          <p className="text-sm text-gray-500 mt-1">Overall attendance</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Clearance Status
          </h3>
          <p className="text-3xl font-bold text-purple-600">-</p>
          <p className="text-sm text-gray-500 mt-1">Course clearance</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href="/dashboard/student/join"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-blue-600 text-lg font-semibold">
              Join Course
            </div>
            <div className="text-sm text-gray-600">Enroll in new course</div>
          </a>
          <a
            href="/dashboard/student/attendance"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-green-600 text-lg font-semibold">
              Mark Attendance
            </div>
            <div className="text-sm text-gray-600">
              Check in/out for sessions
            </div>
          </a>
          <a
            href="/dashboard/student/progress"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-purple-600 text-lg font-semibold">
              View Progress
            </div>
            <div className="text-sm text-gray-600">Track your attendance</div>
          </a>
        </div>
      </div>
    </div>
  );
}
