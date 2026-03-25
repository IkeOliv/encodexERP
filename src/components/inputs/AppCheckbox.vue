<template>
  <label class="checkbox-wrapper" :class="{ 'checkbox-disabled': disabled }">

    <div class="checkbox-box" :class="[stateClass, { 'checkbox-checked': isChecked, 'checkbox-indeterminate': indeterminate }]">
      <Transition name="check-pop">
        <Icon v-if="indeterminate" name="Minus" size="11" class="text-white" />
        <Icon v-else-if="isChecked" name="Check" size="11" class="text-white" />
      </Transition>
    </div>

    <input
      type="checkbox"
      class="sr-only"
      :checked="isChecked"
      :disabled="disabled"
      :value="value"
      v-bind="$attrs"
      @change="onChange"
    />

    <div v-if="label || $slots.default" class="checkbox-label">
      <span class="checkbox-text"><slot>{{ label }}</slot></span>
      <span v-if="hint" class="checkbox-hint">{{ hint }}</span>
    </div>
  </label>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue:    { default: false },
  value:         { default: true },   // valor cuando está en array
  label:         { type: String,  default: '' },
  hint:          { type: String,  default: '' },
  disabled:      { type: Boolean, default: false },
  indeterminate: { type: Boolean, default: false },
  error:         { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const isChecked = computed(() => {
  if (Array.isArray(props.modelValue)) return props.modelValue.includes(props.value)
  return props.modelValue === true || props.modelValue === props.value
})

const stateClass = computed(() => {
  if (props.error)   return 'checkbox-error'
  if (props.disabled) return ''
  return ''
})

function onChange(e) {
  if (Array.isArray(props.modelValue)) {
    const arr = [...props.modelValue]
    if (e.target.checked) arr.push(props.value)
    else arr.splice(arr.indexOf(props.value), 1)
    emit('update:modelValue', arr)
  } else {
    emit('update:modelValue', e.target.checked)
  }
}
</script>

<style scoped>
.checkbox-wrapper {
  @apply flex items-start gap-3 cursor-pointer select-none;
}

.checkbox-disabled {
  @apply opacity-50 cursor-not-allowed pointer-events-none;
}

.checkbox-box {
  @apply w-4 h-4 rounded-[5px] border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-150;
  @apply dark:border-gray-600 dark:bg-transparent border-gray-300 bg-white;
}

.checkbox-box:not(.checkbox-checked):not(.checkbox-indeterminate) {
  @apply dark:hover:border-primary-500 hover:border-primary-400;
}

.checkbox-checked, .checkbox-indeterminate {
  @apply bg-primary-500 border-primary-500 !important;
  box-shadow: 0 0 0 2px rgba(51,102,204,0.2);
}

.checkbox-error {
  @apply border-red-400 !important;
}

.checkbox-label { @apply flex flex-col gap-0.5; }
.checkbox-text  { @apply text-sm dark:text-gray-300 text-gray-700; }
.checkbox-hint  { @apply text-xs dark:text-gray-600 text-gray-400; }

.check-pop-enter-active { transition: all 0.15s cubic-bezier(0.34,1.56,0.64,1); }
.check-pop-leave-active { transition: all 0.1s ease; }
.check-pop-enter-from, .check-pop-leave-to { opacity: 0; transform: scale(0.5); }
</style>
