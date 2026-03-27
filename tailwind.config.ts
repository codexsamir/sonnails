import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        rose: "#FF4DA6",
        gold: "#D4A017",
        ink: "#161112",
        ivory: "#F5EEE8",
        parchment: "#ECE2D7",
        mist: "#6E625A"
      },
      boxShadow: {
        soft: "0 14px 50px rgba(15, 10, 10, 0.12)",
        float: "0 22px 40px rgba(20, 10, 13, 0.16)"
      },
      borderRadius: {
        organic: "2rem"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        drift: "drift 8s ease-in-out infinite",
        marquee: "marquee 28s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
