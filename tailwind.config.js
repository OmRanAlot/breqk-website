/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Breqk "Tether" light palette (from the app's Home/Customize screens)
        bg: '#F8F8F6',
        charcoal: '#1A1A1A',
        muted: '#737373',
        border: '#E5E5E5',
        card: '#FFFFFF',
        // Sage accent borrowed from the app's widget/icon system
        sage: '#5B9A8B',
        seafoam: '#C2E7DA',
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        // The signature "breathing ring" from the delay overlay:
        // ring expands outward and fades, matching the native ObjectAnimator.
        ripple: {
          '0%': { transform: 'scale(0.6)', opacity: '0.45' },
          '70%': { opacity: '0.12' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
      },
      animation: {
        ripple: 'ripple 3s ease-out infinite',
        'ripple-delayed': 'ripple 3s ease-out 1.5s infinite',
        fadeUp: 'fadeUp 0.7s ease-out both',
        breathe: 'breathe 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
