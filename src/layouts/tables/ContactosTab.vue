<template>
    <div class="animate-fade-up">
        <DataTable title="Lista de contactos" :data="contactos" :loading="loadingContacto"
            :columns="contactosClienteColumns" :is-full="true">
            <template #actions>
                <Btn text="Nuevo" icon="Plus" @click.stop="showCreateContacto = true" />
            </template>

            <template #cell-name="{ row }">
                <div class="flex items-center gap-3">
                    <div
                        class="w-8 h-8 bg-primary-300/10 border border-primary-500 text-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs">
                        {{ row.name.charAt(0) }}
                    </div>
                    <div>
                        <p class="font-display font-semibold text-sm"
                            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">{{ row?.name }}
                        </p>
                        <p class="text-xs" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                            {{ row.email }}
                        </p>
                    </div>
                </div>
            </template>

            <template #rowActions="{ row }">
                <BtnTabla icon="FilePenLine" tooltip="Editar" type="blue" @click.stop="editarContacto(row)" />
                <BtnTabla icon="Trash2" tooltip="Eliminar" type="red" @click.stop="deleteContacto(row)" />
            </template>

        </DataTable>

        <!-- MODAL PARA CREAR UN CONTACTO -->
        <Modal v-model="showCreateContacto" title="Crear contacto"
            subtitle="Añadir un nuevo contacto a la lista del cliente" size="md" :cancel-text="null">
            <CreateContactoModal :cliente-id="idCliente" @create="showCreateContacto = false" />
        </Modal>
        <!-- MODAL PARA ACTUALIZAR UN CONTACTO -->
        <Modal v-model="showEditContacto" title="Editar contacto" subtitle="Editar el contacto" size="md"
            :cancel-text="null">
            <UpdateContactoModal :contacto-id="selectedContacto.id" @update="showEditContacto = false" />
        </Modal>

        <!-- MODAL PARA ELIMINAR UN CONTACTO -->
        <Modal v-model="showDeleteContacto" title="Eliminar Contacto" subtitle="Esta acción no se puede deshacer"
            variant="danger" confirm-text="Sí, eliminar"
            @confirm="async () => { await contactoStore.handleDeleteContacto(selectedContacto.id, idCliente), showDeleteContacto = false }">
            ¿Estás seguro de que deseas eliminar a <strong>{{ selectedContacto.name }}</strong>?
        </Modal>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import Btn from '../../components/ui/Btn.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import DataTable from '../../components/ui/DataTable.vue';
import Modal from '../../components/ui/Modal.vue';
import { useContactStore } from '../../stores/contactStore';
import { contactosClienteColumns } from '../colums/contactoColums';
import CreateContactoModal from '../modals/contactos/CreateContactoModal.vue';
import UpdateContactoModal from '../modals/contactos/UpdateContactoModal.vue';
import { useThemeStore } from '../../stores/themeStore';


const props = defineProps({
    idCliente:{
        type: Number,
        required: true,
    }
});

const contactoStore = useContactStore();
const themeStore = useThemeStore();

const contactos = computed(() => contactoStore.contactos);
const loadingContacto = computed(() => contactoStore.isLoading);
const selectedContacto = ref(null);

const showCreateContacto = ref(false);
const showEditContacto = ref(false);
const showDeleteContacto = ref(false);

function editarContacto(row) { selectedContacto.value = row, showEditContacto.value = true };
function deleteContacto(row) { selectedContacto.value = row, showDeleteContacto.value = true };

onMounted(async () => {
    await contactoStore.featchContactos(props.idCliente);
});

</script>

<style scoped></style>