import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Editorial palette: deep ink, warm bone, single confident accent.
        ink: {
          DEFAULT: "#0E0E12",
          900: "#0E0E12",
          800: "#1A1A1F",
          700: "#2A2A30",
          600: "#3F3F46",
          500: "#5C5C66",
          400: "#83838E",
          300: "#A8A8B0",
          200: "#CFCFD3",
          100: "#E5E5E8",
        },
        bone: {
          DEFAULT: "#F2EDE4",
          50: "#FAF7F1",
          100: "#F2EDE4",
          200: "#E5DDCD",
          300: "#CFC4AE",
        },
        // Single accent — a confident warm persimmon. Used sparingly.
        accent: {
          DEFAULT: "#D24E2A",
          600: "#B33F1E",
          500: "#D24E2A",
          400: "#E27050",
          200: "#F0BCAA",
          100: "#FAE3D8",
        },
        // Tertiary accent — deep oxblood for editorial weight.
        oxblood: {
          DEFAULT: "#4A1D24",
          700: "#3A171C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Editorial display scale
        "display-xs": ["clamp(2rem, 1.5rem + 1.6vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(2.5rem, 1.8rem + 2vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(3rem, 2.2rem + 2.6vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(3.5rem, 2.4rem + 4vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        "display-xl": ["clamp(4rem, 2.4rem + 6vw, 8.5rem)", { lineHeight: "0.94", letterSpacing: "-0.04em" }],
      },
      letterSpacing: {
        eyebrow: "0.22em",
        tightish: "-0.02em",
      },
      maxWidth: {
        prose2: "62ch",
        prose3: "70ch",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0.65, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
