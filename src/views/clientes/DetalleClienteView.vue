<template>
    <div class="space-y-2 animate-fade-up">
        <LoadingComponent v-if="loadingCliente" v-model="loadingCliente" size="xl" :fullHeight="true" variant="spinner"
            full-height text="Conectando..." />

        <div class="space-y-2 animate-fade-up mb-2" v-else>
            <!-- Header -->
            <div>
                <h1 class="font-display text-3xl font-bold mb-1"
                    :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                    {{ cliente.name }}
                    <!-- <span class="badge badge-success">{{ format(cliente.creation, 'medium') }}</span> -->
                </h1>
                <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                    Domicilio: {{ cliente.domicilio ?? 'SIN DEFINIR' }}
                </p>
            </div>

            <div class="space-y-4">
                <!--todos ----------------- SERVICOS  ---------------------- -->
                <DataTable title="Lista de servicios " :data="mockServicios" :columns="servicioClienteColums"
                    :default-per-page="5">
                    <template #actions>
                        <button class="btn-primary text-sm py-1.5 px-3"
                            @click="push.success('Guardado correctamente')">+
                            Nuevo</button>
                    </template>
                    <template #rowActions>
                        <BtnTabla icon="Eye" tooltip="Ver Servicio" type="green" />
                    </template>
                </DataTable>

                <!--todos ----------------- CONTRATOS  ---------------------- -->
                <DataTable title="Lista de contratos" :data="mockContratos" :columns="contratosClienteColumns"
                    :default-per-page="5">
                    <template #actions>
                        <button class="btn-primary text-sm py-1.5 px-3"
                            @click="push.success('Guardado correctamente')">+
                            Nuevo</button>
                    </template>

                    <template #rowActions>
                        <BtnTabla icon="Eye" tooltip="Ver Contrato" type="green" />
                    </template>

                </DataTable>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <!--todos ----------------- DOMINIOS  ---------------------- -->
                    <DataTable title="Lista de dominios" :data="mockDominios" :columns="dominiosClienteColumns"
                        :default-per-page="5">
                        <template #actions>
                            <button class="btn-primary text-sm py-1.5 px-3"
                                @click="push.success('Guardado correctamente')">+ Nuevo</button>
                        </template>

                        <template #rowActions>
                            <BtnTabla icon="Eye" tooltip="Ver Dominio" type="green" />
                        </template>

                    </DataTable>

                    <!--todos ----------------- CONTACTOS  ---------------------- -->
                    <DataTable title="Lista de contactos" :data="contactos" :loading="loadingContacto"
                        :columns="contactosClienteColumns" :default-per-page="5">
                        <template #actions>
                            <Btn text="Nuevo" icon="Plus" @click.stop="showCreateContacto = true" />
                        </template>

                        <template #cell-name="{ row }">
                            <div class="flex items-center gap-3">
                                <div
                                    class="w-8 h-8 bg-primary-300/10 border border-primary-500 text-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs">
                                    {{ row.name.charAt(0) }}
                                </div>
                                <div>
                                    <p class="font-display font-semibold text-sm"
                                        :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">{{ row?.name }}
                                    </p>
                                    <p class="text-xs" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                                        {{ row.email }}
                                    </p>
                                </div>
                            </div>
                        </template>

                        <template #rowActions="{ row }">
                            <BtnTabla icon="FilePenLine" tooltip="Editar"  type="blue" @click.stop="editarContacto(row)" />
                            <BtnTabla icon="Trash2" tooltip="Eliminar" type="red" @click.stop="deleteContacto(row)" />
                        </template>

                    </DataTable>
                </div>

                <DataTable title="Lista Facturacíon" :data="mockFacturacion" :columns="facturacionClienteColumns"
                    :default-per-page="5">

                    <template #rowActions>
                        <BtnTabla icon="FileDown" tooltip="Descargar" type="rose" />
                    </template>

                </DataTable>
            </div>

            <!-- MODAL PARA CREAR UN CONTACTO -->
            <Modal v-model="showCreateContacto" title="Crear contacto"
                subtitle="Añadir un nuevo contacto a la lista del cliente" size="md" :cancel-text="null">
                <CreateContactoModal :cliente-id="idCliente" @create="showCreateContacto = false" />
            </Modal>
            <!-- MODAL PARA ACTUALIZAR UN CONTACTO -->
            <Modal v-model="showEditContacto" title="Editar contacto"
                subtitle="Editar el contacto" size="md" :cancel-text="null">
                <UpdateContactoModal :contacto-id="selectedContacto.id" @update="showEditContacto = false"  />
            </Modal>

            <!-- MODAL PARA ELIMINAR UN CONTACTO -->
            <Modal v-model="showDeleteContacto" title="Eliminar Contacto" subtitle="Esta acción no se puede deshacer"
                variant="danger" confirm-text="Sí, eliminar"
                @confirm="async () => { await contactoStore.handleDeleteContacto(selectedContacto.id, idCliente), showDeleteContacto = false }">
                ¿Estás seguro de que deseas eliminar a <strong>{{ selectedContacto.name }}</strong>?
            </Modal>

        </div>

    </div>
</template>

