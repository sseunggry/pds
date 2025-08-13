import { defineConfig } from 'vite';
import { glob } from 'glob';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const scssRoot = 'src/assets/scss';
const scssEntryPoints = glob.sync(`${scssRoot}/**/*.scss`, {
  ignore: `${scssRoot}/**/_*.scss`,
});

const scssInput = scssEntryPoints.reduce((acc, file) => {
  // 파일명만 추출 (내부 디렉토리 무시, 플랫하게)
  const name = path.basename(file, '.scss');
  acc[`css/${name}`] = path.resolve(__dirname, file);
  return acc;
}, {});

const tsRoot = 'src/assets/ts';
const tsEntryPoints = glob.sync(`${tsRoot}/**/*.ts`);
const tsInput = tsEntryPoints.reduce((acc, file) => {
  // 파일명만 추출 (내부 디렉토리 무시, 플랫하게)
  const name = path.basename(file, '.ts');
  acc[`js/${name}`] = path.resolve(__dirname, file);
  return acc;
}, {});

// HTML 파일 처리
const htmlRoot = 'src/html';
const htmlEntryPoints = glob.sync(`${htmlRoot}/**/*.html`);
const htmlInput = htmlEntryPoints.reduce((acc, file) => {
  const name = file.replace('src/', '').replace('.html', '');
  acc[name] = path.resolve(__dirname, file);
  return acc;
}, {});

const input = {
  ...scssInput,
  ...tsInput,
  ...htmlInput,
};

export default defineConfig({
  base: '/',
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: input,
      output: {
        // CSS 파일명 규칙 (asset으로 취급됨)
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            // input 키의 'css/name'에서 'css/' 유지하고 name.css로 출력
            return '[name].[ext]';
          }
          return '[name].[ext]';
        },
        // JS와 HTML 파일명 규칙 (entry로 취급됨)
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name.startsWith('html/')) {
            // HTML은 디렉토리 구조 유지하며 .html 추가
            return `${chunkInfo.name}.html`;
          } else if (chunkInfo.name.startsWith('js/')) {
            // JS는 'js/' 유지하며 .js 추가
            return `${chunkInfo.name}.js`;
          }
          // 기타 entry의 fallback (대부분 JS로 가정)
          return '[name].js';
        },
      },
    },
    emptyOutDir: true,
  },
});
