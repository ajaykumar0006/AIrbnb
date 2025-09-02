/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: [
    './views/**/*.ejs',
    './views/**/*.html',
    './public/**/*.js',
    './routes/**/*.js',
    './controllers/**/*.js'
  ],
  safelist: [
    // Static classes
    'bg-blue-600',
    'hover:bg-blue-700',
    'focus:ring-blue-500',
    // Regex patterns for dynamic classes
    {
      pattern: /bg-(red|green|blue)-(100|200|300|400|500|600|700|800|900)/,
      variants: ['hover', 'focus']
    },
    {
      pattern: /text-(red|green|blue|gray)-(100|200|300|400|500|600|700|800|900)/
    }
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
