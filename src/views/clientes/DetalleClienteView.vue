<template>
    <div class="space-y-2 animate-fade-up mb-2">
        <LoadingComponent v-if="loading" v-model="loading" size="xl" :fullHeight="true" variant="spinner" full-height text="Conectando..." />

        <template v-else>
            <!-- Header -->
            <div>
                <h1 class="font-display text-3xl font-bold mb-1"
                    :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                    {{ cliente.name }} <!-- <span class="badge badge-success">{{ format(cliente.creation, 'medium') }}</span> -->
                </h1>
                <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                    Domicilio: {{ cliente.domicilio ?? 'SIN DEFINIR' }}
                </p>
            </div>
    
            <div class="space-y-4">
                <DataTable title="Lista de servicios " :data="mockServicios" :columns="servicioClienteColums"
                    :default-per-page="5" height="670px">
                    <template #actions>
                        <button class="btn-primary text-sm py-1.5 px-3" @click="push.success('Guardado correctamente')">+
                            Nuevo</button>
                    </template>
                    <template #rowActions>
                        <BtnTabla icon="Eye" tooltip="Ver Servicio" type="green" />
                    </template>
                </DataTable>
    
                <DataTable title="Lista de contratos" :data="mockContratos" :columns="contratosClienteColumns"
                    :default-per-page="5" height="670px">
                    <template #actions>
                        <button class="btn-primary text-sm py-1.5 px-3" @click="push.success('Guardado correctamente')">+
                            Nuevo</button>
                    </template>
    
                    <template #rowActions>
                        <BtnTabla icon="Eye" tooltip="Ver Contrato" type="green" />
                    </template>
    
                </DataTable>
    
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
    
                    <DataTable title="Lista de dominios" :data="mockDominios" :columns="dominiosClienteColumns"
                        :default-per-page="5" height="670px">
                        <template #actions>
                            <button class="btn-primary text-sm py-1.5 px-3"
                                @click="push.success('Guardado correctamente')">+ Nuevo</button>
                        </template>
    
                        <template #rowActions>
                            <BtnTabla icon="Eye" tooltip="Ver Dominio" type="green" />
                        </template>
    
                    </DataTable>
    
                    <DataTable title="Lista de contactos" :data="mockContactos" :columns="contactosClienteColumns"
                        :default-per-page="5" height="670px">
                        <template #actions>
                            <button class="btn-primary text-sm py-1.5 px-3"
                                @click="push.success('Guardado correctamente')">+ Nuevo</button>
                        </template>
    
                        <template #rowActions>
                            <BtnTabla icon="Trash2" tooltip="Eliminar" type="red" />
                        </template>
    
                    </DataTable>
                </div>
    
                <DataTable title="Lista Facturacíon" :data="mockFacturacion" :columns="facturacionClienteColumns"
                    :default-per-page="5" height="670px">
    
                    <template #rowActions>
                        <BtnTabla icon="FileDown" tooltip="Descargar" type="rose" />
                    </template>
    
                </DataTable>
            </div>
        </template>

    </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useClientStore } from '@/stores/clientStore';
import { push } from 'notivue';
import DataTable from '../../components/ui/DataTable.vue';
import { servicioClienteColums } from '../../layouts/colums/ServiciosColums';
import { format } from '@formkit/tempo';
import { contratosClienteColumns } from '../../layouts/colums/contratosColums';
import { dominiosClienteColumns } from '../../layouts/colums/dominiosColums';
import { contactosClienteColumns } from '../../layouts/colums/contactoColums';
import { facturacionClienteColumns } from '../../layouts/colums/facturacionColums';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import LoadingComponent from '../../components/ui/LoadingComponent.vue';

const themeStore = useThemeStore();
const clienteStore = useClientStore();
const router = useRoute()

const idCliente = ref(router.params.id);

const cliente = computed(() => clienteStore.cliente);
const loading = computed(() => clienteStore.isLoading)

onMounted(async () => {
    await clienteStore.featchCliente(idCliente.value);
});

const mockServicios = [
    { nombre: 'Hosting Empresarial', tipo: 'Hosting', precio: 850, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Correo Corporativo', tipo: 'Email', precio: 320, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Mantenimiento Web', tipo: 'Soporte', precio: 1500, fechaInicio: '2023-01-15', activo: true },
    { nombre: 'Backup Automático', tipo: 'Seguridad', precio: 450, fechaInicio: '2022-06-10', activo: false },
    { nombre: 'SSL Wildcard', tipo: 'Seguridad', precio: 280, fechaInicio: '2023-05-20', activo: true },
]

const mockContratos = [
    { folio: 'CON-2022-001', descripcion: 'Desarrollo portal web corporativo', estatus: 'Completado', monto: 85000, vigencia: '2022-12-31' },
    { folio: 'CON-2023-005', descripcion: 'Mantenimiento anual plataforma', estatus: 'Activo', monto: 36000, vigencia: '2024-12-31' },
    { folio: 'CON-2024-002', descripcion: 'Migración infraestructura cloud', estatus: 'En proceso', monto: 120000, vigencia: '2024-09-30' },
    { folio: 'CON-2024-008', descripcion: 'Desarrollo app móvil iOS/Android', estatus: 'Pendiente', monto: 95000, vigencia: '2025-06-30' },
]

const mockDominios = [
    { dominio: 'empresa.com.mx', proveedor: 'GoDaddy', expiracion: '2025-03-15', estatus: 'Activo', autoRenovar: true },
    { dominio: 'empresa.mx', proveedor: 'NIC México', expiracion: '2025-01-10', estatus: 'Activo', autoRenovar: false },
    { dominio: 'portal-clientes.mx', proveedor: 'Namecheap', expiracion: '2024-11-30', estatus: 'Pendiente', autoRenovar: true },
    { dominio: 'old-sitio.com', proveedor: 'GoDaddy', expiracion: '2024-08-01', estatus: 'Expirado', autoRenovar: false },
]

const mockContactos = [
    { nombre: 'Carlos Mendoza', puesto: 'Director General', email: 'cmendoza@empresa.mx', telefono: '55 1234 5678', principal: true },
    { nombre: 'Ana Rodríguez', puesto: 'Gerente de TI', email: 'arodriguez@empresa.mx', telefono: '55 2345 6789', principal: false },
    { nombre: 'Luis Torres', puesto: 'Contabilidad', email: 'ltorres@empresa.mx', telefono: '55 3456 7890', principal: false },
    { nombre: 'Patricia Vega', puesto: 'Coordinadora', email: 'pvega@empresa.mx', telefono: '55 4567 8901', principal: false },
]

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