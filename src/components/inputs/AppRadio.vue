<template>
  <label class="radio-wrapper" :class="{ 'radio-disabled': disabled }">

    <div class="radio-box" :class="{ 'radio-checked': isChecked }">
      <Transition name="dot-pop">
        <div v-if="isChecked" class="radio-dot" />
      </Transition>
    </div>

    <input
      type="radio"
      class="sr-only"
      :checked="isChecked"
      :disabled="disabled"
      :value="value"
      :name="name"
      v-bind="$attrs"
      @change="$emit('update:modelValue', value)"
    />

    <div v-if="label || $slots.default" class="radio-label">
      <span class="radio-text"><slot>{{ label }}</slot></span>
      <span v-if="hint" class="radio-hint">{{ hint }}</span>
    </div>
  </label>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { default: null },
  value:      { required: true },
  label:      { type: String,  default: '' },
  hint:       { type: String,  default: '' },
  disabled:   { type: Boolean, default: false },
  name:       { type: String,  default: '' },
})

defineEmits(['update:modelValue'])

const isChecked = computed(() => props.modelValue === props.value)
</script>

<style scoped>
.radio-wrapper {
  @apply flex items-start gap-3 cursor-pointer select-none;
}

.radio-disabled {
  @apply opacity-50 cursor-not-allowed pointer-events-none;
}

.radio-box {
  @apply w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-150;
  @apply dark:border-gray-600 border-gray-300;
}

.radio-box:not(.radio-checked) {
  @apply dark:hover:border-primary-500 hover:border-primary-400;
}

.radio-checked {
  @apply border-primary-500 !important;
  box-shadow: 0 0 0 2px rgba(51,102,204,0.2);
}

.radio-dot {
  @apply w-2 h-2 rounded-full bg-primary-500;
}

.radio-label { @apply flex flex-col gap-0.5; }
.radio-text  { @apply text-sm dark:text-gray-300 text-gray-700; }
.radio-hint  { @apply text-xs dark:text-gray-600 text-gray-400; }

.dot-pop-enter-active { transition: all 0.15s cubic-bezier(0.34,1.56,0.64,1); }
.dot-pop-leave-active { transition: all 0.1s ease; }
.dot-pop-enter-from, .dot-pop-leave-to { opacity: 0; transform: scale(0); }
</style>
