import { defineStore } from "pinia";
import { ref } from "vue";
import { clientService } from "../services/clienteService";
import { push } from 'notivue'


export const useClientStore = defineStore('clientStore', () => {

    const clients = ref([]);
    const cliente = ref({});
    const isLoading = ref(false);
    const error = ref(null);

    async function featchClientes () {
        try {
            isLoading.value = true;

            const { data } = await clientService.all();
            clients.value = data.data.items;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleCreateCliente (request) {
        try {
            isLoading.value = true;

            const { data } = await clientService.create(request);
            cliente.value = data;

            push.success(`Cliente ${request.name} creado exitosamente`)
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function featchCliente (id) {
        try {
            isLoading.value = true;

            const { data } = await clientService.find(id);
            cliente.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleUpdateClient (request) {
        try {
            isLoading.value = true;

            const { data } = await clientService.update(request);
            cliente.value = data;

            push.success({title: 'Cliente actualizado', message: `Se actualizo de manera exitosa el cliente ${request.name}`})
            await featchClientes()
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes';
            push.error(error.value);
            return { success: false, error: error.value }
        }finally{
            isLoading.value = false
        }
    }

    async function handleDeleteClient (id) {
        try {
            isLoading.value = true;

            await clientService.delete(id);
            
            push.success({title: 'Cliente eliminado', message: `Se elimino de manera exitosa el cliente`})
            await featchClientes();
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
        clients,
        cliente,
        isLoading,

        // Action
        featchClientes,
        featchCliente,
        handleCreateCliente,
        handleUpdateClient,
        handleDeleteClient
    }

})
