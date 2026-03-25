<template>
  <div class="field-wrapper">

    <div v-if="label" class="range-header">
      <label class="field-label">{{ label }}</label>
      <span class="range-value">
        {{ prefix }}{{ displayValue }}{{ suffix }}
      </span>
    </div>

    <div class="range-wrapper">
      <!-- Track background -->
      <div class="range-track">
        <!-- Fill -->
        <div class="range-fill" :style="{ width: fillPercent + '%' }" />
      </div>

      <!-- Native input -->
      <input
        type="range"
        class="range-input"
        :value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        v-bind="$attrs"
        @input="$emit('update:modelValue', Number($event.target.value))"
      />
    </div>

    <!-- Min / Max labels -->
    <div v-if="showMinMax" class="range-labels">
      <span>{{ prefix }}{{ min }}{{ suffix }}</span>
      <span>{{ prefix }}{{ max }}{{ suffix }}</span>
    </div>

    <p v-if="hint" class="field-hint">{{ hint }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: Number,  default: 0 },
  label:      { type: String,  default: '' },
  hint:       { type: String,  default: '' },
  min:        { type: Number,  default: 0 },
  max:        { type: Number,  default: 100 },
  step:       { type: Number,  default: 1 },
  prefix:     { type: String,  default: '' },
  suffix:     { type: String,  default: '' },
  disabled:   { type: Boolean, default: false },
  showMinMax: { type: Boolean, default: false },
  format:     { type: Function, default: null },
})

defineEmits(['update:modelValue'])

const fillPercent  = computed(() => ((props.modelValue - props.min) / (props.max - props.min)) * 100)
const displayValue = computed(() => props.format ? props.format(props.modelValue) : props.modelValue)
</script>

<style scoped>
.field-wrapper { @apply flex flex-col gap-2 w-full; }
.field-label   { @apply text-sm font-display font-medium dark:text-gray-300 text-gray-700; }
.field-hint    { @apply text-xs dark:text-gray-600 text-gray-400; }

.range-header {
  @apply flex items-center justify-between;
}

.range-value {
  @apply text-sm font-display font-semibold tabular-nums;
  @apply dark:text-primary-400 text-primary-600;
}

.range-wrapper { @apply relative flex items-center h-5; }

.range-track {
  @apply absolute w-full h-1.5 rounded-full overflow-hidden;
  @apply dark:bg-dark-600 bg-gray-200;
}

.range-fill {
  @apply h-full rounded-full bg-primary-500 transition-all duration-100;
}

.range-input {
  @apply relative w-full appearance-none bg-transparent cursor-pointer z-10;
  height: 20px;
}

/* Thumb */
.range-input::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  border: 2px solid theme('colors.primary.500');
  box-shadow: 0 0 0 3px rgba(51,102,204,0.2), 0 2px 6px rgba(0,0,0,0.2);
  transition: all 0.15s ease;
  cursor: grab;
}

.range-input::-webkit-slider-thumb:hover {
  box-shadow: 0 0 0 5px rgba(51,102,204,0.25), 0 2px 8px rgba(0,0,0,0.25);
  transform: scale(1.1);
}

.range-input::-webkit-slider-thumb:active { cursor: grabbing; }

.range-input::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  border: 2px solid theme('colors.primary.500');
  box-shadow: 0 0 0 3px rgba(51,102,204,0.2);
  cursor: grab;
}

.range-input:disabled { @apply opacity-50 cursor-not-allowed; }
.range-input:disabled::-webkit-slider-thumb { cursor: not-allowed; }

.range-labels {
  @apply flex justify-between text-xs;
  @apply dark:text-gray-600 text-gray-400;
}
</style>
