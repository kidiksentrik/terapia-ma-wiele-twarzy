/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#030816',
          900: '#061024',
          850: '#091632',
          800: '#0D1E42',
          700: '#152C5B',
          600: '#1E4085',
        },
        ice: {
          100: '#EBF4FF',
          200: '#C8DFFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#38BDF8',
        },
      },
      boxShadow: {
        glass: '0 10px 26px -14px rgba(0, 6, 20, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)',
        'glow-blue': '0 0 24px -6px rgba(56, 189, 248, 0.35)',
        'glow-white': '0 0 22px -6px rgba(219, 234, 254, 0.28)',
      },
    },
  },
  plugins: [],
};
