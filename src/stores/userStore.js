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
            users.value = data.data.items;

            return { success: true }
        } catch (err) {
            error.value = err.response.data.message || 'Error al traer los usuarios'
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

    async function featchUser (uuid) {
        try {
            isLoading.value = true;

            const { data } = await userService.find(uuid);
            user.value = data.data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los Users'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleUpdateUser (request) {
        try {
            isLoading.value = true;

            const { data } = await userService.update(request);
            user.value = data;
            push.success({title: 'Usuario actualizado', message: `Se actualizo de manera exitosa el usuario ${request.name}`})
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

    async function handleDeleteUser (uuid) {
        try {
            isLoading.value = true;

            await userService.delete(uuid);
            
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
        handleUpdateUser,
        handleDeleteUser
    }

})
