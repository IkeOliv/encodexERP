<template>
    <div class="space-y-4">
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
            <Btn text="Guardar" icon="Save" type="button" @click="handleSubmit" />
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useUserStore } from '../../../stores/userStore';
import AppInput from '../../../components/inputs/AppInput.vue';
import AppSelect from '../../../components/inputs/AppSelect.vue';
import Btn from '../../../components/ui/Btn.vue';

const userStore = useUserStore();

const emit = defineEmits(['submit'])

const user = reactive({
    name: null,
    lastName: null,
    secondLastName: null,
    email: null,
    password: null,
    userTypeId: 1,
    status: true
})

async function handleSubmit() {
    if (!user.name && !user.password && !user.email) return

    const result = await userStore.handleCreateUser(user);

    if (result.success) emit('submit')
}
</script>

<style lang="scss" scoped></style>