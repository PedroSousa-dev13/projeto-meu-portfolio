/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tokens do tema "Sinal" — valores em globals.css
        v2: {
          bg: 'var(--ds-v2-bg)',
          card: 'var(--ds-v2-card)',
          card2: 'var(--ds-v2-card2)',
          border: 'var(--ds-v2-border)',
          'border-hover': 'var(--ds-v2-border-hover)',
          'cta-bg': 'var(--ds-v2-cta-bg)',
          'cta-txt': 'var(--ds-v2-cta-txt)',
          muted: 'var(--ds-v2-muted)',
          muted2: 'var(--ds-v2-muted2)',
        },
        content: {
          primary: 'var(--ds-content-primary)',
          secondary: 'var(--ds-content-secondary)',
        },
        // Só para estados ao vivo e picos
        peak: 'var(--ds-peak)',
        'on-peak': 'var(--ds-on-peak)',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-martian)', 'ui-monospace', 'monospace'],
      },
      spacing: { gutter: 'var(--gutter)' },
    },
  },
  plugins: [],
}
