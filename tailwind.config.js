/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  // 모든 유틸리티 클래스는 index.html 안(인라인 <script> 템플릿 문자열 포함)에 존재
  content: ['./index.html'],
  safelist: [
    // JS에서 문자열로 조립되는 클래스가 스캔에서 누락되지 않도록 보호
    'is-hidden',
    'hidden',
    'flex',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Pretendard',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
