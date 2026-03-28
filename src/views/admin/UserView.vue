<template>
    <div class="space-y-2 animate-fade-up">
        <!-- Header -->
        <div>
            <h1 class="font-display text-3xl font-bold mb-1"
                :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                Usuarios
            </h1>
            <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                Gestión de usuarios admin y clientes
            </p>
        </div>
        <!-- DataTable -->
        <DataTable title="Directorio de usuarios" :data="users" :loading="isLoading" :isFull="true" :columns="userColums" :default-per-page="10">
            <template #actions>
                <Btn text="Nuevo cliente" icon="Plus" @click.stop="createRow()" />
                <BtnOutline text="Exportar" icon="BookDown" />
            </template>

            <!-- Slot: acciones por fila -->
            <template #rowActions="{ row }">
                <BtnTabla @click.stop="editRow(row)"   icon="FilePenLine" tooltip="Editar"  type="blue" />
                <BtnTabla @click.stop="deleteRow(row)" icon="Eraser"      tooltip="Eliminar"  type="rose" />
            </template>

        </DataTable>

        <!-- Modal para Crear  -->
        <Modal v-model="showCreate" title="Crear usurio" subtitle="Aqui puedes darde alta un nuevos usuarios" size="xl" :cancel-text="null" >
            <CreateUserModal/>
        </Modal>

        <!-- Modal para Editar  -->
        <Modal v-model="showEdit" title="Editar cliente" subtitle="Aqui puede editar los datos generales" size="xl" confirm-text="Sí, guardar" >
            
        </Modal>

        <!-- Modal para eliminar  -->
        <Modal v-model="showDelete" title="Eliminar cliente" subtitle="Esta acción no se puede deshacer" variant="danger" confirm-text="Sí, eliminar" 
            @confirm="">
            ¿Estás seguro de que deseas eliminar a <strong>Cliente</strong>?
        </Modal>

    </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'
import { useUserStore } from '../../stores/userStore';
import { computed, onMounted, ref } from 'vue';
import DataTable from '../../components/ui/DataTable.vue';
import { userColums } from '../../layouts/colums/usuarioColums';
import Btn from '../../components/ui/Btn.vue';
import BtnOutline from '../../components/ui/BtnOutline.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import Modal from '../../components/ui/Modal.vue';
import CreateUserModal from '../../layouts/modals/users/CreateUserModal.vue';

// Store
const themeStore = useThemeStore();
const userStore = useUserStore();

//Modals
const showCreate = ref(false);
const showEdit = ref(false);
const showDelete = ref(false);

//State
const users = computed(() => userStore.users);
const isLoading = computed(() => userStore.isLoading);
const selectedClient = ref(null);

function createRow()    { showCreate.value = true }
function editRow(row)   { showEdit.value = true }
function deleteRow(row) { selectedClient.value = row,  showDelete.value = true }

onMounted(async () => {
    userStore.featchUsers()
}) 
</script>

<style lang="scss" scoped></style>