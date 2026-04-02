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
        <DataTable title="Directorio de clientes" :data="clients" :loading="loading" :isFull="true" :columns="clientColums" :default-per-page="10"  >
            <!-- Slot: botones de acción en toolbar -->
            <template #actions>
                <Btn text="Nuevo cliente" icon="Plus" @click.stop="createCliente()" />
                <Btnoutline text="Exportar" icon="BookDown" />
            </template>

            <!-- Slot: columna "empresa" con avatar custom -->
            <template #cell-name="{ row }">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-primary-300/10 border border-primary-500 text-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs">
                        {{ row.name.charAt(0) }}
                    </div>
                    <div>
                        <p class="font-display font-semibold text-sm" :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">{{ row?.name }}
                        </p>
                        <!-- <p class="text-xs" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                            {{ row.rfc }}
                        </p> -->
                    </div>
                </div>
            </template>

            <!-- Slot: acciones por fila -->
            <template #rowActions="{ row }">
                <BtnTabla @click.stop="editRow(row)"   icon="FilePenLine" tooltip="Editar"  type="blue" />
                <BtnTabla @click.stop="viewRow(row)"   icon="Eye"         tooltip="Ver"  type="emerald" />
                <BtnTabla @click.stop="deleteRow(row)" icon="Eraser"      tooltip="Eliminar"  type="rose" />
            </template>
        </DataTable>

        <!-- Modal para Crear  -->
        <Modal v-model="showCreate" title="Crear cliente" subtitle="Aqui puedes darde alta un nuevo cliente" size="xl" :cancel-text="null" >
            <CreateClienteModal @submit="showCreate = false" />
        </Modal>

        <!-- Modal para Editar  -->
        <Modal v-model="showEdit" title="Editar cliente" subtitle="Aqui puede editar los datos generales" size="xl" :cancel-text="null" >
            <UpdateClienteModal :client="selectedClient" @submit="showEdit = false" />
        </Modal>

        <!-- Modal para eliminar  -->
        <Modal v-model="showDelete" title="Eliminar cliente" subtitle="Esta acción no se puede deshacer" variant="danger" confirm-text="Sí, eliminar" 
            @confirm="async () => {await clienteStore.handleDeleteClient(selectedClient.id), showDelete = false }" >
            ¿Estás seguro de que deseas eliminar a <strong>{{ selectedClient.name }}</strong>?
        </Modal>
    
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useThemeStore } from '@/stores/themeStore'
import Btn from '@/components/ui/Btn.vue'
import Btnoutline from '@/components/ui/btnoutline.vue'
import BtnTabla from '@/components/ui/BtnTabla.vue'
import Modal from '@/components/ui/Modal.vue'
import CreateClienteModal from '@/layouts/modals/CreateClienteModal.vue'
import { useClientStore } from '@/stores/clientStore'
import { clientColums } from '@/layouts/colums/clienteColums'
import DataTable from '@/components/ui/DataTable.vue'
import { useRouter } from 'vue-router'
import UpdateClienteModal from '../../layouts/modals/cliente/UpdateClienteModal.vue'

// Store
const themeStore = useThemeStore();
const clienteStore = useClientStore();
const Router  = useRouter();

//Modals
const showCreate = ref(false);
const showEdit = ref(false);
const showDelete = ref(false);

//State
const clients = computed(() => clienteStore.clients);
const loading = computed(() => clienteStore.isLoading);
const selectedClient = ref(null);


function createCliente() { showCreate.value = true }
function editRow(row) { selectedClient.value = row, showEdit.value = true }
function viewRow(row) { Router.push({name: 'DetalleCliente', params:{id: row.id}}) }
function deleteRow(row) { selectedClient.value = row,  showDelete.value = true }

onMounted( async () => {
    await clienteStore.featchClientes()
});
</script>

<style scoped></style>