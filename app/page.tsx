export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🎓 Attendance System
          </h1>
          <p className="text-gray-600 mb-8">
            Phase 1: Foundation Setup Complete
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-gray-700">Tailwind CSS Configured</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-gray-700">Next.js with TypeScript</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-gray-700">Prisma Database Setup</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-gray-700">Authentication Ready</span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <div className="flex justify-center space-x-2">
            <span className="px-2 py-1 bg-primary text-white text-xs rounded">
              Primary
            </span>
            <span className="px-2 py-1 bg-success text-white text-xs rounded">
              Success
            </span>
            <span className="px-2 py-1 bg-warning text-white text-xs rounded">
              Warning
            </span>
            <span className="px-2 py-1 bg-danger text-white text-xs rounded">
              Danger
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Tailwind colors are working! ✅
          </p>
        </div>
      </div>
    </div>
  );
}
