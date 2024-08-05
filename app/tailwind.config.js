/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './uikit/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    colors: {
      transparent: '#00000000',
      black: '#000000',
      white: '#FFFFFF',
      primary: {
        DEFAULT: '#C68650',
        'dark-1': '#7D5D42',
        'dark-2': '#51443A',
        'light-1': '#D19F74',
        'light-2': '#D6AA85',
        'light-3': '#DFBB9E'
      },
      teste: '#414141',
      gray: {
        0: '#414141',
        '0-60': '#414141B99',
        1: '#525252',
        2: '#7B7B7B',
        '2-60': '#7B7B7B99',
        '2-80': '#7B7B7BCC',
        3: '#979797',
        4: '#BABABA',
        5: '#E0E0E0'
      },
      background: '#343434',
      danger: { DEFAULT: '#F46463', light: '#F79191', dark: '#924F4F' },
      success: { DEFAULT: '#7CA859', light: '#A6C38D', dark: '#526840' },
      warning: { DEFAULT: '#EEC24F', light: '#F2CE73', dark: '#896C24' }
    },
    fontFamily: {
      sans: ['Nunito_400Regular', 'sans-serif'],
      'sans-bold': ['Nunito_700Bold', 'sans-serif'],
      'sans-italic': ['Nunito_400Regular_Italic', 'sans-serif']
    },
    fontSize: {
      '3xl': '32px',
      '2xl': '28px',
      xl: '24px',
      lg: '18px',
      base: '16px',
      md: '16px',
      sm: '14px',
      xs: '12px',
      h1: '32px',
      h2: '28px',
      h3: '24px',
      h4: '18px',
      h5: '16px',
      h6: '14px',
      h7: '12px'
    },
    extend: {
      borderRadius: {
        '4xl': '32px'
      }
    }
  },
  plugins: []
};
