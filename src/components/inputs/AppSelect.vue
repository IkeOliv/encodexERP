<template>
  <div class="field-wrapper">

    <label v-if="label" :for="inputId" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
      <span v-if="optional" class="field-optional">(opcional)</span>
    </label>

    <div class="select-wrapper" :class="[stateClass, { 'input-disabled': disabled }]" @click="!disabled && toggleDropdown()">

      <!-- Prefix icon -->
      <div v-if="prefixIcon" class="input-icon-left">
        <Icon :name="prefixIcon" size="16" />
      </div>

      <!-- Selected value display -->
      <div class="select-display">
        <span v-if="selectedLabel" class="select-value">{{ selectedLabel }}</span>
        <span v-else class="select-placeholder">{{ placeholder }}</span>
      </div>

      <!-- Clear button -->
      <button
        v-if="clearable && modelValue !== null && modelValue !== ''"
        type="button"
        class="input-action-btn"
        @click.stop="clear"
      >
        <Icon name="X" size="14" />
      </button>

      <!-- Loading -->
      <div v-if="loading" class="input-icon-right">
        <Icon name="Loader2" size="16" class="animate-spin text-primary-400" />
      </div>

      <!-- Chevron -->
      <div v-else class="input-icon-right">
        <Icon name="ChevronDown" size="16"
              class="transition-transform duration-200"
              :class="{ 'rotate-180': isOpen }" />
      </div>
    </div>

    <!-- Dropdown -->
    <Transition name="dropdown">
      <div v-if="isOpen" class="dropdown-panel" :style="dropdownStyle">

        <!-- Search inside dropdown -->
        <div v-if="searchable" class="dropdown-search">
          <Icon name="Search" size="14" class="dropdown-search-icon" />
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            type="text"
            class="dropdown-search-input"
            placeholder="Buscar..."
            @click.stop
          />
        </div>

        <!-- Options -->
        <div class="dropdown-list" :style="{ maxHeight: maxHeight + 'px' }">
          <div
            v-for="option in filteredOptions"
            :key="option.value"
            class="dropdown-item"
            :class="{
              'dropdown-item-selected': option.value === modelValue,
              'dropdown-item-disabled': option.disabled,
            }"
            @click.stop="!option.disabled && select(option)"
          >
            <Icon v-if="option.icon" :name="option.icon" size="15" class="flex-shrink-0" />
            <span class="flex-1 truncate">{{ option.label }}</span>
            <Icon v-if="option.value === modelValue" name="Check" size="14" class="flex-shrink-0 text-primary-400" />
          </div>

          <div v-if="filteredOptions.length === 0" class="dropdown-empty">
            <Icon name="SearchX" size="16" />
            Sin resultados
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="field-msg">
      <p v-if="error" class="field-error"><Icon name="AlertCircle" size="12" />{{ error }}</p>
      <p v-else-if="hint" class="field-hint">{{ hint }}</p>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, useId } from 'vue'
import Icon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue:  { default: null },
  label:       { type: String,  default: '' },
  placeholder: { type: String,  default: 'Seleccionar...' },
  hint:        { type: String,  default: '' },
  error:       { type: String,  default: '' },
  disabled:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
  optional:    { type: Boolean, default: false },
  clearable:   { type: Boolean, default: false },
  searchable:  { type: Boolean, default: false },
  loading:     { type: Boolean, default: false },
  prefixIcon:  { type: String,  default: '' },
  maxHeight:   { type: Number,  default: 200 },
  /**
   * Array de opciones:
   * [{ label, value, icon?, disabled? }]
   * O array de strings: ['Opción 1', 'Opción 2']
   */
  options: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'change', 'clear'])

const inputId      = useId ? useId() : `sel-${Math.random().toString(36).slice(2)}`
const isOpen       = ref(false)
const isFocused    = ref(false)
const searchQuery  = ref('')
const searchInputRef = ref(null)
const wrapperRef   = ref(null)
const dropdownStyle = ref({})

// Normalize options to { label, value, icon?, disabled? }
const normalizedOptions = computed(() =>
  props.options.map(o =>
    typeof o === 'string' || typeof o === 'number'
      ? { label: String(o), value: o }
      : o
  )
)

const filteredOptions = computed(() => {
  if (!props.searchable || !searchQuery.value) return normalizedOptions.value
  const q = searchQuery.value.toLowerCase()
  return normalizedOptions.value.filter(o => o.label.toLowerCase().includes(q))
})

