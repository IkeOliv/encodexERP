<template>
    <div class="animate-fade-up">
        <DataTable title="Lista de contratos" :is-full="true" :data="mockContratos" :columns="contratosClienteColumns">
            <template #actions>
                <Btn text="Nuevo" icon="Plus"  />
            </template>

            <template #rowActions>
                <BtnTabla icon="Eye" tooltip="Ver Contrato" type="green" />
            </template>

        </DataTable>
    </div>
</template>

<script setup>
import Btn from '../../components/ui/Btn.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import DataTable from '../../components/ui/DataTable.vue';
import { contratosClienteColumns } from '../colums/contratosColums';

const props = defineProps({
    idCliente:{
        type: Number,
        required: true,
    }
});

const mockContratos = [
    { folio: 'CON-2022-001', descripcion: 'Desarrollo portal web corporativo', estatus: 'Completado', monto: 85000, vigencia: '2022-12-31' },
    { folio: 'CON-2023-005', descripcion: 'Mantenimiento anual plataforma', estatus: 'Activo', monto: 36000, vigencia: '2024-12-31' },
    { folio: 'CON-2024-002', descripcion: 'Migración infraestructura cloud', estatus: 'En proceso', monto: 120000, vigencia: '2024-09-30' },
    { folio: 'CON-2024-008', descripcion: 'Desarrollo app móvil iOS/Android', estatus: 'Pendiente', monto: 95000, vigencia: '2025-06-30' },
]

</script>

<style scoped></style>