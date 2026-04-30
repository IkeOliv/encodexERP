<template>
    <div class="animate-fade-up">
        <DataTable title="Lista de roles" :data="roles" :columns="rolesColumns"
            :is-full="true">

            <template #rowActions>
                <BtnTabla icon="FileDown" tooltip="Descargar" type="rose" />
            </template>

        </DataTable>
    </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoleStore } from '../../stores/RoleStore';
import DataTable from '../../components/ui/DataTable.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import { rolesColumns } from '../colums/rolesColums';

const roleStore = useRoleStore();

const roles = computed(() => roleStore.roles);
const loading = computed(() => roleStore.isLoading);

onMounted(async () => {
    await roleStore.featchRoles();
})

</script>

<style lang="scss" scoped>

</style>