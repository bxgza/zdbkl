import { createApp, watch } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import '@/styles/common.scss'
import {lazyPlugin} from '@/directive'
import { componentPlugin } from './components'
import { createI18n } from 'vue-i18n'
import zh from './locales/zh.js'

import { useLocaleStore } from './stores/useLocale'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)


const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'zh',
  fallbackLocale: 'zh',
  messages: { zh }
})
app.use(createPinia())
app.use(pinia)
app.use(i18n)

// 监听 Pinia 语言变化，自动切换 i18n 语言
const localeStore = useLocaleStore()
i18n.global.locale.value = localeStore.locale
watch(() => localeStore.locale, (newLang) => {
  i18n.global.locale.value = newLang
})
app.use(router)
app.use(ElementPlus)
app.use(componentPlugin)
app.use(lazyPlugin)
app.mount('#app')