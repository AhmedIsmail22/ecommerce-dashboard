/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#052e20",     
          primary: "#007a48",  
          vibrant: "#10b981",  
          light: "#007a481a",  
          canvas: "#f9fbfb",   
        },
      },
    },
  },
  plugins: [],
};
