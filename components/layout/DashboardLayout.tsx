"use client";
import { useSession, signOut } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Home,
  Users,
  BookOpen,
  Calendar,
  BarChart3,
  LogOut,
  Menu,
  X,
  User,
  Shield,
} from "lucide-react";
import { useState, useEffect } from "react";

const navigation = {
  SUPERADMIN: [
    { name: "Dashboard", href: "/dashboard/superadmin", icon: Home },
    {
      name: "Instructors",
      href: "/dashboard/superadmin/instructors",
      icon: Users,
    },
    {
      name: "All Courses",
      href: "/dashboard/superadmin/courses",
      icon: BookOpen,
    },
    { name: "Reports", href: "/dashboard/superadmin/reports", icon: BarChart3 },
  ],
  ADMIN: [
    { name: "Dashboard", href: "/dashboard/admin", icon: Home },
    { name: "My Courses", href: "/dashboard/admin/courses", icon: BookOpen },
    { name: "Sessions", href: "/dashboard/admin/sessions", icon: Calendar },
    { name: "Attendance", href: "/dashboard/admin/attendance", icon: Users },
  ],
  STUDENT: [
    { name: "Dashboard", href: "/dashboard/student", icon: Home },
    { name: "Join Course", href: "/dashboard/student/join", icon: BookOpen },
    {
      name: "Attendance",
      href: "/dashboard/student/attendance",
      icon: Calendar,
    },
    {
      name: "My Progress",
      href: "/dashboard/student/progress",
      icon: BarChart3,
    },
  ],
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isImpersonating, setIsImpersonating] = useState(false);

  useEffect(() => {
    // Check if we're in impersonation mode
    const impersonate = localStorage.getItem("impersonate_role");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsImpersonating(!!impersonate);
  }, []);

  const handleSignOut = async () => {
    // Clear impersonation if active
    if (isImpersonating) {
      localStorage.removeItem("impersonate_role");
    }
    await signOut({ callbackUrl: "/" });
  };

  const switchToAdminView = () => {
    localStorage.setItem("impersonate_role", "ADMIN");
    setIsImpersonating(true);
    router.push("/dashboard/admin");
  };

  const exitImpersonation = () => {
    localStorage.removeItem("impersonate_role");
    setIsImpersonating(false);
    router.push("/dashboard/superadmin");
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  const userRole = isImpersonating ? "ADMIN" : session.user.role;
  const userNavigation = navigation[userRole as keyof typeof navigation] || [];

  const getRoleIcon = () => {
    switch (userRole) {
      case "SUPERADMIN":
        return <Shield className="h-4 w-4 text-purple-500" />;
      case "ADMIN":
        return <User className="h-4 w-4 text-blue-500" />;
      default:
        return <User className="h-4 w-4 text-green-500" />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-0 flex z-40 md:hidden ${
          sidebarOpen ? "" : "hidden"
        }`}
      >
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <h1 className="text-xl font-bold text-gray-900">🎓 Attendance</h1>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {userNavigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center px-2 py-2 text-base font-medium rounded-md transition-colors ${
                      isActive
                        ? "bg-blue-100 text-blue-700 border-r-2 border-blue-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon
                      className={`mr-4 flex-shrink-0 h-5 w-5 ${
                        isActive ? "text-blue-600" : "text-gray-400"
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <div className="flex items-center w-full justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    {session.user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-800">
                    {session.user.name}
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    {getRoleIcon()}
                    <span className="ml-1 capitalize">
                      {userRole.toLowerCase()}
                      {isImpersonating && " (Impersonating)"}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="ml-3 flex-shrink-0 text-gray-400 hover:text-gray-500"
                title="Sign out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 border-r border-gray-200 bg-white">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <h1 className="text-xl font-bold text-gray-900">
                  🎓 Attendance System
                </h1>
              </div>

              {/* Super Admin Impersonation Controls */}
              {session.user.role === "SUPERADMIN" && !isImpersonating && (
                <div className="mt-4 px-3">
                  <button
                    onClick={switchToAdminView}
                    className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Act as Instructor
                  </button>
                </div>
              )}

              {isImpersonating && (
                <div className="mt-4 px-3">
                  <button
                    onClick={exitImpersonation}
                    className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 transition-colors"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Exit Instructor View
                  </button>
                </div>
              )}

              <nav className="mt-5 flex-1 px-2 bg-white space-y-1">
                {userNavigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? "bg-blue-100 text-blue-700 border-r-2 border-blue-600"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <item.icon
                        className={`mr-3 flex-shrink-0 h-5 w-5 ${
                          isActive ? "text-blue-600" : "text-gray-400"
                        }`}
                      />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
              <div className="flex items-center w-full justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                      {session.user.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-800">
                      {session.user.name}
                    </p>
                    <div className="flex items-center text-xs text-gray-500">
                      {getRoleIcon()}
                      <span className="ml-1 capitalize">
                        {userRole.toLowerCase()}
                        {isImpersonating && " (Impersonating)"}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="ml-3 flex-shrink-0 text-gray-400 hover:text-gray-500 p-1 rounded hover:bg-gray-100"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        <div className="md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3">
          <button
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none bg-gray-50">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
