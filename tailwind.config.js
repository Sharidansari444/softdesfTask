/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#40BFFF',
          red: '#FB7181',
          yellow: '#FFC833',
        },
        neutral: {
          dark: '#223263',
          grey: '#9098B1',
          light: '#EBF0FF',
        },
        background: {
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'proxima': ['Proxima Nova', 'sans-serif'],
      },
      fontSize: {
        'xs': ['10px', '1.5em'],
        'sm': ['12px', '1.5em'],
        'base': ['14px', '1.5em'],
        'lg': ['16px', '1.5em'],
        'xl': ['18px', '1.5em'],
        '2xl': ['20px', '1.5em'],
        '3xl': ['24px', '1.5em'],
        '4xl': ['30px', '1.5em'],
      },
      letterSpacing: {
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
      boxShadow: {
        'card': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 8px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'card': '5px',
        'button': '8px',
      }
    },
  },
  plugins: [],
}
