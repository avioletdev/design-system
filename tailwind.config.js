import preset from './src/tailwind.preset';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [preset],
  theme: {
    extend: {},
  },
  plugins: [],
}
