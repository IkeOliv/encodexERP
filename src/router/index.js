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
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/HomeView.vue'),
        meta: { title: 'Dashboard', icon: 'Home' }
      },
      {
        path: 'clientes',
        name: 'Clients',
        component: () => import('@/views/clientes/ClientesView.vue'),
        meta: { title: 'Clientes', icon: 'UsersRound',  }
      },
      {
        path: 'clientes/:id',
        name: 'DetalleCliente',
        component: () => import('@/views/clientes/DetalleClienteView.vue'),
        meta: { title: 'Detalle cliente', icon: 'UserCog', father: { name: "Clientes" , to: "Clients" , icon: 'UsersRound',} }
      },
      {
        path: 'servicios',
        component: () => import('@/views/PlaceholderView.vue'),
        children: [
          {
            path: 'catalogo',
            name: 'Catálogo',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Catálogo', icon: 'Package' }
          },
          {
            path: 'planes',
            name: 'planes',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'planes', icon: 'Package' }
          },
          {
            path: 'suscripciones',
            name: 'suscripciones',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'suscripciones', icon: 'Package' }
          },
        ]
      },
      {
        path: 'facturacion',
        name: 'Facturación',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Facturación', icon: 'Receipt' }
      },
      {
        path: 'Soporte',
        name: 'soporte',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Soporte', icon: 'LifeBuoy' }
      },
      {
        path: 'reportes',
        component: () => import('@/views/PlaceholderView.vue'),
        children: [
          {
            path: 'ingresos',
            name: 'Ingresos',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Ingresos', icon: 'Package' }
          },
          {
            path: 'churn',
            name: 'Churn',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Churn', icon: 'Package' }
          },
          {
            path: 'uso',
            name: 'Uso por servicio',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Uso por servicio', icon: 'Package' }
          },
        ]
      },
      {
        path: 'configuracion',
        component: () => import('@/layouts/ConfiguracionLayout.vue'),
        children: [
          {
            path: 'usuarios',
            name: 'Usuarios del sistema',
            component: () => import('@/views/admin/UserView.vue'),
            meta: { title: 'Usuarios', icon: 'Package' }
          },
          {
            path: 'roles',
            name: 'Roles y permisos',
            component: () => import('@/views/admin/RolePermisionView.vue'),
            meta: { title: 'Roles y permisos', icon: 'Package' }
          },
          {
            path: 'integraciones',
            name: 'Integraciones',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Integraciones', icon: 'Package' }
          },
          {
            path: 'notificaciones',
            name: 'Notificaciones',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'Notificaciones', icon: 'Package' }
          },
          {
            path: 'general',
            name: 'General',
            component: () => import('@/views/PlaceholderView.vue'),
            meta: { title: 'General', icon: 'Package' }
          },
        ]
      },

    ]
  },
  {
    path: '/client',
    component: () => import('@/layouts/ClienteLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'ClienHome',
        component: () => import('@/views/client/HomeView.vue'),
        meta: { title: 'Dashboard', icon: 'Home' }
      },
      {
        path: 'servicios',
        name: 'Mis Servicios',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Mis Servicios', icon: 'Package' }
      },
      {
        path: 'facturacion',
        name: 'Facturación',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Facturación', icon: 'Receipt' }
      },
      {
        path: 'soporte',
        name: 'Soporte',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Soporte', icon: 'LifeBuoy' }
      },
      {
        path: 'buzon',
        name: 'Buzón',
        component: () => import('@/views/PlaceholderView.vue'),
        meta: { title: 'Buzón', icon: 'MessageSquare' }
      },
    ]
  },

  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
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
