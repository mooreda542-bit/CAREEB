/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#102A43',
          'navy-light': '#1b3a5c',
          'navy-dark': '#0b1c2d',
          blue: '#2676E8',
          'blue-hover': '#1e62c6',
          'blue-light': '#E9F2FE',
          green: '#19A68C',
          'green-hover': '#148671',
          'green-light': '#E8F7F4',
          bg: '#F5F8FC',
          surface: '#FFFFFF',
          border: '#E2E8F0',
          'border-focus': '#2676E8',
          text: {
            main: '#142333',
            secondary: '#64748B',
            muted: '#94A3B8',
          },
          status: {
            error: '#EF4444',
            'error-light': '#FEF2F2',
            warning: '#F59E0B',
            'warning-light': '#FFFBEB',
            success: '#10B981',
            'success-light': '#ECFDF5',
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
        'qareeb-sm': '0 1px 2px 0 rgba(16, 42, 67, 0.04)',
        'qareeb-card': '0 2px 8px -2px rgba(16, 42, 67, 0.06), 0 1px 4px -1px rgba(16, 42, 67, 0.04)',
        'qareeb-hover': '0 12px 24px -6px rgba(16, 42, 67, 0.09), 0 4px 8px -2px rgba(16, 42, 67, 0.04)',
        'qareeb-dropdown': '0 16px 36px -8px rgba(16, 42, 67, 0.12), 0 4px 10px -3px rgba(16, 42, 67, 0.05)',
        'qareeb-glow': '0 0 0 3px rgba(38, 118, 232, 0.15)',
      },
      transitionTimingFunction: {
        'qareeb-bounce': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
