import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary - HR Green brand green
        primary: {
          50: '#f4f7f4',
          100: '#e6ede6',
          200: '#cddccd',
          300: '#a8c2a5',
          400: '#7da67c',
          500: '#5d9741',  // HR Green logo green
          600: '#4a7833',
          700: '#3b5f29',
          800: '#2f4b23',
          900: '#273d1e',
          950: '#152010',
        },
        // Accent - HR Green blue accent (#0693e3)
        accent: {
          50: '#e6f4fa',
          100: '#c2e4f2',
          200: '#99cfea',
          300: '#70bae1',
          400: '#47a5d9',
          500: '#0693e3',  // Primary accent blue
          600: '#0576b8',
          700: '#045a8c',
          800: '#033d61',
          900: '#022136',
        },
        // Neutral - corporate grays (HR Green uses charcoal for text/buttons)
        neutral: {
          50: '#f8f8f8',
          100: '#ededed',
          200: '#dfdfdf',
          300: '#c8c8c8',
          400: '#9e9e9e',
          500: '#757575',
          600: '#5c5c5c',
          700: '#3f3f3f',
          800: '#32373c',  // HR Green button color
          900: '#1f2124',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
        'display-5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-4xl': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-3xl': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-2xl': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-xl': ['1.5rem', { lineHeight: '1.25' }],
        'display-lg': ['1.25rem', { lineHeight: '1.3' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body-base': ['1rem', { lineHeight: '1.75' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '74': '18.5rem',
        '78': '19.5rem',
        '82': '20.5rem',
        '86': '21.5rem',
        '90': '22.5rem',
        '94': '23.5rem',
        '98': '24.5rem',
        '102': '25.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 8px 0 rgba(0, 0, 0, 0.04), 0 4px 24px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 12px 0 rgba(0, 0, 0, 0.06), 0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'elevated': '0 8px 24px 0 rgba(0, 0, 0, 0.08), 0 16px 48px 0 rgba(0, 0, 0, 0.1)',
        'premium': '0 12px 32px 0 rgba(0, 0, 0, 0.08), 0 24px 64px 0 rgba(0, 0, 0, 0.12)',
        'elegant': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 6px 16px 0 rgba(0, 0, 0, 0.06)',
        'luxury': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
