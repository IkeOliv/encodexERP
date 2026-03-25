<template>
  <label class="toggle-wrapper" :class="{ 'toggle-disabled': disabled }">
    <input type="checkbox" class="sr-only" :checked="modelValue" :disabled="disabled" v-bind="$attrs"
      @change="$emit('update:modelValue', $event.target.checked)" />

    <!-- Track -->
    <div class="toggle-track" :class="[modelValue ? 'toggle-on' : 'toggle-off', sizeClasses.track]">
      <!-- Thumb -->
      <div class="toggle-thumb" :class="[modelValue ? sizeClasses.thumbOn : sizeClasses.thumbOff, sizeClasses.thumb]">
        <Icon v-if="modelValue && onIcon" :name="onIcon" :size="sizeClasses.iconSize" class="text-primary-500" />
        <Icon v-if="!modelValue && offIcon" :name="offIcon" :size="sizeClasses.iconSize"
          class="dark:text-gray-500 text-gray-400" />
      </div>
    </div>

    <!-- Label -->
    <div v-if="label || $slots.default" class="toggle-label">
      <span class="toggle-text">
        <slot>{{ label }}</slot>
      </span>
      <span v-if="hint" class="toggle-hint">{{ hint }}</span>
    </div>
  </label>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  size: { type: String, default: 'md' }, // sm | md | lg
  onIcon: { type: String, default: '' },
  offIcon: { type: String, default: '' },
})

defineEmits(['update:modelValue'])

const sizeClasses = computed(() => ({
  sm: {
    track: 'w-8 h-4',
    thumb: 'w-3 h-3',
    thumbOff: 'translate-x-0.5',
    thumbOn: 'translate-x-4',
    iconSize: 8,
  },
  md: {
    track: 'w-10 h-5',
    thumb: 'w-3.5 h-3.5',
    thumbOff: 'translate-x-0.5',
    thumbOn: 'translate-x-5',
    iconSize: 10,
  },
  lg: {
    track: 'w-14 h-7',
    thumb: 'w-5 h-5',
    thumbOff: 'translate-x-1',
    thumbOn: 'translate-x-7',
    iconSize: 12,
  },
}[props.size] || {
  track: 'w-10 h-5',
  thumb: 'w-3.5 h-3.5',
  thumbOff: 'translate-x-0.5',
  thumbOn: 'translate-x-5',
  iconSize: 10,
}))
</script>

<style scoped>
.toggle-wrapper {
  @apply flex items-center gap-3 cursor-pointer select-none;
}

.toggle-disabled {
  @apply opacity-50 cursor-not-allowed pointer-events-none;
}

.toggle-track {
  @apply relative flex-shrink-0 rounded-full transition-all duration-200;
}

.toggle-on {
  @apply bg-primary-500;
  box-shadow: 0 0 8px rgba(51, 102, 204, 0.4);
}

.toggle-off {
  @apply dark:bg-dark-600 dark:border dark:border-primary-900/40 bg-gray-200;
}

.toggle-thumb {
  @apply absolute top-1/2 -translate-y-1/2 rounded-full flex items-center justify-center;
  @apply bg-white transition-all duration-200;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
}

.toggle-label {
  @apply flex flex-col gap-0.5;
}

.toggle-text {
  @apply text-sm dark:text-gray-300 text-gray-700;
}

.toggle-hint {
  @apply text-xs dark:text-gray-600 text-gray-400;
}
</style>
