<template>
    <div class="space-y-4">
        <LoadingComponent v-if="loading" v-model="loading" size="xl" :fullHeight="true" variant="spinner" full-height text="Conectando..." />

        <template v-else>
            <div class="grid grid-cols-2 gap-3">
                <AppInput v-model="cliente.name" label="Nombre del cliente"   />
                <AppInput v-model="cliente.legalPerson" label="Representante Legal"   />
            </div>
            <AppInput v-model="cliente.email" label="Correo"/>
    
            <div class="flex justify-end">
                <Btn text="Guardar" icon="Save" type="button" @click="handleSubmit" />
            </div>
        </template>
    </div>
</template>

<script setup>
import { computed, onMounted, reactive } from 'vue';


import { useClientStore } from '../../../stores/clientStore';
import AppInput from '../../../components/inputs/AppInput.vue';
import Btn from '../../../components/ui/Btn.vue';
import LoadingComponent from '../../../components/ui/LoadingComponent.vue';


// Store
const clienteStore = useClientStore();

const props = defineProps({
    client:{
        type: Object,
        required: true,
    }
});

//emits
const emit = defineEmits(['submit'])

const cliente = computed(() => clienteStore.cliente);
const loading = computed(() => clienteStore.isLoading);

async function handleSubmit() {
    if (!cliente.value.name && !cliente.value.legalPersom && !cliente.value.email ) return

    const result  =  await clienteStore.handleUpdateClient(cliente.value);

    if (result.success) emit('submit')
    
}

onMounted(async () => {
    await clienteStore.featchCliente(props.client.id);
})
</script>

<style scoped>

</style>