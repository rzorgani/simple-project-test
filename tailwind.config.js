/** @type {import('tailwindcss').Config} */
import ansio from 'auto-regex';
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [ansio],
};
