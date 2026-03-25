// ══ DOMINIOS ══
export const dominiosClienteColumns = [
    { key: 'dominio', label: 'Dominio', sortable: true, bold: true },
    { key: 'proveedor', label: 'Proveedor', sortable: true },
    { key: 'expiracion', label: 'Expiración', sortable: true, type: 'date' },
    { key: 'estatus', label: 'Estatus', sortable: true, type: 'badge' },
    { key: 'autoRenovar', label: 'Auto-renovar', sortable: false, type: 'boolean', align: 'center' },
]