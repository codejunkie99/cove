/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['DM Mono', 'Menlo', 'monospace'],
      },
      colors: {
        'stone-50': '#fafaf9',
        'stone-100': '#f5f5f4',
        'stone-200': '#e7e5e4',
        'stone-400': '#a8a29e',
        'stone-500': '#78716c',
        'accent-orange': '#fb5607',
        'accent-blue': '#3b82f6',
        'text-primary': '#1c1c1c',
        'text-body': '#374151',
        'text-muted': '#9ca3af',
        'border-stone': '#e7e5e4',
      },
      borderRadius: {
        'card': '12px',
        'sm-card': '8px',
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        cmdAppear: 'cmdAppear 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        cmdAppear: {
          from: { opacity: '0', transform: 'scale(0.96) translateY(-8px)' },
          to: { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      boxShadow: {
        'cmd': '0 24px 60px rgba(0,0,0,0.15), 0 8px 20px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)',
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
        'fab': '0 4px 14px rgba(251,86,7,0.38), 0 1px 3px rgba(0,0,0,0.15)',
        'today': '0 2px 8px rgba(251,86,7,0.35)',
        'seg': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.06)',
        'toggle-knob': '0 1px 2px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
