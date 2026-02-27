import { defineConfig, loadEnv, type UserConfig, type ConfigEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import autoImport from 'unplugin-auto-import/vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  // 加载环境变量（区分开发/生产）
  const env = loadEnv(mode, process.cwd());
  return {
    // 基础路径：部署到生产环境时如果有子路径（如 /admin/），需配置这个值
    base: env.VITE_BASE_URL || '/',
    // 插件配置
    plugins: [
      vue(),
      autoImport({
        imports: ['vue', 'vue-router'], // 基础的Vue API自动导入
        dts: 'src/auto-imports.d.ts' // 生成类型声明文件，方便TS提示
      })
    ],
    // 路径别名配置（配合 tsconfig.app.json 中的 paths）
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src') // 把 @ 指向 src 目录
      },
      // 省略文件后缀（导入时无需写 .vue/.ts/.scss）
      extensions: ['.vue', '.ts', '.js', '.scss']
    },
    // 开发服务器配置
    server: {
      // 端口号
      port: Number(env.VITE_PORT) || 8080,
      // 自动打开浏览器
      open: false,
      // 代理配置
      proxy: {
        // 示例：匹配以 /api 开头的请求，转发到后端接口
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true
        }
      }
    },
    // 构建配置（生产环境）
    build: {
      // 输出目录
      outDir: 'dist',
      // 静态资源目录
      assetsDir: 'assets',
      // 关闭 sourcemap（生产环境）
      sourcemap: mode === 'development',
      // 简化压缩配置，使用默认的esbuild
      minify: 'esbuild'
    }
  };
});
