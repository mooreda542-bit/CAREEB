/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: 'var(--color-primary-navy)',
          'navy-light': 'var(--color-primary-navy-light)',
          'navy-dark': 'var(--color-primary-navy-dark)',
          blue: '#2676E8',
          'blue-hover': '#1e62c6',
          'blue-light': 'var(--color-primary-blue-light)',
          green: '#19A68C',
          'green-hover': '#148671',
          'green-light': 'var(--color-accent-green-light)',
          bg: 'var(--color-bg)',
          surface: 'var(--color-surface)',
          border: 'var(--color-border)',
          'border-focus': '#2676E8',
          text: {
            main: 'var(--color-text-main)',
            secondary: 'var(--color-text-secondary)',
            muted: 'var(--color-text-muted)',
          },
          status: {
            error: '#EF4444',
            'error-light': 'var(--color-status-error-light)',
            warning: '#F59E0B',
            'warning-light': 'var(--color-status-warning-light)',
            success: '#10B981',
            'success-light': 'var(--color-status-success-light)',
          },
        },
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        latin: ['"Inter"', 'system-ui', 'sans-serif'],
        sans: ['var(--font-primary)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['3.25rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],       // ~52px desktop
        'hero-mobile': ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }], // ~36px
        page: ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.015em' }],     // ~36px
        'page-mobile': ['1.75rem', { lineHeight: '1.3' }],                         // ~28px
        section: ['1.625rem', { lineHeight: '1.35' }],                             // ~26px
        card: ['1.1875rem', { lineHeight: '1.4' }],                               // ~19px
        body: ['1rem', { lineHeight: '1.65' }],                                    // 16px
        supporting: ['0.875rem', { lineHeight: '1.5' }],                           // 14px
        btn: ['0.9375rem', { lineHeight: '1.4' }],                                 // 15px
        caption: ['0.75rem', { lineHeight: '1.4' }],                              // 12px
      },
      borderRadius: {
        'qareeb-sm': '0.375rem', // 6px
        'qareeb': '0.625rem',    // 10px
        'qareeb-md': '0.75rem',  // 12px
        'qareeb-lg': '1rem',     // 16px
        'qareeb-xl': '1.25rem',  // 20px
      },
      boxShadow: {
        'qareeb-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'qareeb-card': '0 2px 8px -2px rgba(0, 0, 0, 0.08), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'qareeb-hover': '0 12px 24px -6px rgba(0, 0, 0, 0.12), 0 4px 8px -2px rgba(0, 0, 0, 0.06)',
        'qareeb-dropdown': '0 16px 36px -8px rgba(0, 0, 0, 0.2), 0 4px 10px -3px rgba(0, 0, 0, 0.08)',
        'qareeb-glow': '0 0 0 3px rgba(38, 118, 232, 0.25)',
      },
      transitionTimingFunction: {
        'qareeb-bounce': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
