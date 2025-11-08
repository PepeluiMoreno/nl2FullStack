// frontend-template/src/main.ts
import { createApp } from 'vue'
import { DefaultApolloClient } from '@vue/apollo-composable'
import App from './App.vue'
import router from './router'
import { apolloClient } from './apollo'
import './assets/tailwind.css'

const app = createApp(App)
app.use(router)
app.provide(DefaultApolloClient, apolloClient)
app.mount('#app')

