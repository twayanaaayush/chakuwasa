/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F1EA',
          2: '#ECE7DC',
          3: '#E3DDCE',
          bleach: '#FAF8F2',
        },
        ink: {
          DEFAULT: '#1A1A1A',
        },
        signal: {
          DEFAULT: '#F2A81E',
          deep: '#8A5200',
          soft: '#FBE6B6',
        },
        ember: {
          DEFAULT: '#C14A2B',
          soft: '#F4D7CB',
        },
        honey: '#E3B23C',
        mist: '#B9C7D1',
        dark: {
          bg: '#14130F',
          bg2: '#1E1C18',
          ink: '#EFEBE0',
        },
      },
      fontFamily: {
        display: ['"Tsukimi Rounded"', '"Cooper BT"', 'Georgia', 'serif'],
        poster: ['Pompiere', '"Bodoni 72"', 'serif'],
        hand: ['Mynerve', 'Caveat', 'cursive'],
        body: ['Geist', '-apple-system', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono"', '"SF Mono"', 'Menlo', 'monospace'],
        dv: ['"Tiro Devanagari Hindi"', '"Tsukimi Rounded"', 'serif'],
      },
    },
  },
  plugins: [],
};
