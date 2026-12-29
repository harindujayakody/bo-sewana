const plugin = require('tailwindcss/plugin');

const palette = require('./src/lib/palette.json');

const names = Object.keys(palette.light);
const toVars = (colors) =>
  Object.fromEntries(Object.entries(colors).map(([name, hex]) => [`--${name}`, hex]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      // shadcn colour names, so React Native Reusables components can be pasted in.
      colors: Object.fromEntries(names.map((name) => [name, `var(--${name})`])),
      fontFamily: {
        sans: ['NotoSansSinhala_400Regular'],
        'sans-semibold': ['NotoSansSinhala_600SemiBold'],
        serif: ['NotoSerifSinhala_700Bold'],
        heading: ['NotoSansSinhala_800ExtraBold'],
      },
      // Keep Noto: Yaldevi, Gemunu Libre and Stick No Bills drop the mark in "ෝ", so "පෝය" is misspelled.
      // Sinhala vowel signs sit above and below the line, so line heights are generous.
      fontSize: {
        label: ['15px', '24px'],
        body: ['18px', '30px'],
        card: ['17px', '27px'],
        title: ['21px', '34px'],
        display: ['27px', '43px'],
      },
    },
  },
  plugins: [
    plugin(({ addBase }) =>
      addBase({
        ':root': toVars(palette.light),
        '@media (prefers-color-scheme: dark)': { ':root': toVars(palette.dark) },
      })
    ),
  ],
};
