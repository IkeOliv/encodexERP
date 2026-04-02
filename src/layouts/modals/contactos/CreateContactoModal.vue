<template>
    <div class="space-y-4">
        <AppInput label="Nombre" v-model="contacto.name" clearable />
        <div class="grid grid-cols-2 gap-4" >
            <AppInput label="Correo" type="email" v-model="contacto.email" />
            <AppInput label="Telefono" v-model="contacto.telephone" :maxlength="10" />
            
            <AppSelect label="¿Es el principal?" v-model="contacto.isMain" :options="[{label: 'Si', value: true}, {label: 'No', value: false}]"/>
            <AppSelect label="¿Puede recibor notificaciones?" v-model="contacto.isNotification"   :options="[{label: 'Si', value: true}, {label: 'No', value: false}]"/>
        </div>
        <div class="flex justify-end">
            <Btn text="Guardar" icon="Save" type="button" @click="handleSubmit" />
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import AppInput from '../../../components/inputs/AppInput.vue';
import AppSelect from '../../../components/inputs/AppSelect.vue';
import { useContactStore } from '../../../stores/contactStore';
import Btn from '../../../components/ui/Btn.vue';

const contactoStore = useContactStore();

const props = defineProps({
    clienteId: {
        require: true,
        type: Number,
    }
});

const emit = defineEmits(['create']);

const contacto = reactive({
    clientId: props.clienteId,
    name: null,
    email: null,
    telephone: null,
    isMain: false,
    isNotification: false
});

async function handleSubmit() {
    if (contacto.name && contacto.email && contacto.telephone) {
        
        const result = await contactoStore.handleCreateContacto(contacto);

        if(result.success) emit('create')
    }
}

</script>

<style lang="scss" scoped></style>