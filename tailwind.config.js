/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Rounder, friendlier corners across the whole app (design refresh).
      borderRadius: {
        lg: "1rem",
        xl: "1.25rem",
        "2xl": "1.75rem",
      },
      boxShadow: {
        sm: "0 2px 10px rgba(120, 60, 20, 0.08)",
        DEFAULT: "0 4px 16px rgba(120, 60, 20, 0.10)",
      },
    },
  },
  plugins: [],
};
