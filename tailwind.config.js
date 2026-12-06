/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{njk,yaml,js,md}", "./page/php/*.php", "./page/javascript/*.js"],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        'dark-white': '#cccccc',
        'normal-red': '#f73d3d',
        'normal-white': '#ffffff',
        'dark-black': '#0f1119',
        'normal-black': '#1d1f2b',
        'term-line': '#3a3e52',
        'term-bar': '#161823',
        'term-muted': '#8a8fa6',
        'term-amber': '#ff9f1c',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', '"SF Mono"', 'SFMono-Regular', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

