/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Warm Ivory / Champagne palette ──────────────────────────────
        ivory: {
          50:  '#fdf9f4',  // warmest near-white — replaces harsh white
          100: '#f8f1e6',  // warm ivory — primary bg
          200: '#f0e5d1',  // champagne beige — secondary bg
          300: '#e5d4b8',  // warm sand — tertiary / card borders
          400: '#d4be98',  // medium sand — muted borders
        },
        // ── Blush / Clay ─────────────────────────────────────────────────
        blush: {
          light:   '#f7eae2',
          DEFAULT: '#d4a59a',
          deep:    '#b8796b',
        },
        // ── Stone / Warm Grey ─────────────────────────────────────────────
        stone: {
          warm:  '#8c7b69',
          mid:   '#6e5e4e',
          deep:  '#4a3f35',
        },
        // ── Charcoal text tones ───────────────────────────────────────────
        charcoal: {
          DEFAULT: '#2a2420',
          soft:    '#3e3730',
          light:   '#5c5349',
        },
        // ── Gold / Champagne accents ──────────────────────────────────────
        gold: {
          light:   '#e8d5a3',
          DEFAULT: '#c9a96e',
          deep:    '#a8843e',
          muted:   '#b8954a',
        },
        // ── Warm section backgrounds ──────────────────────────────────────
        sand: {
          50:  '#faf5ee',
          100: '#f3ead8',
          200: '#e8dcc2',
        },
        // ── Olive sage accent ─────────────────────────────────────────────
        sage: {
          light:   '#d8ddd0',
          DEFAULT: '#9da896',
          deep:    '#6b7564',
        },
        // keep old cream names as aliases so no imports break
        cream: {
          50:  '#fdf9f4',
          100: '#f8f1e6',
          200: '#f0e5d1',
          300: '#e5d4b8',
          400: '#d4be98',
        },
      },
      fontFamily: {
        serif:   ['Playfair Display', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.7s ease-out forwards',
        'slide-up':   'slideUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float':      'float 5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(28px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float:   { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-8px)' } },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
      },
      screens: { xs: '375px' },
      spacing: {
        '18': '4.5rem', '22': '5.5rem', '88': '22rem',
        '100': '25rem', '112': '28rem', '128': '32rem',
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(42,36,32,0.08), 0 1px 2px rgba(42,36,32,0.06)',
        'warm-md': '0 4px 16px rgba(42,36,32,0.10), 0 2px 6px rgba(42,36,32,0.06)',
        'warm-lg': '0 8px 32px rgba(42,36,32,0.12), 0 4px 12px rgba(42,36,32,0.08)',
        'gold':    '0 4px 20px rgba(201,169,110,0.30)',
      },
    },
  },
  plugins: [],
}
