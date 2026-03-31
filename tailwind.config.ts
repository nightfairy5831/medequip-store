import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#EBF5FF",
          100: "#D6EBFF",
          200: "#ADD6FF",
          300: "#85C2FF",
          400: "#5CADFF",
          500: "#0070C0",
          600: "#005A9E",
          700: "#004680",
          800: "#003362",
          900: "#002244",
        },
        secondary: {
          50: "#E6FBFA",
          100: "#CCF7F5",
          200: "#99EFEB",
          300: "#66E7E0",
          400: "#33DFD6",
          500: "#00B4A6",
          600: "#009085",
          700: "#006C64",
          800: "#004843",
          900: "#002421",
        },
        accent: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #0070C0 0%, #00B4A6 100%)",
        "gradient-secondary":
          "linear-gradient(135deg, #00B4A6 0%, #0070C0 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #002244 0%, #004680 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
