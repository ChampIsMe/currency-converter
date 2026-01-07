import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  important: true, // Enable important mode to override Ant Design styles
  plugins: [],
  theme: {
    extend: {
      fontFamily: {
        birthstone: ['Birthstone', 'cursive'],
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
    },
  },
};
