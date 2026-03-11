# Encodex Admin Panel

Panel administrativo para Encodex Consultora TI, construido con Vue 3 + Composition API.

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| **Vue 3** | Framework principal (Composition API) |
| **Pinia** | State management (auth, theme) |
| **Vue Router 4** | Navegación SPA con guards |
| **Axios** | Cliente HTTP con interceptors |
| **Tailwind CSS** | Estilos utilitarios |
| **Vite** | Build tool y dev server |

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build producción

```bash
npm run build
```

## Variables de entorno

Copia `.env.example` a `.env` y configura:

```env
VITE_API_URL=https://api.encodex.com.mx/v1
```

## Estructura del proyecto

```
src/
├── components/
│   └── ThemeToggle.vue       # Switch modo oscuro/claro
├── layouts/
│   └── DashboardLayout.vue   # Layout con sidebar + topbar
├── router/
│   └── index.js              # Rutas + navigation guards
├── services/
│   ├── api.js                # Instancia Axios configurada
│   └── authService.js        # Endpoints de autenticación
├── stores/
│   ├── authStore.js          # Estado de sesión (Pinia)
│   └── themeStore.js         # Estado del tema (Pinia)
├── views/
│   ├── LoginView.vue         # Pantalla de login
│   ├── HomeView.vue          # Dashboard principal
│   └── PlaceholderView.vue   # Vista placeholder
├── App.vue
├── main.js
└── style.css
```

## Conectar a la API real

En `authStore.js`, descomenta las llamadas a `authService` y elimina el mock:

```js
// Reemplazar el bloque mock con:
const response = await authService.login(credentials)
token.value = response.data.token
user.value = response.data.user
```

## Características

- ✅ Login con validación client-side
- ✅ Modo oscuro / claro con persistencia
- ✅ Sidebar colapsable (desktop) y drawer (móvil)
- ✅ Navigation guards (auth y guest)
- ✅ Axios con interceptors para token + errores globales
- ✅ Pinia stores tipados
- ✅ Restauración de sesión desde localStorage
- ✅ Responsive (mobile first)
- ✅ Animaciones y micro-interacciones