const selectedLabel = computed(() => {
  if (props.modelValue === null || props.modelValue === '') return ''
  return normalizedOptions.value.find(o => o.value === props.modelValue)?.label ?? ''
})

const stateClass = computed(() => {
  if (props.disabled)  return 'input-state-disabled'
  if (props.error)     return 'input-state-error'
  if (isOpen.value)    return 'input-state-focus'
  return 'input-state-default'
})

async function toggleDropdown() {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    searchQuery.value = ''
    await nextTick()
    searchInputRef.value?.focus()
  }
}

function select(option) {
  emit('update:modelValue', option.value)
  emit('change', option)
  isOpen.value = false
}

function clear() {
  emit('update:modelValue', null)
  emit('clear')
}

// Close on outside click
function onOutside(e) {
  if (!e.target.closest('.field-wrapper')) isOpen.value = false
}

onMounted(() => document.addEventListener('click', onOutside))
onUnmounted(() => document.removeEventListener('click', onOutside))
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full relative; }
.field-label    { @apply text-sm font-display font-medium flex items-center gap-1 dark:text-gray-300 text-gray-700; }
.field-required { @apply text-red-400; }
.field-optional { @apply text-xs font-normal dark:text-gray-600 text-gray-400; }

.select-wrapper {
  @apply flex items-center rounded-xl border transition-all duration-200 cursor-pointer;
  @apply dark:bg-dark-700 bg-white;
  min-height: 42px;
}

.input-state-default  { @apply dark:border-primary-900/50 border-gray-200; }
.input-state-focus    { @apply dark:border-primary-500/60 border-primary-400; box-shadow: 0 0 0 3px rgba(51,102,204,0.12); }
.input-state-error    { @apply dark:border-red-500/50 border-red-400; box-shadow: 0 0 0 3px rgba(239,68,68,0.1); }
.input-state-disabled { @apply opacity-50 cursor-not-allowed; }

.input-icon-left  { @apply flex items-center pl-3 dark:text-gray-500 text-gray-400 flex-shrink-0; }
.input-icon-right { @apply flex items-center pr-3 dark:text-gray-500 text-gray-400 flex-shrink-0; }
.input-action-btn { @apply flex items-center justify-center px-2 h-full transition-colors dark:text-gray-500 dark:hover:text-gray-300 text-gray-400 hover:text-gray-600; }

.select-display {
  @apply flex-1 px-4 py-2.5 text-sm min-w-0;
}

.select-value       { @apply dark:text-white text-gray-800 truncate block; }
.select-placeholder { @apply dark:text-gray-600 text-gray-400 truncate block; }

/* Dropdown */
.dropdown-panel {
  @apply absolute top-full left-0 right-0 mt-1.5 z-50 rounded-xl border overflow-hidden;
  @apply dark:bg-dark-700 dark:border-primary-800/50 bg-white border-gray-200;
  box-shadow: 0 8px 30px rgba(0,0,0,0.25), 0 0 0 1px rgba(51,102,204,0.08);
}

.dropdown-search {
  @apply relative flex items-center border-b;
  @apply dark:border-primary-900/30 border-gray-100;
}

.dropdown-search-icon {
  @apply absolute left-3 dark:text-gray-600 text-gray-400;
}

.dropdown-search-input {
  @apply w-full pl-8 pr-3 py-2.5 text-sm bg-transparent outline-none;
  @apply dark:text-white dark:placeholder-gray-600 text-gray-800 placeholder-gray-400;
}

.dropdown-list { @apply overflow-y-auto; }

.dropdown-item {
  @apply flex items-center gap-2.5 px-3.5 py-2.5 text-sm cursor-pointer transition-colors;
  @apply dark:text-gray-300 dark:hover:bg-primary-900/20 text-gray-700 hover:bg-primary-50;
}

.dropdown-item-selected {
  @apply dark:bg-primary-900/30 dark:text-primary-300 bg-primary-50 text-primary-700 font-medium !important;
}

.dropdown-item-disabled {
  @apply opacity-40 cursor-not-allowed pointer-events-none;
}

.dropdown-empty {
  @apply flex flex-col items-center gap-1.5 py-6 text-xs;
  @apply dark:text-gray-600 text-gray-400;
}

/* Transitions */
.dropdown-enter-active, .dropdown-leave-active { transition: all 0.15s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-6px) scaleY(0.96); }

.field-error { @apply flex items-center gap-1 text-xs text-red-400; }
.field-hint  { @apply text-xs dark:text-gray-600 text-gray-400; }
.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
