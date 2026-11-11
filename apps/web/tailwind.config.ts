import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // EduNexus Sovereign EdTech Core Palette
        primary: {
          DEFAULT: '#1D4ED8', // Deep Academic Blue
          foreground: '#FFFFFF',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#1D4ED8',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          fixed: '#DCE1FF',
          'fixed-dim': '#B7C4FF',
          container: '#1D4ED8',
          'on-container': '#CAD3FF',
        },
        secondary: {
          DEFAULT: '#0D9488', // Deep Scholastic Teal
          foreground: '#FFFFFF',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
          fixed: '#89F5E7',
          'fixed-dim': '#6BD8CB',
          container: '#86F2E4',
          'on-container': '#006F66',
        },
        accent: {
          DEFAULT: '#D97706', // Imperial Amber Gold
          foreground: '#FFFFFF',
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        tertiary: {
          DEFAULT: '#D97706',
          foreground: '#FFFFFF',
          container: '#8D4B00',
          'on-container': '#FFCBA3',
          fixed: '#FFDCC3',
          'fixed-dim': '#FFB77D',
        },
        surface: {
          DEFAULT: '#FAF8FF',
          dim: '#D2D9F4',
          bright: '#FAF8FF',
          lowest: '#FFFFFF',
          low: '#F2F3FF',
          container: '#EAEDFF',
          high: '#E2E7FF',
          highest: '#DAE2FD',
          variant: '#DAE2FD',
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F1F5F9',
          foreground: '#64748B',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#0F172A',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#0F172A',
        },
        brand: {
          blue: '#1D4ED8',
          teal: '#0D9488',
          amber: '#D97706',
          slate: '#0F172A',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-noto-ethiopic)', 'sans-serif'],
        headline: ['var(--font-plus-jakarta)', 'var(--font-noto-ethiopic)', 'sans-serif'],
        ethiopic: ['var(--font-noto-ethiopic)', 'sans-serif'],
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem',
        gutter: '1.5rem',
        'gutter-mobile': '0.75rem',
        margin: '2rem',
        'margin-mobile': '1rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
