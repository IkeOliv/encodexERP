<template>
    <div class="encodex-table-wrapper">
        <!-- ══ TOOLBAR ══ -->
        <div class="table-toolbar">
            <div class="flex items-center gap-3 min-w-0">
                <div v-if="title" class="flex items-center gap-2 min-w-0">
                    <div class="toolbar-accent flex-shrink-0" />
                    <h3 class="toolbar-title truncate">{{ title }}</h3>
                </div>
                <span class="row-count-badge flex-shrink-0">
                    {{ filteredData.length }} {{ filteredData.length === 1 ? 'registro' : 'registros' }}
                </span>
            </div>

            <div class="toolbar-actions">
                <!-- Search — full width on mobile -->
                <div class="search-wrapper" :class="{ 'search-focused': searchFocused }">
                    <icon name="Search" class="search-icon" />
                    <input v-model="search" type="text" placeholder="Buscar..." class="search-input"
                        @focus="searchFocused = true" @blur="searchFocused = false" />
                    <icon v-if="search" name="CircleX" @click="search = ''" class="search-clear" />
                </div>

                <!-- Per page — hidden on mobile -->
                <div class="hidden sm:block per-page-wrapper">
                    <select v-model="perPage" class="per-page-select">
                        <option v-for="n in [5, 10, 25, 50]" :key="n" :value="n">{{ n }} filas</option>
                    </select>
                </div>

                <slot name="actions" />
            </div>
        </div>

        <!-- ══ DESKTOP TABLE (md+) ══ -->
        <div class="table-container hidden md:block" :class="{ 'table-full': isFull }">
            <table class="data-table">
                <thead class="sticky top-0 z-10">
                    <tr>
                        <th v-if="selectable" class="th-check">
                            <div class="checkbox"
                                :class="{ 'checkbox-checked': allSelected, 'checkbox-indeterminate': someSelected }"
                                @click="toggleSelectAll">
                                <icon v-if="allSelected" name="Check" class="w-3 h-3 text-white" />
                                <icon v-else-if="someSelected" name="Check" class="w-3 h-3 text-white" />
                            </div>
                        </th>

                        <th v-for="col in columns" :key="col.key" class="th-cell" :class="[
                            col.sortable !== false ? 'th-sortable' : '',
                            col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left',
                        ]" @click="col.sortable !== false && toggleSort(col.key)">
                            <div class="th-inner"
                                :class="col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start'">
                                <span>{{ col.label }}</span>
                                <span v-if="col.sortable !== false" class="sort-icons">
                                    <icon name="ArrowUpDown" class="w-3 h-3" />
                                </span>
                            </div>
                        </th>

                        <th v-if="$slots.rowActions" class="th-cell text-right">
                            <span class="th-inner justify-end">Acciones</span>
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <!-- Empty state -->
                    <tr v-if="loading">
                        <td :colspan="totalCols" class="empty-cell h-[60vh]">
                            <div class="empty-state">
                                <div class="empty-icon">
                                    <icon name="LoaderCircle" :size="40" class=" animate-spin" />
                                </div>
                                <p class="empty-title">Cargando informacíon...</p>
                                <p class="empty-sub">Espere un momento mistras cargamos la informacion</p>
                            </div>
                        </td>
                    </tr>

                    <tr v-else-if="paginatedData.length === 0">
                        <td :colspan="totalCols" class="empty-cell">
                            <div class="empty-state">
                                <div class="empty-icon">
                                    <icon name="Frown" class="w-9 h-8 " />
                                </div>
                                <p class="empty-title">Sin resultados</p>
                                <p class="empty-sub">{{ search ? `No se encontró "${search}"` : 'No hay datos disponibles' }}</p>
                                <button v-if="search" @click="search = ''" class="empty-clear-btn">Limpiar
                                    búsqueda</button>
                            </div>
                        </td>
                    </tr>

                    <!-- Rows -->
                    <tr v-for="(row, rowIndex) in paginatedData" :key="rowIndex" class="table-row" v-if="!loading"
                        :class="{ 'row-selected': selectedRows.includes(row), 'row-clickable': rowClickable }"
                        @click="rowClickable && $emit('rowClick', row)">
                        <td v-if="selectable" class="td-check">
                            <div class="checkbox" :class="{ 'checkbox-checked': selectedRows.includes(row) }"
                                @click.stop="toggleRow(row)">
                                <icon name="Check" v-if="selectedRows.includes(row)" class="w-3 h-3 text-white" />
                            </div>
                        </td>

                        <td v-for="col in columns" :key="col.key" class="td-cell"
                            :class="[col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left', col.bold ? 'td-bold' : '']">
                            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIndex">
                                <template v-if="col.type === 'badge'">
                                    <span class="badge" :class="getBadgeClass(row[col.key], col.badgeMap)">{{
                                        row[col.key] }}</span>
                                </template>
                                <template v-else-if="col.type === 'avatar'">
                                    <div class="flex items-center gap-3">
                                        <div class="avatar-circle">{{ String(row[col.key] ||
                                            '?').charAt(0).toUpperCase() }}</div>
                                        <span class="td-text">{{ row[col.key] }}</span>
                                    </div>
                                </template>
                                <template v-else-if="col.type === 'boolean'">
                                    <div class="flex" :class="col.align === 'center' ? 'justify-center' : ''">
                                        <span class="bool-dot" :class="row[col.key] ? 'bool-true' : 'bool-false'" />
                                    </div>
                                </template>
                                <template v-else-if="col.type === 'currency'">
                                    <span class="td-currency">{{ formatCurrency(row[col.key]) }}</span>
                                </template>
                                <template v-else-if="col.type === 'date'">
                                    <span class="td-text">{{ format(row[col.key], 'medium') ?? formatDate(row[col.key]) }}</span>
                                </template>
                                <template v-else>
                                    <span class="td-text" :title="String(row[col.key] ?? '')">{{ row[col.key] ?? '—'
                                    }}</span>
                                </template>
                            </slot>
                        </td>

                        <td v-if="$slots.rowActions" class="td-cell text-right">
                            <div class="flex items-center justify-end gap-1">
                                <slot name="rowActions" :row="row" :index="rowIndex" />
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- ══ MOBILE CARDS (< md) ══ -->
        <div class="block md:hidden">
            <!-- Empty state -->
            <div v-if="paginatedData.length === 0" class="empty-cell">
                <div class="empty-state">
                    <div class="empty-icon">
                        <icon name="Frown" class="w-9 h-8" />
                    </div>
                    <p class="empty-title">Sin resultados</p>
                    <p class="empty-sub">{{ search ? `No se encontró "${search}"` : 'No hay datos disponibles' }}</p>
                    <button v-if="search" @click="search = ''" class="empty-clear-btn">Limpiar búsqueda</button>
                </div>
            </div>

            <!-- Cards -->
            <div v-for="(row, rowIndex) in paginatedData" :key="rowIndex" class="mobile-card"
                :class="{ 'mobile-card-selected': selectedRows.includes(row), 'row-clickable': rowClickable }"
                @click="rowClickable && $emit('rowClick', row)">
                <!-- Card header: checkbox + primary column + row actions -->
                <div class="mobile-card-header">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                        <div v-if="selectable" class="checkbox flex-shrink-0"
                            :class="{ 'checkbox-checked': selectedRows.includes(row) }" @click.stop="toggleRow(row)">
                            <icon name="Check" v-if="selectedRows.includes(row)" class="w-3 h-3 text-white" />
                        </div>
                        <div class="min-w-0 flex-1">
                            <slot :name="`cell-${columns[0].key}`" :row="row" :value="row[columns[0].key]"
                                :index="rowIndex">
                                <span class="mobile-card-title">{{ row[columns[0].key] ?? '—' }}</span>
                            </slot>
                        </div>
                    </div>
                    <div v-if="$slots.rowActions" class="flex items-center gap-1 flex-shrink-0" @click.stop>
                        <slot name="rowActions" :row="row" :index="rowIndex" />
                    </div>
                </div>

                <!-- Card body: remaining cols as 2-col label/value grid -->
                <div class="mobile-card-body">
                    <div v-for="col in columns.slice(1)" :key="col.key" class="mobile-field">
                        <span class="mobile-field-label">{{ col.label }}</span>
                        <div class="mobile-field-value">
                            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIndex">
                                <template v-if="col.type === 'badge'">
                                    <span class="badge" :class="getBadgeClass(row[col.key], col.badgeMap)">{{
                                        row[col.key] }}</span>
                                </template>
                                <template v-else-if="col.type === 'boolean'">
                                    <span class="bool-dot mt-1" :class="row[col.key] ? 'bool-true' : 'bool-false'" />
                                </template>
                                <template v-else-if="col.type === 'currency'">
                                    <span class="td-currency">{{ formatCurrency(row[col.key]) }}</span>
                                </template>
                                <template v-else-if="col.type === 'date'">
                                    <span class="td-text">{{ formatDate(row[col.key]) }}</span>
                                </template>
                                <template v-else>
                                    <span class="td-text">{{ row[col.key] ?? '—' }}</span>
                                </template>
                            </slot>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ══ FOOTER ══ -->
        <div class="table-footer">
            <div class="footer-left">
                <span v-if="selectable && selectedRows.length > 0" class="selection-info">
                    <span class="selection-count">{{ selectedRows.length }}</span> seleccionados
                    <button @click="selectedRows = []" class="selection-clear">Limpiar</button>
                </span>
                <span v-else class="footer-info">
                    Mostrando <strong>{{ rangeStart }}–{{ rangeEnd }}</strong> de <strong>{{ filteredData.length
                        }}</strong>
                </span>
            </div>

            <div class="pagination">
                <!-- First — desktop only -->
                <button class="page-btn hidden sm:flex" :disabled="currentPage === 1" @click="currentPage = 1">
                    <icon name="ChevronsLeft" class="w-3.5 h-3.5" />
                </button>

                <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
                    <icon name="ChevronLeft" class="w-3.5 h-3.5" />
                </button>

                <!-- Mobile: simple X / Y -->
                <span class="sm:hidden text-xs font-display font-semibold px-3 dark:text-gray-400 text-gray-500">
                    {{ currentPage }} / {{ totalPages }}
                </span>

                <!-- Desktop: numbered pages -->
                <template v-for="page in visiblePages" :key="page">
                    <span v-if="page === '...'" class="page-ellipsis hidden sm:flex">…</span>
                    <button v-else class="page-num hidden sm:flex" :class="{ 'page-active': page === currentPage }"
                        @click="currentPage = page">{{ page }}</button>
                </template>

                <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
                    <icon name="ChevronRight" class="w-3.5 h-3.5" />
                </button>

                <!-- Last — desktop only -->
                <button class="page-btn hidden sm:flex" :disabled="currentPage === totalPages"
                    @click="currentPage = totalPages">
                    <icon name="ChevronsRight" class="w-3.5 h-3.5" />
                </button>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Icon from '../Icon.vue'
