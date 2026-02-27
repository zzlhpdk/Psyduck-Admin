/** @type {import('tailwindcss').Config} */
export default {
  // 核心：扩大扫描范围，确保覆盖所有文件
  content: [
    './index.html', // 根目录的 index.html
    './src/**/*.{vue,js,ts,jsx,tsx,scss}' // src 下所有相关文件
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary-color)',
        success: 'var(--success-color)',
        warning: 'var(--warning-color)',
        danger: 'var(--danger-color)',
        info: 'var(--info-color)'
      }
    }
  },
  plugins: []
};
