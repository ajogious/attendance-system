import { withAuth } from "next-auth/middleware";

export default withAuth(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function middleware(req) {
    // Additional middleware logic can be added here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Check if user is authenticated
        if (!token) return false;

        const { pathname } = new URL(req.url);

        // Role-based route protection
        if (
          pathname.startsWith("/dashboard/superadmin") &&
          token.role !== "SUPERADMIN"
        ) {
          return false;
        }

        if (
          pathname.startsWith("/dashboard/admin") &&
          !["ADMIN", "SUPERADMIN"].includes(token.role as string)
        ) {
          return false;
        }

        if (
          pathname.startsWith("/dashboard/student") &&
          !["STUDENT", "ADMIN", "SUPERADMIN"].includes(token.role as string)
        ) {
          return false;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*", "/api/superadmin/:path*"],
};
