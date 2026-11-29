/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        'primary-dark': '#E55A2B',
        'primary-hover': '#E55A2B',
        secondary: '#4A90E2',
        success: '#38A169',
        danger: '#E53E3E',
        error: '#E53E3E',
        border: '#30363D',
        'border-strong': '#455064',
        bg: '#0A0E17',
        'bg-elevated': '#111827',
        'bg-subtle': '#161D2F',
        fg: '#F8FAFC',
        'fg-muted': '#A8B3CF',
        'fg-dim': '#7C879F',
      },
      fontFamily: {
        heading: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,107,53,0.25), 0 8px 24px rgba(255,107,53,0.18)',
        panel: '0 1px 2px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.18)',
      }
    }
  },
  plugins: [],
}
