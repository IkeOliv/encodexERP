<template>
    <div class="space-y-4">
        <LoadingComponent v-if="loading" v-model="loading" size="xl" :fullHeight="true" variant="spinner" full-height text="Conectando..." />

        <template v-else>
            <div class=" grid grid-cols-3 gap-3 ">
                <AppInput v-model="user.name" label="Nombre(s)" />
                <AppInput v-model="user.lastName" label="Apellido Paterno" />
                <AppInput v-model="user.secondLastName"  label="Apellido Materno"/>
            </div>
            <div class="grid grid-cols-2 gap-3" >
                <AppInput  v-model="user.email" label="Correo" />
                <AppInput  v-model="user.password" label="Contraseña" />
                <AppSelect v-model="user.userTypeId" label="Tipo de usuario"  :options="[{label: 'Cliente', value: 1}, {label: 'Administrador', value: 0}]" />
                <AppSelect v-model="user.status" label="Status"  :options="[{label: 'Activo', value: true}, {label: 'Desactivado', value: false}]" />
            </div>
            <div class="flex justify-end">
                <Btn text="Guardar" icon="Save" type="button" @click.stop="handleSubmit" />
            </div>
        </template>
    </div>
</template>

<script setup>
import { computed, onMounted,  } from 'vue';
import { useUserStore } from '../../../stores/userStore';
import AppInput from '../../../components/inputs/AppInput.vue';
import AppSelect from '../../../components/inputs/AppSelect.vue';
import Btn from '../../../components/ui/Btn.vue';
import LoadingComponent from '../../../components/ui/LoadingComponent.vue';

const userStore = useUserStore();

const props = defineProps({
    user: {
        type: Object,
        required: true,
    }
});

const emit = defineEmits(['submit'])

const user = computed(() => userStore.user);
const loading = computed(() => userStore.isLoading);

async function handleSubmit() {
    if (!user.value.name && !user.value.password && !user.value.email) return

    const result = await userStore.handleUpdateUser(user.value);

    if (result.success) emit('submit')
}

onMounted(async () => {
    await userStore.featchUser(props?.user?.uuid);
})
</script>

<style lang="scss" scoped></style>