/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './uikit/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './modules/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F4845F',
          'dark-1': '#F79D65',
          'dark-2': '#51443A',
          'light-1': '#F79D65',
          'light-2': '#D6AA85',
          'light-3': '#DFBB9E'
        },
        teste: '#414141',
        gray: {
          0: '#E0E0E0',
          '0-60': '#E0E0E099',
          1: '#BABABA',
          2: '#979797',
          '2-60': '#97979799',
          '2-80': '#979797CC',
          3: '#7B7B7B',
          4: '#525252',
          5: '#414141'
        },
        background: '#F3F3F3',
        // danger: { DEFAULT: '#F46463', light: '#F79191', dark: '#924F4F' },
        // success: { DEFAULT: '#7CA859', light: '#A6C38D', dark: '#526840' },
        // warning: { DEFAULT: '#EEC24F', light: '#F2CE73', dark: '#896C24' },
        danger: { DEFAULT: '#ff736b', light: '#fc9f9a', dark: '#a6635e' },
        success: { DEFAULT: '#07C586', light: '#85ffd6', dark: '#42ad89' },
        warning: { DEFAULT: '#F4D06F', light: '#ffe6a1', dark: '#c7ae69' },
        info: { DEFAULT: '#8FBFE0', dark: '#7C77B9' }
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
      borderRadius: {
        '4xl': '32px'
      }
    }
  },
  plugins: []
};
