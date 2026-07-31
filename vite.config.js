import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: '/dingding-workbench/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  build: {
    // 禁用 sourcemap（防止源码泄露）
    sourcemap: false,
    // 代码压缩混淆配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,       // 删除所有 console
        drop_debugger: true,      // 删除 debugger
        pure_funcs: ['console.log', 'console.info', 'console.debug'],
        passes: 3,                // 多次压缩
        unsafe: true,             // 激进压缩
        unsafe_math: true,
        unsafe_proto: true,
      },
      mangle: {
        toplevel: true,           // 混淆顶层变量名
        safari10: true,           // Safari 10 兼容
        properties: {
          regex: /^_/             // 混淆 _ 开头的属性名
        }
      },
      format: {
        comments: false,          // 删除所有注释
        ecma: 2020,
        ascii_only: true,         // 纯 ASCII 输出（防中文泄露路径）
      },
      module: true,
      toplevel: true,             // 顶层作用域也混淆
    },
    // 文件命名使用随机 hash
    rollupOptions: {
      output: {
        // 入口 chunk 使用随机 hash
        entryFileNames: 'assets/[name]-[hash:12].js',
        chunkFileNames: 'assets/[name]-[hash:12].js',
        assetFileNames: 'assets/[name]-[hash:12].[ext]',
        // 禁止代码分割中的可读命名
        compact: true,
      }
    },
    // 增大 chunk 大小警告阈值
    chunkSizeWarningLimit: 1000,
  },
  // 环境变量前缀混淆
  envPrefix: 'V_',
})
