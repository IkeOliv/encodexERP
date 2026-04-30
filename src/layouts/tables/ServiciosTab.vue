<template>
    <div class="animate-fade-up">
        <DataTable title="Lista de servicios" :is-full="true"  :data="mockServicios" :columns="servicioClienteColums"
            >
            <template #actions>
                <Btn text="Nuevo" icon="Plus"/>
            </template>
            <template #rowActions>
                <BtnTabla icon="Eye" tooltip="Ver Servicio" type="green" />
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import BtnTabla from '../../components/ui/BtnTabla.vue';
import DataTable from '../../components/ui/DataTable.vue';
import { servicioClienteColums } from '../colums/ServiciosColums';

const props = defineProps({
    idCliente:{
        type: Number,
        required: true,
    }
});

const mockServicios = [
    { nombre: 'Hosting Empresarial', tipo: 'Hosting', precio: 850, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Correo Corporativo', tipo: 'Email', precio: 320, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Mantenimiento Web', tipo: 'Soporte', precio: 1500, fechaInicio: '2023-01-15', activo: true },
    { nombre: 'Backup Automático', tipo: 'Seguridad', precio: 450, fechaInicio: '2022-06-10', activo: false },
    { nombre: 'SSL Wildcard', tipo: 'Seguridad', precio: 280, fechaInicio: '2023-05-20', activo: true },
]

</script>

<style scoped></style>