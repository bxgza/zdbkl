import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver({importStyle:"sass"})],
    }),
    ElementPlus({
      importStyle: 'sass',
      useSource: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自动导入定制化样式文件进行样式覆盖
        additionalData: `
          @use "@/styles/element/index.scss" as *;
          @use "@/styles/var.scss" as *;
        `,
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        // 手动拆包规则
        manualChunks: {
          // 1. 将 Vue 相关库单独打包
          vue: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
          // 2. 将 Element Plus 单独打包
          element: ['element-plus'],
          // 3. 将 Lodash 单独打包
          lodash: ['lodash-es'],
          // 4. 将 Axios 单独打包
          axios: ['axios'],
          // 5. 其他第三方库合并为一个包
          vendor: ['pinia-plugin-persistedstate'],
        },
      },
    },
  },
})
