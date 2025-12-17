/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // Dùng gói này cho Tailwind v4
    autoprefixer: {},           // Đây là cái vừa bị thiếu
  },
};

export default config;