import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SuperAdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "SUPERADMIN") {
    redirect("/login");
  }

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Super Admin Dashboard
        </h1>
        <div className="text-sm text-gray-600">
          System Overview - {session.user.name}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600">0</p>
          <p className="text-sm text-gray-500 mt-1">All users</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">Instructors</h3>
          <p className="text-3xl font-bold text-green-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Active instructors</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">Courses</h3>
          <p className="text-3xl font-bold text-purple-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Total courses</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700">
            Active Sessions
          </h3>
          <p className="text-3xl font-bold text-orange-600">0</p>
          <p className="text-sm text-gray-500 mt-1">Today&apos;s sessions</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">System Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/dashboard/superadmin/instructors"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-blue-600 text-lg font-semibold">
              Manage Instructors
            </div>
            <div className="text-sm text-gray-600">
              View/approve instructors
            </div>
          </a>
          <a
            href="/dashboard/superadmin/courses"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-green-600 text-lg font-semibold">
              All Courses
            </div>
            <div className="text-sm text-gray-600">View system courses</div>
          </a>
          <a
            href="/dashboard/superadmin/reports"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-purple-600 text-lg font-semibold">Reports</div>
            <div className="text-sm text-gray-600">System analytics</div>
          </a>
          <a
            href="/dashboard/admin"
            className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            <div className="text-orange-600 text-lg font-semibold">
              Instructor View
            </div>
            <div className="text-sm text-gray-600">
              Switch to instructor mode
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
