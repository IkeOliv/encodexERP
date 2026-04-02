<template>
    <div class="space-y-4">
        <LoadingComponent v-if="loading" v-model="loading" size="xl" :fullHeight="true" variant="spinner" full-height text="Conectando..." />
        <div v-else>
            <AppInput label="Nombre" v-model="contacto.name" clearable />
            <div class="grid grid-cols-2 gap-4" >
                <AppInput label="Correo" type="email" v-model="contacto.email" />
                <AppInput label="Telefono" v-model="contacto.telephone" :maxlength="10" />
                
                <AppSelect label="¿Es el principal?" v-model="contacto.isMain" :options="[{label: 'Si', value: true}, {label: 'No', value: false}]"/>
                <AppSelect label="¿Puede recibor notificaciones?" v-model="contacto.isNotification"   :options="[{label: 'Si', value: true}, {label: 'No', value: false}]"/>
            </div>
            <div class="flex justify-end mt-2">
                <Btn text="Guardar" icon="Save" type="button" @click="handleSubmit" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, reactive } from 'vue';
import AppInput from '../../../components/inputs/AppInput.vue';
import AppSelect from '../../../components/inputs/AppSelect.vue';
import { useContactStore } from '../../../stores/contactStore';
import Btn from '../../../components/ui/Btn.vue';
import LoadingComponent from '../../../components/ui/LoadingComponent.vue';

const contactoStore = useContactStore();

const loading = computed(() => contactoStore.isLoading);

const props = defineProps({
    contactoId: {
        require: true,
        type: Number,
    }
});

const emit = defineEmits(['update']);

const contacto = computed(() => contactoStore.contacto);

async function handleSubmit() {
    if (contacto.value.name && contacto.value.email && contacto.value.telephone) {
        
        const result = await contactoStore.handleUpdateContacto(contacto.value);

        if(result.success) emit('update')
    }
}

onMounted(async () => {
    await contactoStore.featchContacto(props.contactoId);
})

</script>

<style lang="scss" scoped></style>