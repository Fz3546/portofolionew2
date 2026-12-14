/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        surface: 'var(--surface)',
        surface2: 'var(--surface-2)',
        surface3: 'var(--surface-3)',
        'surface-hover': 'var(--surface-hover)',
        accent: 'var(--accent)',
        'accent-bold': 'var(--accent-bold)',
        'accent-soft': 'var(--accent-soft)',
        gold: 'var(--gold)',
        'gold-light': 'var(--gold-light)',
        'gold-soft': 'var(--gold-soft)',
        text: 'var(--text)',
        text2: 'var(--text-2)',
        text3: 'var(--text-3)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        'border-glow': 'var(--border-glow)',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        signature: ['Caveat', 'cursive'],
      },
      boxShadow: {
        glow: '0 24px 80px -24px rgba(124, 58, 237, 0.48)',
        gold: '0 24px 70px -28px rgba(212, 175, 55, 0.42)',
        panel: '0 30px 80px -36px rgba(0, 0, 0, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '.45', transform: 'scale(1.18)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
        shimmer: 'shimmer 7s linear infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}
