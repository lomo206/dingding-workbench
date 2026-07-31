import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: '/dingding-workbench/',
  plugins: [
    vue(),
    // 构建后删除 console 语句（纯文本级删除，不影响 Vue 运行时）
    {
      name: 'strip-console',
      enforce: 'post',
      renderChunk(code) {
        // 删除 console.xxx() 调用语句
        return code.replace(/console\.(log|info|debug|warn|error|trace)\s*\([^)]*\)\s*;?/g, '')
      }
    }
  ],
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
    // 使用 esbuild 压缩：快速且不会破坏 Vue scoped CSS
    // ⚠️ 之前用 terser 的 mangle.properties 篡改了 Vue __scopeId，
    //    导致 DOM data-v-xxx 属性与 CSS 选择器不匹配，所有 scoped 样式失效。
    minify: 'esbuild',
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash:12].js',
        chunkFileNames: 'assets/[name]-[hash:12].js',
        assetFileNames: 'assets/[name]-[hash:12].[ext]',
        compact: true,
      }
    },
    chunkSizeWarningLimit: 1000,
  },
  esbuild: {
    drop: ['console', 'debugger'],
  },
  envPrefix: 'V_',
})
