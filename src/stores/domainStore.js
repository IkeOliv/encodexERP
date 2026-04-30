import { defineStore } from "pinia";
import { push } from "notivue";
import { ref } from "vue";
import { domainService } from "../services/domainService";


export const useDomainStore = defineStore('domainStore', () => {

    const domains = ref([]);
    const domain = ref(null);

    const isLoading = ref(true);

    async function feachAllDomains(idClient) {
        try {
            isLoading.value = true;

            const { data } = await domainService.all(idClient);
            domains.value = data;
            
            return { success: true }
        } catch (error) {
            push.error(error.value);
        }finally{
            isLoading.value = false;
        }
    }

    async function handleCreateDomain(request) {
        try {
            const { data } = await domainService.create(request);
            await feachAllDomains(request.clientId);

            domain.value = data;

            push.success({title: 'Nuevo dominio registrado', message: `Se creo el dominio ${request.name} exitosamente`})

            return { success: true }
        } catch (error) {
            push.error(error.value);
        }
    }


    return {
        feachAllDomains,
        handleCreateDomain,

        domains,
        domain,
        isLoading
    }
})