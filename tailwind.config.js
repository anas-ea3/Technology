module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1600px',
      },
    },
    extend: {
      colors: {
        primary: '#703a95',
        'primary-dark': '#532b6e',
        'primary-light': '#f1ebf4',
      },
      fontFamily: {},
      transitionProperty: {
        height: 'height',
        spacing: 'margin, padding',
      },
    },
  },
  plugins: [],
}
