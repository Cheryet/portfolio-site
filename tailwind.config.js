/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        lg: '3rem'
      },
      screens: {
        '2xl': '1280px'
      }
    },
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      fontSize: {
        'hero-h1': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-h2': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.65' }]
      },
      colors: {
        brand: {
          DEFAULT: '#7349FB',
          soft: '#A387FF'
        },
        surface: {
          base: '#FFFFFF',
          soft: '#F7F7F8',
          dark: '#0D0D0E',
          muted: '#1C1C1D'
        },
        text: {
          primary: '#050505',
          muted: '#0F172A',
          inverse: '#FFFFFF'
        },
        border: {
          DEFAULT: '#E4E4E7',
          dark: '#2A2A2D'
        }
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem'
      },
      boxShadow: {
        'brand-lg': '0 20px 45px -20px rgba(115, 73, 251, 0.45)',
        'card-soft': '0 20px 50px -35px rgba(15, 23, 42, 0.45)'
      },
      borderRadius: {
        xl: '1.5rem'
      },
      transitionTimingFunction: {
        'soft-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)'
      }
    }
  },
  plugins: []
};
