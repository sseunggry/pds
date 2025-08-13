module.exports = {
  // 현재 설정 파일을 기준으로 더 상위 폴더의 설정 파일은 찾지 않음
  root: true,

  // 코드가 실행될 환경 설정
  env: {
    browser: true,
    node: true,
    es2021: true,
  },

  // ESLint가 코드를 분석할 파서(번역기) 설정
  parser: '@typescript-eslint/parser',

  // 파서에 대한 세부 옵션
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },

  // 사용할 ESLint 플러그인
  plugins: ['@typescript-eslint'],

  // 확장할(가져와서 사용할) 기본 규칙 세트
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'plugin:prettier/recommended', 'plugin:storybook/recommended', 'plugin:storybook/recommended'],

  // 여기서 개인적인 규칙을 추가하거나 덮어쓸 수 있습니다.
  rules: {
    // 예: 'no-console' 규칙을 개발 중에는 경고로, 프로덕션에서는 오류로 처리
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
    // 예: 사용하지 않는 변수가 있어도 경고만 표시 (기본은 오류)
    '@typescript-eslint/no-unused-vars': 'warn',
  },
};
