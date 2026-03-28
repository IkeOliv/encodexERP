import { defineStore } from "pinia";
import { ref } from "vue";
import { push } from 'notivue'
import { userService } from "../services/userService";


export const useUserStore = defineStore('userStore', () => {

    const users = ref([]);
    const user = ref({});
    const isLoading = ref(false);
    const error = ref(null);

    async function featchUsers () {
        try {
            isLoading.value = true;

            const { data } = await userService.all();
            users.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los usuarios'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleCreateUser (request) {
        try {
            isLoading.value = true;

            const { data } = await userService.create(request);
            user.value = data;

            push.success(`Usuario ${request.name} creado exitosamente`)
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los Users'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function featchUser (id) {
        try {
            isLoading.value = true;

            const { data } = await userService.find(id);
            user.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los Users'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleupdateUser (id, request) {
        try {
            isLoading.value = true;

            const { data } = await userService.update(id, request);
            user.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los Users';
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleDeleteUser (id) {
        try {
            isLoading.value = true;

            await userService.delete(id);
            
            push.success({title: 'Cliente eliminado', message: `Se elimino de manera exitosa el cliente`})
            await featchUsers();
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los Users';
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    return {
        // State
        users,
        user,
        isLoading,

        // Action
        featchUsers,
        featchUser,
        handleCreateUser,
        handleupdateUser,
        handleDeleteUser
    }

})
