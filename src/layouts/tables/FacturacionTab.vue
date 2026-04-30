<template>
    <div class="animate-fade-up">
        <DataTable title="Lista Facturacíon" :data="mockFacturacion" :columns="facturacionClienteColumns"
            :is-full="true">

            <template #rowActions>
                <BtnTabla icon="FileDown" tooltip="Descargar" type="rose" />
            </template>

        </DataTable>
    </div>
</template>

<script setup>
import DataTable from '../../components/ui/DataTable.vue';
import { facturacionClienteColumns } from '../colums/facturacionColums';

const mockFacturacion = [
    { folio: 'FAC-2024-001', concepto: 'Hosting + Correo Marzo', estatus: 'Pagado', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-03-01' },
    { folio: 'FAC-2024-002', concepto: 'Mantenimiento web Q1', estatus: 'Pagado', subtotal: 4500, iva: 720, total: 5220, fecha: '2024-03-15' },
    { folio: 'FAC-2024-003', concepto: 'Hosting + Correo Abril', estatus: 'Pagado', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-04-01' },
    { folio: 'FAC-2024-004', concepto: 'Desarrollo módulo reportes', estatus: 'Pendiente', subtotal: 12000, iva: 1920, total: 13920, fecha: '2024-04-20' },
    { folio: 'FAC-2024-005', concepto: 'Hosting + Correo Mayo', estatus: 'Pendiente', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-05-01' },
    { folio: 'FAC-2024-006', concepto: 'SSL Wildcard anual', estatus: 'Cancelado', subtotal: 2800, iva: 448, total: 3248, fecha: '2024-05-20' },
]

</script>

<style scoped></style>