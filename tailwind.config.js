/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Larger text across the app (readability request).
    fontSize: {
      xs: ["0.9rem", { lineHeight: "1.35rem" }],
      sm: ["1.0625rem", { lineHeight: "1.6rem" }],
      base: ["1.1875rem", { lineHeight: "1.75rem" }],
      lg: ["1.3125rem", { lineHeight: "1.85rem" }],
      xl: ["1.5rem", { lineHeight: "2rem" }],
    },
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
