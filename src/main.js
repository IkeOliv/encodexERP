import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import { createNotivue } from 'notivue'
import 'notivue/notification.css'
import 'notivue/animations.css'
import 'notivue/notification-progress.css'
import './style.css'

const notivue = createNotivue({
    position: 'bottom-right',
    teleportTo: 'body',
    limit: Infinity,
    enqueue: true,
    notifications: {
        global: { duration: 4000 },
        success: { duration: 3000 },
        error: { duration: 6000 }, // errores duran más
        warning: { duration: 5000 },
    }
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(notivue)

app.mount('#app')