import { date, format } from '@formkit/tempo'

const props = defineProps({
    title: { type: String, default: '' },
    data: { type: Array, required: true, default: () => [] },
    loading: { type: Boolean, required: true, default: false },
    columns: { type: Array, required: true, default: () => [] },
    isFull:  { type: Boolean, default: false },
    selectable: { type: Boolean, default: false },
    rowClickable: { type: Boolean, default: false },
    defaultPerPage: { type: Number, default: 10 },
})

const emit = defineEmits(['rowClick', 'selectionChange'])

const search = ref('')
const sortKey = ref('')
const sortDir = ref('asc')
const currentPage = ref(1)
const perPage = ref(props.defaultPerPage)
const selectedRows = ref([])
const searchFocused = ref(false)

const filteredData = computed(() => {
    if (!search.value.trim()) return props.data
    const q = search.value.toLowerCase()
    return props.data.filter(row =>
        Object.values(row).some(v => String(v ?? '').toLowerCase().includes(q))
    )
})

const sortedData = computed(() => {
    if (!sortKey.value) return filteredData.value
    return [...filteredData.value].sort((a, b) => {
        const av = a[sortKey.value] ?? ''
        const bv = b[sortKey.value] ?? ''
        const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'es', { sensitivity: 'base' })
        return sortDir.value === 'asc' ? cmp : -cmp
    })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredData.value.length / perPage.value)))
