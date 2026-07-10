import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic color palette untuk Coffeeshop
        primary: {
          DEFAULT: "#2C1E16", // Deep Espresso / Warna brand utama
          light: "#4A3326",
          dark: "#1A110D",
        },
        secondary: {
          DEFAULT: "#F5E6D3", // Warm Cream / Latte
          light: "#FAF4EC",
          dark: "#E3CDB0",
        },
        accent: {
          DEFAULT: "#D4A373", // Caramel Gold
          hover: "#C3905D",
        },
        neutral: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          800: "#262626", // Teks body
          900: "#171717", // Heading
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        // Font setup menggunakan variabel CSS dari layout.tsx
        playfair: ["var(--font-playfair)", "serif"],
        lato: ["var(--font-lato)", "sans-serif"],
      },
      spacing: {
        // Skala padding konsisten untuk container/section
        "section-sm": "4rem",    // Padding Y di Mobile (64px)
        "section-md": "6rem",    // Padding Y di Tablet (96px)
        "section-lg": "8rem",    // Padding Y di Desktop (128px)
      },
    },
  },
  plugins: [],
};
export default config;
