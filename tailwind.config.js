/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF4FC',
          100: '#D7E6F9',
          200: '#AECEF2',
          300: '#7AAEE8',
          400: '#4488DC',
          500: '#1E6BCB',
          600: '#0F52AC', // primary blue
          700: '#0C3F87',
          800: '#0A2F66',
          900: '#081E42',
          950: '#04101F',
        },
        gold: {
          50: '#FBF6E9',
          100: '#F5E8C2',
          200: '#EBD391',
          300: '#DFBC60',
          400: '#D4A537', // accent gold - offers / verification stamps
          500: '#B6862A',
          600: '#8F6A20',
        },
        mist: {
          50: '#F7F9FC',
          100: '#F0F3F8', // light gray
          200: '#E3E9F1',
          300: '#CCD6E4',
        },
        ink: '#0B1626',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(180deg, rgba(8,30,66,0.15) 0%, rgba(8,30,66,0.55) 55%, rgba(8,30,66,0.92) 100%)',
        'navy-radial':
          'radial-gradient(circle at 50% 0%, #123B6E 0%, #081E42 60%, #04101F 100%)',
        'card-sheen':
          'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 60%)',
      },
      boxShadow: {
        card: '0 4px 24px -8px rgba(11, 22, 38, 0.12)',
        'card-hover': '0 16px 40px -12px rgba(11, 22, 38, 0.22)',
        glass: '0 8px 32px rgba(8, 30, 66, 0.18)',
        stamp: 'inset 0 0 0 1.5px rgba(212,165,55,0.55)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
