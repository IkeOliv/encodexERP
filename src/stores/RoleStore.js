import { ref } from "vue";
import { push } from 'notivue'
import { defineStore } from "pinia";
import { rolesService } from "../services/rolesService";


export const useRoleStore = defineStore('roleStore', () => {

    const roles = ref([]);
    const rol = ref({});
    const isLoading = ref(false);
    const error = ref(null);

    async function featchRoles () {
        try {
            isLoading.value = true;

            const { data } = await rolesService.all();
            roles.value = data.data.items;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los roles'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleCreateRol (request) {
        try {
            isLoading.value = true;

            const { data } = await RolrolesService.create(request);
            rol.value = data;

            push.success(`rol ${request.name} creado exitosamente`)
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los roles'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function featchRol (id) {
        try {
            isLoading.value = true;

            const { data } = await RolrolesService.find(id);
            rol.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los roles'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleUpdateRol (request) {
        try {
            isLoading.value = true;

            const { data } = await RolrolesService.update(request);
            rol.value = data;

            push.success({title: 'rol actualizado', message: `Se actualizo de manera exitosa el rol ${request.name}`})
            await featchRoles()
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los roles';
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleDeleteRol (id) {
        try {
            isLoading.value = true;

            await RolrolesService.delete(id);
            
            push.success({title: 'rol eliminado', message: `Se elimino de manera exitosa el rol`})
            await featchRoles();
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes';
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    return {
        // State
        roles,
        rol,
        isLoading,

        // Action
        featchRoles,
        featchRol,
        handleCreateRol,
        handleUpdateRol,
        handleDeleteRol
    }

})
