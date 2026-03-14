<template>
    <div class="space-y-2 animate-fade-up">

        <!-- Header -->
        <div>
            <h1 class="font-display text-3xl font-bold mb-1"
                :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                Clientes
            </h1>
            <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                Gestión de clientes y contratos activos
            </p>
        </div>

        <!-- DataTable -->
        <DataTable title="Directorio de clientes" :data="clientes" :columns="columns" :default-per-page="10">
            <!-- Slot: botones de acción en toolbar -->
            <template #actions>
                <Btn text="Nuevo cliente" icon="Plus" />
                <Btnoutline text="Exportar" icon="BookDown" />
            </template>

            <!-- Slot: columna "empresa" con avatar custom -->
            <template #cell-empresa="{ row }">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs"
                        :style="{ background: row._color + '22', color: row._color, border: `1px solid ${row._color}44` }">
                        {{ row.empresa.charAt(0) }}
                    </div>
                    <div>
                        <p class="font-display font-semibold text-sm"
                            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                            {{ row.empresa }}
                        </p>
                        <p class="text-xs" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                            {{ row.rfc }}
                        </p>
                    </div>
                </div>
            </template>

            <!-- Slot: acciones por fila -->
            <template #rowActions="{ row }">
                <BtnTabla @click.stop="editRow(row)"   icon="FilePenLine" tooltip="Editar"  type="blue" />
                <BtnTabla @click.stop="viewRow(row)"   icon="Eye"         tooltip="Ver"  type="emerald" />
                <BtnTabla @click.stop="viewRow(row)"   icon="FileKey"     tooltip="Editar datos fiscales"  type="olive" />
                <BtnTabla @click.stop="deleteRow(row)" icon="Eraser"      tooltip="Eliminar"  type="rose" />
            </template>
        </DataTable>

        <!-- Selection info toast -->
        <Transition name="toast">
            <div v-if="selectedCount > 0"
                class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-5 py-3 rounded-2xl shadow-2xl border"
                :class="themeStore.isDark
                    ? 'bg-dark-700 border-primary-700/40 text-white'
                    : 'bg-white border-primary-200 text-primary-900'">
                <span class="font-display font-semibold text-sm">
                    {{ selectedCount }} cliente{{ selectedCount > 1 ? 's' : '' }} seleccionado{{ selectedCount > 1 ? 's'
                    : '' }}
                </span>
                <div class="flex items-center gap-2">
                    <button
                        class="text-xs px-3 py-1.5 rounded-lg bg-primary-500 text-white font-display font-medium hover:bg-primary-400 transition-colors">
                        Exportar selección
                    </button>
                    <button
                        class="text-xs px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 font-display font-medium hover:bg-red-500/30 transition-colors">
                        Eliminar
                    </button>
                </div>
            </div>
        </Transition>

        <!-- Modal para Crear  -->
        <Modal v-model="showEdit" title="Editar cliente" subtitle="Aqui puede editar los datos generales" size="xl" confirm-text="Sí, guardar" >
            
        </Modal>

        <!-- Modal para Editar  -->
        <Modal v-model="showEdit" title="Editar cliente" subtitle="Aqui puede editar los datos generales" size="xl" confirm-text="Sí, guardar" >
            
        </Modal>

        <!-- Modal para ver a detalle  -->
        <Modal v-model="showDetails" title="Ver cliente" subtitle="Aqui encontraras toda la informacion del cliente"  size="xl" >
            
        </Modal>

        <!-- Modal para editar fiscales  -->
        <Modal v-model="showFiscal" title="Editar datos fiscales cliente" subtitle="Aqui podras cambiar la informacion fsical de un cliente" size="xl" >
            
        </Modal>

        <!-- Modal para eliminar  -->
        <Modal v-model="showDelete" title="Eliminar cliente" subtitle="Esta acción no se puede deshacer" variant="danger" confirm-text="Sí, eliminar" >
            ¿Estás seguro de que deseas eliminar a <strong>Cliente</strong>?
        </Modal>
    
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useThemeStore } from '@/stores/themeStore'
import DataTable from '../components/ui/DataTable.vue'
import Btn from '../components/ui/Btn.vue'
import Btnoutline from '../components/ui/btnoutline.vue'
import BtnTabla from '../components/ui/BtnTabla.vue'
import Modal from '../components/ui/Modal.vue'

const themeStore = useThemeStore()
const selectedCount = ref(0)

const showEdit = ref(false);
const showDetails = ref(false);
const showFiscal = ref(false);
const showDelete = ref(false);

const columns = [
    { key: 'empresa', label: 'Empresa', sortable: true },
    { key: 'contacto', label: 'Contacto', sortable: true },
    { key: 'email', label: 'Email', sortable: false },
    { key: 'servicio', label: 'Servicio', sortable: true, type: 'badge' },
    { key: 'monto', label: 'Contrato', sortable: true, type: 'currency', align: 'right' },
    { key: 'activo', label: 'Activo', sortable: true, type: 'boolean', align: 'center' },
    { key: 'desde', label: 'Cliente desde', sortable: true, type: 'date' },
]

const clientes = ref([
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#8b5cf6' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#ec4899' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: false, desde: '2026-01-02', _color: '#06b6d4' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#3366CC' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#10b981' },
    { empresa: 'cliente', rfc: 'RFC000000000', contacto: 'Nombre Apellido', email: 'email@email.com', servicio: 'servicio', monto: 9999, activo: true, desde: '2026-01-02', _color: '#f59e0b' },
])


function editRow(row) { showEdit.value = true }
function viewRow(row) { showDetails.value = true }
function deleteRow(row) { showDelete.value = true }
</script>

<style scoped></style>