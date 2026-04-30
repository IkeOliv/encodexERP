<template>
    <div class="space-y-2 animate-fade-up">
        <!-- Header -->
        <div class="px-2 flex justify-between items-center flex-wrap">
            <div class="">
                <h1 class="font-display text-3xl font-bold mb-1"
                    :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                    Roles y permisos
                </h1>
                <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                    Gestión de roles y permisos del sistema
                </p>
            </div>
            <div class="w-[25%]">
                <AppSelect v-model="view" :options="[
                    'Roles',
                    'Permisos',
                ]" />
            </div>
        </div>

        <RoleTab v-if="view == 'Roles'" />
        <PermisosTab v-if="view == 'Permisos'" />

    </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'
import AppSelect from '../../components/inputs/AppSelect.vue';
import { ref } from 'vue';
import RoleTab from '../../layouts/tables/RoleTab.vue';
import PermisosTab from '../../layouts/tables/PermisosTab.vue';

//Store
const themeStore = useThemeStore();

//variables
const view = ref('Roles')

</script>

<style lang="scss" scoped></style>