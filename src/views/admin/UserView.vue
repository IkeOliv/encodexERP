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
        <DataTable title="Directorio de usuarios" :data="users" :loading="isLoading" :isFull="true"
            :columns="userColums" :default-per-page="10">
            <template #actions>
                <Btn text="Nuevo cliente" icon="Plus" @click.stop="createRow()" />
                <BtnOutline text="Exportar" icon="BookDown" />
            </template>

            <template #cell-name="{ row }">
                <div class="flex items-center gap-3">
                    <Avatar :text="row.name"/>
                    <div>
                        <p>{{ row.name }}</p>
                        <p class="text-xs" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                            {{ row.lastName }} {{ row.secondLastName }}
                        </p>
                    </div>
                </div>
            </template>

            <template #cell-roles="{ row }">
                <div v-if="row.roles.length > 0" v-for="r in row.roles">
                    <p>{{ r }}</p>
                </div>
                <p v-else class="italic " >sin rol</p>
            </template>

            <!-- Slot: acciones  -->
            <template #rowActions="{ row }">
                <BtnTabla @click.stop="editRow(row)" icon="FilePenLine" tooltip="Editar" type="blue" />
                <BtnTabla @click.stop="deleteRow(row)" icon="Eraser" tooltip="Eliminar" type="rose" />
            </template>

        </DataTable>

        <!-- Modal para Crear  -->
        <Modal v-model="showCreate" title="Crear usurio" subtitle="Aqui puedes darde alta un nuevos usuarios" size="xl"
            :cancel-text="null">
            <CreateUserModal />
        </Modal>

        <!-- Modal para Editar  -->
        <Modal v-model="showEdit" title="Editar usuario" subtitle="Aqui puede editar los datos generales" size="xl"
            :cancel-text="null">
            <UpdateUserModal :user="selectedUser" @submit="showEdit = false" />
        </Modal>

        <!-- Modal para eliminar  -->
        <Modal v-model="showDelete" title="Eliminar usuario" subtitle="Esta acción no se puede deshacer"
            variant="danger" confirm-text="Sí, eliminar"
            @confirm="async () => { await userStore.handleDeleteUser(selectedUser.uuid), showDelete = false }">
            ¿Estás seguro de que deseas eliminar el usuario <strong>{{ selectedUser.name }}{{
                selectedUser.secondLastName }}{{
                    selectedUser.lastName }}</strong>?
        </Modal>

    </div>
</template>

<script setup>
//Vue
import { computed, onMounted, ref } from 'vue';
//Store
import { useThemeStore } from '@/stores/themeStore'
import { useUserStore } from '../../stores/userStore';
//colums

//Componentes
import DataTable from '../../components/ui/DataTable.vue';
import Btn from '../../components/ui/Btn.vue';
import BtnOutline from '../../components/ui/BtnOutline.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import Modal from '../../components/ui/Modal.vue';
//Modals 
import CreateUserModal from '../../layouts/modals/users/CreateUserModal.vue';
import UpdateUserModal from '../../layouts/modals/users/UpdateUserModal.vue';
import { userColums } from '../../layouts/colums/usuarioColums';
import Avatar from '../../components/ui/Avatar.vue';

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
const selectedUser = ref(null);
// Fuciones
function createRow() { showCreate.value = true }
function editRow(row) { selectedUser.value = row, showEdit.value = true }
function deleteRow(row) { selectedUser.value = row, showDelete.value = true }

//life hoocks
onMounted(async () => {
    userStore.featchUsers()
}) 
</script>

<style lang="scss" scoped></style>