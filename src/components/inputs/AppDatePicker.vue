<template>
  <div class="field-wrapper">

    <label v-if="label" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
      <span v-if="optional" class="field-optional">(opcional)</span>
    </label>

    <div
      class="input-wrapper"
      :class="[stateClass, { 'input-disabled': disabled }]"
      @click="!disabled && togglePicker()"
    >
      <div class="input-icon-left">
        <Icon name="Calendar" size="16" />
      </div>

      <div class="flex-1 px-2 py-2.5 text-sm min-w-0">
        <span v-if="displayValue" class="dark:text-white text-gray-800">{{ displayValue }}</span>
        <span v-else class="dark:text-gray-600 text-gray-400">{{ placeholder }}</span>
      </div>

      <button v-if="modelValue && clearable && !disabled" type="button" class="input-action-btn" @click.stop="clear">
        <Icon name="X" size="14" />
      </button>
      <div class="input-icon-right">
        <Icon name="ChevronDown" size="16" class="transition-transform duration-200" :class="{ 'rotate-180': isOpen }" />
      </div>
    </div>

    <!-- Calendar dropdown -->
    <Transition name="dropdown">
      <div v-if="isOpen" class="calendar-panel">

        <!-- Header: month nav -->
        <div class="cal-header">
          <button type="button" class="cal-nav-btn" @click.stop="prevMonth">
            <Icon name="ChevronLeft" size="16" />
          </button>
          <span class="cal-title">{{ monthLabel }} {{ viewYear }}</span>
          <button type="button" class="cal-nav-btn" @click.stop="nextMonth">
            <Icon name="ChevronRight" size="16" />
          </button>
        </div>

        <!-- Day names -->
        <div class="cal-grid">
          <div v-for="d in dayNames" :key="d" class="cal-dayname">{{ d }}</div>

          <!-- Blank cells -->
          <div v-for="n in firstDayOfMonth" :key="'b'+n" />

          <!-- Days -->
          <button
            v-for="day in daysInMonth"
            :key="day"
            type="button"
            class="cal-day"
            :class="{
              'cal-day-today':    isToday(day),
              'cal-day-selected': isSelected(day),
              'cal-day-disabled': isDisabled(day),
            }"
            @click.stop="selectDay(day)"
          >
            {{ day }}
          </button>
        </div>

        <!-- Actions -->
        <div class="cal-footer">
          <button type="button" class="cal-today-btn" @click.stop="goToday">Hoy</button>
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
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  modelValue:  { type: String,  default: '' }, // 'YYYY-MM-DD'
  label:       { type: String,  default: '' },
  placeholder: { type: String,  default: 'Seleccionar fecha' },
  hint:        { type: String,  default: '' },
  error:       { type: String,  default: '' },
  disabled:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
  optional:    { type: Boolean, default: false },
  clearable:   { type: Boolean, default: true },
  minDate:     { type: String,  default: '' },
  maxDate:     { type: String,  default: '' },
  format:      { type: String,  default: 'DD/MM/YYYY' }, // display format
})

const emit = defineEmits(['update:modelValue'])

const isOpen    = ref(false)
const isFocused = ref(false)
const today     = new Date()
const viewYear  = ref(today.getFullYear())
const viewMonth = ref(today.getMonth()) // 0-based

const dayNames   = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']
const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

const monthLabel = computed(() => monthNames[viewMonth.value])

const daysInMonth = computed(() =>
  new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
)

const firstDayOfMonth = computed(() => {
  const d = new Date(viewYear.value, viewMonth.value, 1).getDay()
  return d === 0 ? 6 : d - 1  // Monday-based
})

const displayValue = computed(() => {
  if (!props.modelValue) return ''
  const [y, m, d] = props.modelValue.split('-')
  return props.format
    .replace('YYYY', y).replace('MM', m).replace('DD', d)
    .replace('D', parseInt(d)).replace('M', parseInt(m))
})

const stateClass = computed(() => {
  if (props.disabled)   return 'input-state-disabled'
  if (props.error)      return 'input-state-error'
  if (isOpen.value)     return 'input-state-focus'
  return 'input-state-default'
})

function togglePicker() {
  isOpen.value = !isOpen.value
  if (isOpen.value && props.modelValue) {
    const [y, m] = props.modelValue.split('-')
    viewYear.value  = parseInt(y)
    viewMonth.value = parseInt(m) - 1
  }
}

