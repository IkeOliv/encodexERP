<template>
    <div class="animate-fade-up">
        <DataTable title="Lista de dominios" :data="dominios" :loading="loadingDominio"
            :columns="dominiosClienteColumns" :is-full="true">
            <template #actions>
                <Btn text="Nuevo" icon="Plus" @click.stop="showCreateModal = true" />
            </template>

            <template #rowActions>
                <BtnTabla icon="Eye" tooltip="Ver Dominio" type="green" />
                <BtnTabla icon="FilePenLine" tooltip="Editar" type="blue"  />
                <BtnTabla icon="Trash2" tooltip="Eliminar" type="red"  />
            </template>
        </DataTable>

        <Modal v-model="showCreateModal" title="Crear dominio" subtitle="Añadir un nuevo dominio a la lista del cliente" size="md" :cancel-text="null">
            <CreateDominioModal :cliente-id="props.idCliente" @create="showCreateModal = false" />
        </Modal>

    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import DataTable from '../../components/ui/DataTable.vue';
import { useDomainStore } from '../../stores/domainStore';
import { dominiosClienteColumns } from '../colums/dominiosColums';
import Btn from '../../components/ui/Btn.vue';
import Modal from '../../components/ui/Modal.vue';
import CreateDominioModal from '../modals/dominios/CreateDominioModal.vue';

const props = defineProps({
    idCliente:{
        type: Number,
        required: true,
    }
});

const domainStore = useDomainStore();

//Dominios
const dominios = computed(() => domainStore.domains);
const loadingDominio = computed(() => domainStore.isLoading);

//Modal 
const showCreateModal = ref(false);


onMounted(async () => {
    await domainStore.feachAllDomains(props.idCliente)
});
</script>

<style scoped></style>