import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050607",
        graphite: {
          1: "#0E1012",
          2: "#13161A",
          3: "#1B2026",
          4: "#252C35"
        },
        cmyk: {
          c: "#00E5FF",
          m: "#FF2BD6",
          y: "#FFD400"
        }
      },
      boxShadow: {
        glowC: "0 0 0 1px rgba(0,229,255,0.28), 0 0 32px rgba(0,229,255,0.12)",
        glowM: "0 0 0 1px rgba(255,43,214,0.28), 0 0 32px rgba(255,43,214,0.12)",
        glowY: "0 0 0 1px rgba(255,212,0,0.28), 0 0 32px rgba(255,212,0,0.12)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
} satisfies Config;
