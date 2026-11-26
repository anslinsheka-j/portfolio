/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          DEFAULT: '#2563EB',
          600: '#2563eb',
          700: '#1d4ed8',
          dark: '#1e40af',
        },
        secondary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          500: '#14b8a6',
          DEFAULT: '#0EA5A4',
          600: '#0d9488',
          700: '#0f766e',
        },
        navy: {
          DEFAULT: '#102A43',
          dark: '#0a1a2b',
          light: '#243b53',
        },
        slatebg: '#F8FAFC',
        textmain: '#1E293B',
        textmuted: '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(16, 42, 67, 0.06), 0 2px 6px -1px rgba(16, 42, 67, 0.04)',
        'soft-lg': '0 12px 30px -4px rgba(16, 42, 67, 0.08), 0 4px 12px -2px rgba(16, 42, 67, 0.04)',
        'glow-primary': '0 0 25px -4px rgba(37, 99, 235, 0.25)',
        'glow-teal': '0 0 25px -4px rgba(14, 165, 164, 0.25)',
        'card': '0 1px 3px rgba(0,0,0,0.05), 0 10px 24px -6px rgba(16,42,67,0.06)',
      },
      animation: {
        'float-slow': 'float 5s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
}