function selectDay(day) {
  const m = String(viewMonth.value + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  emit('update:modelValue', `${viewYear.value}-${m}-${d}`)
  isOpen.value = false
}

function isToday(day) {
  return day === today.getDate() &&
    viewMonth.value === today.getMonth() &&
    viewYear.value === today.getFullYear()
}

function isSelected(day) {
  if (!props.modelValue) return false
  const [y, m, d] = props.modelValue.split('-').map(Number)
  return day === d && viewMonth.value === m - 1 && viewYear.value === y
}

function isDisabled(day) {
  const date = `${viewYear.value}-${String(viewMonth.value+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
  if (props.minDate && date < props.minDate) return true
  if (props.maxDate && date > props.maxDate) return true
  return false
}

function prevMonth() {
  if (viewMonth.value === 0) { viewMonth.value = 11; viewYear.value-- }
  else viewMonth.value--
}

function nextMonth() {
  if (viewMonth.value === 11) { viewMonth.value = 0; viewYear.value++ }
  else viewMonth.value++
}

function goToday() {
  viewYear.value  = today.getFullYear()
  viewMonth.value = today.getMonth()
  const m = String(today.getMonth() + 1).padStart(2, '0')
  const d = String(today.getDate()).padStart(2, '0')
  emit('update:modelValue', `${today.getFullYear()}-${m}-${d}`)
  isOpen.value = false
}

function clear() {
  emit('update:modelValue', '')
}

function onOutside(e) {
  if (!e.target.closest('.field-wrapper')) isOpen.value = false
}

onMounted(()  => document.addEventListener('click', onOutside))
onUnmounted(() => document.removeEventListener('click', onOutside))
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full relative; }
.field-label    { @apply text-sm font-display font-medium flex items-center gap-1 dark:text-gray-300 text-gray-700; }
.field-required { @apply text-red-400; }
.field-optional { @apply text-xs font-normal dark:text-gray-600 text-gray-400; }
.field-error    { @apply flex items-center gap-1 text-xs text-red-400; }
.field-hint     { @apply text-xs dark:text-gray-600 text-gray-400; }

.input-wrapper {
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

/* Calendar */
.calendar-panel {
  @apply absolute top-full left-0 mt-1.5 z-50 rounded-xl border overflow-hidden w-72;
  @apply dark:bg-dark-700 dark:border-primary-800/50 bg-white border-gray-200;
  box-shadow: 0 8px 30px rgba(0,0,0,0.25);
}

.cal-header {
  @apply flex items-center justify-between px-4 py-3 border-b;
  @apply dark:border-primary-900/30 border-gray-100;
}

.cal-title {
  @apply text-sm font-display font-semibold dark:text-white text-gray-800;
}

.cal-nav-btn {
  @apply w-7 h-7 rounded-lg flex items-center justify-center transition-colors;
  @apply dark:text-gray-400 dark:hover:text-white dark:hover:bg-primary-900/30;
  @apply text-gray-500 hover:text-primary-600 hover:bg-primary-50;
}

.cal-grid {
  @apply grid grid-cols-7 gap-0.5 p-3;
}

.cal-dayname {
  @apply text-center text-xs font-display font-semibold py-1.5;
  @apply dark:text-gray-600 text-gray-400;
}

.cal-day {
  @apply w-full aspect-square rounded-lg text-xs flex items-center justify-center transition-all duration-100;
  @apply dark:text-gray-300 dark:hover:bg-primary-900/30 dark:hover:text-white;
  @apply text-gray-700 hover:bg-primary-50 hover:text-primary-600;
}

.cal-day-today {
  @apply dark:text-primary-400 text-primary-500 font-semibold;
  @apply dark:border dark:border-primary-700/50 border border-primary-200;
}

.cal-day-selected {
  @apply bg-primary-500 text-white !important;
  box-shadow: 0 0 8px rgba(51,102,204,0.4);
}

.cal-day-disabled {
  @apply opacity-25 cursor-not-allowed pointer-events-none;
}

.cal-footer {
  @apply flex justify-center py-2.5 border-t;
  @apply dark:border-primary-900/30 border-gray-100;
}

.cal-today-btn {
  @apply text-xs font-display font-medium px-3 py-1.5 rounded-lg transition-colors;
  @apply dark:text-primary-400 dark:hover:bg-primary-900/20 text-primary-500 hover:bg-primary-50;
}

.dropdown-enter-active, .dropdown-leave-active { transition: all 0.15s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-6px) scaleY(0.96); }
.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
