import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (
    !session ||
    (session.user.role !== "ADMIN" && session.user.role !== "SUPERADMIN")
  ) {
    redirect("/login");
  }

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Instructor Dashboard
        </h1>
        <div className="text-sm text-gray-600">
          Welcome back, {session.user.name}!
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">Total Courses</h3>
          <p className="text-3xl font-bold text-blue-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Courses created</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Active Sessions
          </h3>
          <p className="text-3xl font-bold text-green-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Today&apos;s sessions</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Total Students
          </h3>
          <p className="text-3xl font-bold text-purple-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Enrolled students</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/dashboard/admin/courses"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-blue-600 text-lg font-semibold">
              Create Course
            </div>
            <div className="text-sm text-gray-600">Set up new course</div>
          </a>
          <a
            href="/dashboard/admin/sessions"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-green-600 text-lg font-semibold">
              Manage Sessions
            </div>
            <div className="text-sm text-gray-600">Open/close sessions</div>
          </a>
          <a
            href="/dashboard/admin/attendance"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-purple-600 text-lg font-semibold">
              View Attendance
            </div>
            <div className="text-sm text-gray-600">
              Check student attendance
            </div>
          </a>
          <a
            href="/dashboard/admin/courses"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-orange-600 text-lg font-semibold">
              My Courses
            </div>
            <div className="text-sm text-gray-600">View all courses</div>
          </a>
        </div>
      </div>
    </div>
  );
}
