/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blueprint: {
          DEFAULT: '#0B1F33',
          ink: '#08141F',
          line: '#5EC8D8',
          amber: '#E8A33D',
          paper: '#F5F7FA',
          slate: '#8B98A5',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-lines': 'linear-gradient(rgba(94,200,216,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(94,200,216,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
}
