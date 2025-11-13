/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6", // Blue
        secondary: "#6B7280", // Gray
        success: "#10B981", // Green
        warning: "#F59E0B", // Amber
        danger: "#EF4444", // Red
        info: "#06B6D4", // Cyan
        light: "#F9FAFB", // Light gray
        dark: "#1F2937", // Dark gray
        // Role-specific colors
        superadmin: "#8B5CF6", // Purple
        admin: "#F59E0B", // Orange
        student: "#10B981", // Green
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
