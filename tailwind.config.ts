import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design system colors from DESIGN.md
        ink: '#1A1A1A',
        'muted-ink': '#6B6B6B',
        canvas: '#FFFFFF',
        surface: '#F5F5F5',
        'surface-warm': '#F8F6F3',
        border: '#E5E5E5',
        'border-subtle': '#EEEEEE',
        action: '#F06B54',
        'action-hover': '#E05A43',
        primary: '#F06B54',
        'primary-light': '#FEF2F2',
        success: '#287A55',
        warning: '#A86A18',
        danger: '#B84036',
      },
      fontFamily: {
        // Interface font - Geist (via Vercel font optimization)
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        // Display font - Perfectly Nineties (editorial serif)
        serif: ['var(--font-perfectly-nineties)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['3rem', { lineHeight: '1.1', fontWeight: '400' }],
        'display-lg': ['2.25rem', { lineHeight: '1.15', fontWeight: '400' }],
        'display-md': ['1.75rem', { lineHeight: '1.2', fontWeight: '400' }],
        body: ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-small': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        label: ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }],
        navigation: ['0.875rem', { lineHeight: '1.4', fontWeight: '400' }],
        wordmark: ['1.5rem', { lineHeight: '1.2', fontWeight: '400' }],
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
      },
      borderRadius: {
        'input': '8px',
        'card': '16px',
        'button': '9999px', // pill shape
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'panel': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
      },
    },
  },
  plugins: [],
};

export default config;