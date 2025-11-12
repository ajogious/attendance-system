import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            🎓 Attendance System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A comprehensive online attendance and clearance system for
            educational institutions. Track student attendance, manage courses,
            and generate clearance certificates seamlessly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login" className="btn-primary text-lg px-8 py-3">
              Sign In
            </Link>
            <Link href="/signup" className="btn-secondary text-lg px-8 py-3">
              Create Account
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card text-center">
              <div className="text-3xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-semibold mb-2">For Instructors</h3>
              <p className="text-gray-600">
                Create courses, manage sessions, track attendance, and generate
                clearance reports.
              </p>
            </div>

            <div className="card text-center">
              <div className="text-3xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-2">For Students</h3>
              <p className="text-gray-600">
                Join courses, mark attendance, track progress, and view
                clearance status.
              </p>
            </div>

            <div className="card text-center">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">For Administrators</h3>
              <p className="text-gray-600">
                Oversee the entire system, manage users, and generate
                comprehensive reports.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
