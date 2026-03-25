import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { requiresGuest: true, title: 'Iniciar Sesión' }
  },
  {
    path: '/',
    component: () => import('@/layouts/DashboardLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/HomeView.vue'),
        meta: { title: 'Dashboard', icon: 'Home' }
      },
      // Futuras rutas
      {
        path: 'proyectos',
        name: 'Projects',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Proyectos', icon: 'FolderGit2' }
      },
      {
        path: 'clientes',
        name: 'Clients',
        component: () => import('@/views/clientes/ClientesView.vue'),
        meta: { title: 'Clientes', icon: 'UsersRound' }
      },
      {
        path: 'clientes/:id',
        name: 'DetalleCliente',
        component: () => import('@/views/clientes/DetalleClienteView.vue'),
        meta: { title: 'Detalle cliente', icon: 'UserCog' }
      }, 
      {
        path: 'servicios',
        name: 'Services',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Servicios', icon: 'Cog' }
      },
      {
        path: 'reportes',
        name: 'Reports',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Reportes', icon: 'FileSpreadsheet' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Update page title
  document.title = to.meta.title ? `${to.meta.title} | Encodex Admin` : 'Encodex Admin'

  // Restore session if token exists but no user
  if (authStore.token && !authStore.user) {
    await authStore.fetchProfile()
  }

  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  if (to.meta.requiresGuest && isAuthenticated) {
    return next({ name: 'Home' })
  }

  next()
})

export default router
