import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-app': '#0A0B0E',
        'bg-surface-1': '#111317',
        'bg-surface-2': '#16181D',
        'bg-surface-3': '#1B1E25',
        'bg-surface-4': '#232730',
        'fg-1': '#E6E8EE',
        'fg-2': '#A0A4AE',
        'fg-3': '#6B7280',
        'fg-4': '#4A4F5A',
        'border-1': '#22252C',
        'border-2': '#2D3038',
        'border-3': '#353944',
        'accent-ai': '#6BE5C6',
        'accent-ai-hover': '#82EBD0',
        'accent-ai-press': '#54D6B5',
        'sev-critical': '#FF4D6D',
        'sev-high': '#FF8A3D',
        'sev-medium': '#F5C451',
        'sev-low': '#5CB8FF',
        'status-success': '#4ADE80',
        'status-failed': '#FF4D6D',
        'status-warning': '#F5C451',
        'status-running': '#5CB8FF',
        'status-pending': '#A0A4AE',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        '10': '10px',
        '11': '11px',
        '12': '12px',
        '13': '13px',
      },
      spacing: {
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '12': '48px',
        '60': '240px',
        '14': '56px',
      },
      borderRadius: {
        badge: '4px',
        btn: '6px',
        menu: '8px',
        card: '12px',
      },
      transitionTimingFunction: {
        'ui': 'cubic-bezier(0.2,0,0,1)',
      },
      transitionDuration: {
        '150': '150ms',
      },
      animation: {
        'pulse-dot': 'pulse-dot 1.2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
    },
  },
  plugins: [],
}

export default config
