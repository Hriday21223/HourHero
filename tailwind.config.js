/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — Warm Greens
        primary: {
          50: '#F0F7F0',
          100: '#DCE8DC',
          200: '#BDD4BD',
          300: '#96B896',
          400: '#6B9E6B',
          500: '#4A7C4A',
          600: '#3A633A',
          700: '#2D4F2D',
          800: '#1F3A1F',
          900: '#142814',
        },
        // Earth Tones
        earth: {
          100: '#FDF8F3',
          200: '#F5EDE4',
          300: '#E8D5C4',
          400: '#D4A574',
          500: '#C4735A',
          600: '#8B7355',
          700: '#6B5B45',
        },
        // Gold Accent
        gold: {
          100: '#FEF7E6',
          200: '#FCE8B8',
          300: '#F5D983',
          400: '#E8C34A',
          500: '#D4A843',
          600: '#B08A30',
        },
        // Neutrals
        neutral: {
          50: '#FAFAF8',
          100: '#F2F0ED',
          200: '#E4E1DC',
          300: '#C5C0B8',
          400: '#9B958C',
          500: '#7A746B',
          600: '#5C574F',
          700: '#3D3933',
          800: '#25221E',
          900: '#141310',
        },
        // Semantic
        success: '#4A7C4A',
        warning: '#D4A843',
        error: '#C4735A',
        info: '#6B9E6B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        display: ['2.25rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.02em' }],
        h1: ['1.875rem', { lineHeight: '1.25', fontWeight: '700', letterSpacing: '-0.015em' }],
        h2: ['1.5rem', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '-0.01em' }],
        h3: ['1.25rem', { lineHeight: '1.35', fontWeight: '600' }],
        h4: ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        body: ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.75rem', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.01em' }],
        badge: ['0.75rem', { lineHeight: '1', fontWeight: '600', letterSpacing: '0.03em' }],
        stat: ['2rem', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.03em' }],
      },
      borderRadius: {
        card: '0.75rem',
        button: '0.5rem',
        input: '0.5rem',
        pill: '9999px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(42, 62, 42, 0.06), 0 1px 2px rgba(42, 62, 42, 0.04)',
        'card-elevated': '0 4px 12px rgba(42, 62, 42, 0.08)',
        'card-hover': '0 12px 24px rgba(42, 62, 42, 0.1)',
        'sm': '0 1px 2px rgba(42, 62, 42, 0.05)',
        'md': '0 4px 6px rgba(42, 62, 42, 0.07)',
        'lg': '0 10px 25px rgba(42, 62, 42, 0.1)',
        'glow-gold': '0 0 20px rgba(212, 168, 67, 0.3)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '300ms',
        slow: '500ms',
        celebrate: '800ms',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}