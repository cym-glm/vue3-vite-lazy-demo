
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import lazy from './directives/lazy'

createApp(App).use(router).directive('lazy', lazy).mount('#app')
