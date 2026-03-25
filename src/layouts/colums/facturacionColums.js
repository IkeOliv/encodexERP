// ══ FACTURACIÓN ══
export const facturacionClienteColumns = [
    { key: 'folio', label: 'Folio', sortable: true, bold: true },
    { key: 'concepto', label: 'Concepto', sortable: true },
    { key: 'estatus', label: 'Estatus', sortable: true, type: 'badge' },
    { key: 'subtotal', label: 'Subtotal', sortable: true, type: 'currency', align: 'right' },
    { key: 'iva', label: 'IVA', sortable: true, type: 'currency', align: 'right' },
    { key: 'total', label: 'Total', sortable: true, type: 'currency', align: 'right' },
    { key: 'fecha', label: 'Fecha', sortable: true, type: 'date' },
]