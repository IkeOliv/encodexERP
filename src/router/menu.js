export const menuAdmin = [
    { name: 'dashboard', to: '/admin/', label: 'Dashboard', icon: 'LayoutDashboard' },
    {name: 'clientes', to: '/admin/clientes', label: 'Clientes', icon: 'Users',     },
    {
        name: 'servicios', to: '/admin/servicios', label: 'Servicios', icon: 'Package',
        children: [
            { label: 'Catálogo', to: '/admin/servicios/catalogo' },
            { label: 'Planes y precios', to: '/admin/servicios/planes' },
            { label: 'Suscripciones', to: '/admin/servicios/suscripciones' },
        ]
    },
    { name: 'facturacion', to: '/admin/facturacion', label: 'Facturación', icon: 'Receipt' },
    { name: 'soporte', to: '/admin/soporte', label: 'Soporte', icon: 'LifeBuoy' },
    {
        name: 'reportes', to: '/admin/reportes', label: 'Reportes', icon: 'BarChart2',
        children: [
            { label: 'Ingresos', to: '/admin/reportes/ingresos' },
            //{ label: 'Churn', to: '/admin/reportes/churn' },
            { label: 'Uso por servicio', to: '/admin/reportes/uso' },
        ]
    },
    {
        name: 'configuracion', to: '/admin/configuracion', label: 'Configuración', icon: 'Settings2',
        children: [
            { label: 'Usuarios del sistema', to: '/admin/configuracion/usuarios' },
            { label: 'Roles y permisos', to: '/admin/configuracion/roles' },
            { label: 'Integraciones', to: '/admin/configuracion/integraciones' },
            { label: 'Notificaciones', to: '/admin/configuracion/notificaciones' },
            { label: 'General', to: '/admin/configuracion/general' },
        ]
    },
]


export const menuCliente = [
    { name: 'dashboard', to: '/client/', label: 'Dashboard', icon: 'LayoutDashboard' },
    { name: 'servicios', to: '/client/servicios', label: 'Mis Servicios', icon: 'Package' },
    { name: 'facturacion', to: '/client/facturacion', label: 'Facturación', icon: 'Receipt' },
    { name: 'soporte', to: '/client/soporte', label: 'Soporte', icon: 'LifeBuoy' },
    { name: 'buzon', to: '/client/buzon', label: 'Buzón', icon: 'MessageSquare' },
]