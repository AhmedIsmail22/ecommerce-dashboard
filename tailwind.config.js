/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // dark: "#052e20",     
          // primary: "#007a48",  
          // vibrant: "#10b981",  
          // light: "#007a481a",  
          // canvas: "#f9fbfb",   

          dark: "#1A1815",
          primary: "#C5B06A",
          vibrant: "#D8C98A",
          light: "#F5EFCF",
          canvas: "#FAF7EE",

          text: "#1A1815",
          textMuted: "#6E6658",
          border: "#E6DDC0",
          white: "#FFFFFF",
        },
      },
    },
  },
  plugins: [],
};