<script setup>
// Vue
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
// Store
import { useThemeStore } from '@/stores/themeStore'
import { useContactStore } from '../../stores/contactStore';
import { useClientStore } from '@/stores/clientStore';
// Colums
import { servicioClienteColums } from '../../layouts/colums/ServiciosColums';
import { contratosClienteColumns } from '../../layouts/colums/contratosColums';
import { dominiosClienteColumns } from '../../layouts/colums/dominiosColums';
import { contactosClienteColumns } from '../../layouts/colums/contactoColums';
import { facturacionClienteColumns } from '../../layouts/colums/facturacionColums';
// Componentes 
import Btn from '../../components/ui/Btn.vue';
import Modal from '../../components/ui/Modal.vue';
import BtnTabla from '../../components/ui/BtnTabla.vue';
import DataTable from '../../components/ui/DataTable.vue';
import LoadingComponent from '../../components/ui/LoadingComponent.vue';
import CreateContactoModal from '../../layouts/modals/contactos/CreateContactoModal.vue';
import UpdateContactoModal from '../../layouts/modals/contactos/UpdateContactoModal.vue';
// UI (otros)
import { push } from 'notivue';
import { format } from '@formkit/tempo';


const router = useRoute()
// Store
const themeStore = useThemeStore();
const clienteStore = useClientStore();
const contactoStore = useContactStore();

const idCliente = ref(router.params.id);
//clientes
const cliente = computed(() => clienteStore.cliente);
const loadingCliente = computed(() => clienteStore.isLoading);
//contactos
const contactos = computed(() => contactoStore.contactos);
const loadingContacto = computed(() => clienteStore.isLoading);
const selectedContacto = ref(null);

//Modals
const showCreateContacto = ref(false);
const showEditContacto = ref(false);
const showDeleteContacto = ref(false);


//Funciones -> Contatos
function editarContacto(row) { selectedContacto.value = row, showEditContacto.value = true };
function deleteContacto(row) { selectedContacto.value = row, showDeleteContacto.value = true };

onMounted(async () => {
    await clienteStore.featchCliente(idCliente.value);
    await contactoStore.featchContactos(idCliente.value);
});

const mockServicios = [
    { nombre: 'Hosting Empresarial', tipo: 'Hosting', precio: 850, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Correo Corporativo', tipo: 'Email', precio: 320, fechaInicio: '2022-03-01', activo: true },
    { nombre: 'Mantenimiento Web', tipo: 'Soporte', precio: 1500, fechaInicio: '2023-01-15', activo: true },
    { nombre: 'Backup Automático', tipo: 'Seguridad', precio: 450, fechaInicio: '2022-06-10', activo: false },
    { nombre: 'SSL Wildcard', tipo: 'Seguridad', precio: 280, fechaInicio: '2023-05-20', activo: true },
]

const mockContratos = [
    { folio: 'CON-2022-001', descripcion: 'Desarrollo portal web corporativo', estatus: 'Completado', monto: 85000, vigencia: '2022-12-31' },
    { folio: 'CON-2023-005', descripcion: 'Mantenimiento anual plataforma', estatus: 'Activo', monto: 36000, vigencia: '2024-12-31' },
    { folio: 'CON-2024-002', descripcion: 'Migración infraestructura cloud', estatus: 'En proceso', monto: 120000, vigencia: '2024-09-30' },
    { folio: 'CON-2024-008', descripcion: 'Desarrollo app móvil iOS/Android', estatus: 'Pendiente', monto: 95000, vigencia: '2025-06-30' },
]

const mockDominios = [
    { dominio: 'empresa.com.mx', proveedor: 'GoDaddy', expiracion: '2025-03-15', estatus: 'Activo', autoRenovar: true },
    { dominio: 'empresa.mx', proveedor: 'NIC México', expiracion: '2025-01-10', estatus: 'Activo', autoRenovar: false },
    { dominio: 'portal-clientes.mx', proveedor: 'Namecheap', expiracion: '2024-11-30', estatus: 'Pendiente', autoRenovar: true },
    { dominio: 'old-sitio.com', proveedor: 'GoDaddy', expiracion: '2024-08-01', estatus: 'Expirado', autoRenovar: false },
]

const mockFacturacion = [
    { folio: 'FAC-2024-001', concepto: 'Hosting + Correo Marzo', estatus: 'Pagado', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-03-01' },
    { folio: 'FAC-2024-002', concepto: 'Mantenimiento web Q1', estatus: 'Pagado', subtotal: 4500, iva: 720, total: 5220, fecha: '2024-03-15' },
    { folio: 'FAC-2024-003', concepto: 'Hosting + Correo Abril', estatus: 'Pagado', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-04-01' },
    { folio: 'FAC-2024-004', concepto: 'Desarrollo módulo reportes', estatus: 'Pendiente', subtotal: 12000, iva: 1920, total: 13920, fecha: '2024-04-20' },
    { folio: 'FAC-2024-005', concepto: 'Hosting + Correo Mayo', estatus: 'Pendiente', subtotal: 1000, iva: 160, total: 1160, fecha: '2024-05-01' },
    { folio: 'FAC-2024-006', concepto: 'SSL Wildcard anual', estatus: 'Cancelado', subtotal: 2800, iva: 448, total: 3248, fecha: '2024-05-20' },
]

</script>

<style scoped></style>