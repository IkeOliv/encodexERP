<template>
    <div class="space-y-2 animate-fade-up">
        <LoadingComponent v-if="loadingCliente" :overlay="loadingCliente" v-model="loadingCliente" size="xl"  variant="spinner"
            full-height text="Conectando..." />

        <div class="space-y-2 animate-fade-up mb-2" v-else>
            <!-- Header -->
            <div class="px-2 flex justify-between items-center flex-wrap">
                <div class="">
                    <h1 class="font-display text-3xl font-bold mb-1"
                        :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                        {{ cliente.name }}
                    </h1>
                    <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">  
                        <span class="badge badge-success"> Activo desde el {{ format(cliente.creation, 'medium') }}</span>
                    </p>
                </div>
                <div class="w-[25%]">
                    <AppSelect v-model="view" :options="[
                        'Servicios',
                        'Contratos',
                        'Dominios',
                        'Contactos',
                        'Facturacion',
                        'Datos Fiscales'
                    ]" />
                </div>
            </div>

            <ServiciosTab v-if="view == 'Servicios'" :id-cliente="idCliente" />
            <ContratosTab v-if="view == 'Contratos'" :id-cliente="idCliente" />
            <DominiosTab v-if="view == 'Dominios'" :id-cliente="idCliente" />
            <ContactosTab v-if="view == 'Contactos'" :id-cliente="idCliente" />
            <FacturacionTab v-if="view == 'Facturacion'" :id-cliente="idCliente" />
            <FiscalesTab v-if="view == 'Datos Fiscales'" :id-cliente="idCliente" />

        </div>

    </div>
</template>

<script setup>
// Vue
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
// Store
import { useThemeStore } from '@/stores/themeStore'
import { useClientStore } from '@/stores/clientStore';
// Componentes 
import LoadingComponent from '../../components/ui/LoadingComponent.vue';
import AppSelect from '../../components/inputs/AppSelect.vue';
import ServiciosTab from '../../layouts/tables/ServiciosTab.vue';
import ContratosTab from '../../layouts/tables/ContratosTab.vue';
import DominiosTab from '../../layouts/tables/DominiosTab.vue';
import ContactosTab from '../../layouts/tables/ContactosTab.vue';

// UI (otros)
import { format } from '@formkit/tempo';
import FacturacionTab from '../../layouts/tables/FacturacionTab.vue';
import FiscalesTab from '../../layouts/tables/FiscalesTab.vue';

const router = useRoute();
const view = ref('Servicios');
// Store
const themeStore = useThemeStore();
const clienteStore = useClientStore();
const idCliente = ref(router.params.id);

//clientes
const cliente = computed(() => clienteStore.cliente);
const loadingCliente = computed(() => clienteStore.isLoading);

onMounted(async () => {
    await clienteStore.featchCliente(idCliente.value);
});


</script>

<style scoped></style>