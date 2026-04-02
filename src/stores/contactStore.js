import { defineStore } from "pinia";
import { ref } from "vue";
import { push } from 'notivue'
import { contactService } from '../services/contactService'

export const useContactStore = defineStore('contactStore', () => {
    const contactos = ref([]);
    const contacto = ref({});
    const isLoading = ref(false);
    const error = ref(null);

    async function featchContactos(idCliente) {
        try {
            isLoading.value = true;

            const { data } = await contactService.all(idCliente);
            contactos.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        } finally {
            isLoading.value = false
        }
    }

    async function handleCreateContacto(request) {
        try {
            isLoading.value = true;

            const { data } = await contactService.create(request);
            contacto.value = data;

            push.success({title: 'Nuevo contacto', message: `Contacto ${request.name} creado exitosamente`})
            await featchContactos(request.clientId);
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        } finally {
            isLoading.value = false
        }
    }

    async function featchContacto(id) {
        try {
            isLoading.value = true;

            const { data } = await contactService.find(id);
            contacto.value = data;

            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes'
            push.error(error.value);
            return { success: false, error: error.value }
        } finally {
            isLoading.value = false
        }
    }

    async function handleUpdateContacto(request) {
        try {
            isLoading.value = true;

            const { data } = await contactService.update(request);
            contacto.value = data;

            push.success({ title: 'Contacto actualizado', message: `Se actualizo de manera exitosa el Contacto ${request.name}` })
            await featchContactos(request.clientId)
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes';
            push.error(error.value);
            return { success: false, error: error.value }
        } finally {
            isLoading.value = false
        }
    }

    async function handleDeleteContacto(id , idCliente) {
        try {
            isLoading.value = true;

            await contactService.delete(id);

            push.success({ title: 'Contacto eliminado', message: `Se elimino de manera exitosa el Contacto` })
            await featchContactos(idCliente);
            return { success: true }
        } catch (err) {
            error.value = err.message || 'Error al traer los clientes';
            push.error(error.value);
            return { success: false, error: error.value }
        } finally {
            isLoading.value = false
        }
    }

    return {
        // State
        contactos,
        contacto,
        isLoading,

        // Action
        featchContactos,
        featchContacto,
        handleCreateContacto,
        handleUpdateContacto,
        handleDeleteContacto
    }
})