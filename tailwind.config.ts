import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep midnight-blue "night sky" base — the Festival of Lights canvas
        night: {
          50: '#eef1fb',
          100: '#d2d9f3',
          200: '#a3b1e6',
          300: '#6f82d2',
          400: '#43539f',
          500: '#2a357a',
          600: '#1a2360',
          700: '#111a4d',
          800: '#0a1038',
          900: '#060a26',
          950: '#04061a',
          DEFAULT: '#0a1038',
        },
        // Warm candle-flame glow — primary accent (gold)
        glow: {
          50: '#fff8e6',
          100: '#fff0c2',
          200: '#ffe08a',
          300: '#ffd066',
          400: '#ffc24b',
          500: '#f7b32b',
          600: '#e09412',
          700: '#b2700c',
          DEFAULT: '#ffc24b',
        },
        // Warm ember / flame orange
        spark: {
          100: '#ffdcc2',
          200: '#ffb98a',
          300: '#ff9a5c',
          400: '#ff8640',
          500: '#ff7a2f',
          600: '#ec5f14',
          DEFAULT: '#ff7a2f',
        },
        // Chabad royal blue accent
        royal: {
          300: '#7d93e8',
          400: '#4f6bd6',
          500: '#2f4cc2',
          600: '#213a9e',
          DEFAULT: '#2f4cc2',
        },
        ember: '#ff5a3c',
        cream: '#fdf8ef',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'float': 'float 7s ease-in-out infinite',
        'flicker': 'flicker 2.6s ease-in-out infinite',
        'flicker-slow': 'flicker 3.9s ease-in-out infinite',
        'twinkle': 'twinkle 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scaleY(1) scaleX(1)', opacity: '1' },
          '25%': { transform: 'scaleY(1.08) scaleX(0.96)', opacity: '0.92' },
          '50%': { transform: 'scaleY(0.94) scaleX(1.04)', opacity: '1' },
          '75%': { transform: 'scaleY(1.05) scaleX(0.98)', opacity: '0.95' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.9' },
        },
      },
      boxShadow: {
        'card': '0 2px 20px rgba(4, 6, 26, 0.35)',
        'card-hover': '0 18px 50px rgba(4, 6, 26, 0.55)',
        'glow': '0 0 40px rgba(255, 194, 75, 0.45)',
        'glow-lg': '0 0 80px rgba(255, 194, 75, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
