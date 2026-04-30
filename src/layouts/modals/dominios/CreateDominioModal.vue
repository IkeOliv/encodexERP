<template>
    <div class="space-y-3" >
        <AppInput v-model="dominio.name" label="Nombre" />
        <div class="grid grid-cols-2 gap-3" >
            <AppSelect v-model="dominio.isMain" label="¿Dominio principal?" :options="[{label: 'Si' , value: true}, {label: 'No' , value: false}]" />
            <AppSelect v-model="dominio.status" label="Estatus" :options="[{label: 'Activo' , value: true}, {label: 'Desactivado' , value: false}]" />
        </div>
        <div class="flex justify-end" >
            <Btn text="Guardar" icon="Save" type="button" @click.stop="handleSubmit" />
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useDomainStore } from '../../../stores/domainStore';
import AppInput from '../../../components/inputs/AppInput.vue';
import AppSelect from '../../../components/inputs/AppSelect.vue';
import Btn from '../../../components/ui/Btn.vue';
import { push } from 'notivue';

const domainStore = useDomainStore();

const props = defineProps({
    clienteId:{
        type: Number,
        required: true
    }
})

const emit = defineEmits(['create'])

const dominio = reactive({
    clientId: props.clienteId,
    name: null,
    isMain: false,
    status: false,
});

async function handleSubmit() {
    if (dominio.name  ) {
        const result = await domainStore.handleCreateDomain(dominio)
        if (result.success) emit('create')
    }else{
        push.warning('Faltan algunos campos por llenar')
    }
}

</script>

<style scoped>

</style>