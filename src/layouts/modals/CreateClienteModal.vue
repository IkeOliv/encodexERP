<template>
    <div class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
            <AppInput v-model="cliente.name" label="Nombre del cliente"   />
            <AppInput v-model="cliente.legalPerson" label="Representante Legal"   />
        </div>
        <AppInput v-model="cliente.email" label="Correo"/>

        <div class="flex justify-end">
            <Btn text="Guardar" icon="Save" type="button" @click="handleSubmit" />
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import AppInput from '../../components/inputs/AppInput.vue';
import Btn from '../../components/ui/Btn.vue';
import { useClientStore } from '../../stores/clientStore';

// Store
const clienteStore = useClientStore();

//emits
const emit = defineEmits(['submit'])

const cliente = reactive({
    name : null,
    legalPerson : null,
    email : null,
})

async function handleSubmit() {
    if (!cliente.name && !cliente.legalPersom && !cliente.email ) return

    const result  =  await clienteStore.handleCreateCliente(cliente);

    if (result.success) emit('submit')
    
}


</script>

<style scoped>

</style>