const rangeStart = computed(() => filteredData.value.length === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1)
const rangeEnd = computed(() => Math.min(currentPage.value * perPage.value, filteredData.value.length))
const totalCols = computed(() => props.columns.length + (props.selectable ? 1 : 0) + 1)
const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * perPage.value
    return sortedData.value.slice(start, start + perPage.value)
})

const visiblePages = computed(() => {
    const total = totalPages.value, cur = currentPage.value
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    if (cur <= 4) return [1, 2, 3, 4, 5, '...', total]
    if (cur >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total]
    return [1, '...', cur - 1, cur, cur + 1, '...', total]
})

const allSelected = computed(() => paginatedData.value.length > 0 && paginatedData.value.every(r => selectedRows.value.includes(r)))
const someSelected = computed(() => paginatedData.value.some(r => selectedRows.value.includes(r)) && !allSelected.value)

watch([search, perPage], () => { currentPage.value = 1 })
watch(selectedRows, v => emit('selectionChange', v), { deep: true })

function toggleSort(key) {
    if (sortKey.value === key) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
    else { sortKey.value = key; sortDir.value = 'asc' }
}

function toggleSelectAll() {
    if (allSelected.value) selectedRows.value = selectedRows.value.filter(r => !paginatedData.value.includes(r))
    else paginatedData.value.forEach(r => { if (!selectedRows.value.includes(r)) selectedRows.value.push(r) })
}

function toggleRow(row) {
    const idx = selectedRows.value.indexOf(row)
    if (idx === -1) selectedRows.value.push(row)
    else selectedRows.value.splice(idx, 1)
}

function getBadgeClass(value, badgeMap) {
    if (badgeMap?.[value]) return badgeMap[value]
    const v = String(value).toLowerCase()
    if (['activo', 'active', 'completado', 'pagado', 'aprobado'].includes(v)) return 'badge-success'
    if (['inactivo', 'inactive', 'cancelado', 'rechazado'].includes(v)) return 'badge-danger'
    if (['pendiente', 'pending', 'en proceso', 'revisión'].includes(v)) return 'badge-warning'
    if (['nuevo', 'new', 'borrador', 'draft'].includes(v)) return 'badge-info'
    return 'badge-default'
}

function formatCurrency(value) {
    if (value == null) return '—'
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(value)
}

function formatDate(value) {
    if (!value) return '—'
    return new Date(value).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}

defineExpose({ selectedRows, search, currentPage })
</script>

<style scoped></style>