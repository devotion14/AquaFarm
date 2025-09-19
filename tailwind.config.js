/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(248, 250%, 252%)",
        foreground: "hsl(215, 28%, 17%)",
        primary: "hsl(213, 94%, 68%)",
        secondary: "hsl(220, 14%, 96%)",
        accent: "hsl(210, 10%, 60%)",
        border: "hsl(220, 13%, 91%)",
      },
      boxShadow: {
        ocean: "0 10px 30px -10px hsl(213, 94%, 68%, 0.3)",
        card: "0 4px 6px -1px hsl(220, 13%, 91%, 0.1), 0 2px 4px -1px hsl(220, 13%, 91%, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;


