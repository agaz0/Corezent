/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': 'system-ui, sans-serif',
      },
      colors: {
        'cm-bg': 'rgb(var(--cm-bg) / <alpha-value>)',
        'cm-fg': 'rgb(var(--cm-fg) / <alpha-value>)',
        'cm-muted': 'rgb(var(--cm-muted) / <alpha-value>)',
        'cm-card': 'rgb(var(--cm-card) / <alpha-value>)',
        'cm-border': 'rgb(var(--cm-border) / <alpha-value>)',
        'cm-accent': 'rgb(var(--cm-accent) / <alpha-value>)',
        'cm-accent-2': 'rgb(var(--cm-accent-2) / <alpha-value>)',
      },
      boxShadow: {
        'soft': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'glow': '0 8px 16px rgba(59, 130, 246, 0.3)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.15), transparent 50%)',
        'light-gradient': 'radial-gradient(circle at 50% 100%, rgba(59, 130, 246, 0.1), transparent 50%)',
      }
    }
  },
  plugins: []
};
