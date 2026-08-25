/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#050508",
          darker: "#020204",
          panel: "rgba(10, 15, 24, 0.85)",
          glass: "rgba(5, 12, 22, 0.75)",
          border: "rgba(0, 240, 255, 0.3)",
          matrix: "#39ff14",
          "matrix-dim": "rgba(57, 255, 20, 0.4)",
          cyan: "#00f0ff",
          "cyan-dim": "rgba(0, 240, 255, 0.3)",
          pink: "#ff007f",
          yellow: "#ffe600",
          purple: "#9d00ff",
          red: "#ff2a2a",
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Share Tech Mono"', 'monospace'],
        orbitron: ['"Orbitron"', 'sans-serif'],
      },
      boxShadow: {
        'matrix-glow': '0 0 15px rgba(57, 255, 20, 0.5), inset 0 0 10px rgba(57, 255, 20, 0.2)',
        'cyan-glow': '0 0 15px rgba(0, 240, 255, 0.5), inset 0 0 10px rgba(0, 240, 255, 0.2)',
        'pink-glow': '0 0 15px rgba(255, 0, 127, 0.5), inset 0 0 10px rgba(255, 0, 127, 0.2)',
        'window-glow': '0 10px 30px rgba(0, 0, 0, 0.9), 0 0 20px rgba(0, 240, 255, 0.15)',
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'glitch': 'glitch 0.3s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        }
      }
    },
  },
  plugins: [],
}
