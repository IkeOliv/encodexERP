<template>
  <div class="field-wrapper">

    <label v-if="label" :for="inputId" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
      <span v-if="optional" class="field-optional">(opcional)</span>
    </label>

    <div class="textarea-wrapper" :class="[stateClass, { 'input-disabled': disabled }]">
      <textarea
        :id="inputId"
        v-model="internalValue"
        class="textarea-field"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :rows="rows"
        :maxlength="maxlength"
        :style="autoResize ? { resize: 'none', overflow: 'hidden' } : {}"
        v-bind="$attrs"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @input="onInput"
      />

      <!-- Counter -->
      <span v-if="maxlength && showCount" class="textarea-counter">
        {{ String(internalValue).length }}/{{ maxlength }}
      </span>
    </div>

    <Transition name="field-msg">
      <p v-if="error" class="field-error"><Icon name="AlertCircle" size="12" />{{ error }}</p>
      <p v-else-if="hint" class="field-hint">{{ hint }}</p>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, nextTick, useId } from 'vue'
import Icon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue:  { type: String,  default: '' },
  label:       { type: String,  default: '' },
  placeholder: { type: String,  default: '' },
  hint:        { type: String,  default: '' },
  error:       { type: String,  default: '' },
  disabled:    { type: Boolean, default: false },
  readonly:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
  optional:    { type: Boolean, default: false },
  rows:        { type: Number,  default: 4 },
  maxlength:   { type: Number,  default: null },
  showCount:   { type: Boolean, default: false },
  autoResize:  { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const inputId   = useId ? useId() : `ta-${Math.random().toString(36).slice(2)}`
const isFocused = ref(false)

const internalValue = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const stateClass = computed(() => {
  if (props.disabled)   return 'input-state-disabled'
  if (props.error)      return 'input-state-error'
  if (isFocused.value)  return 'input-state-focus'
  return 'input-state-default'
})

async function onInput(e) {
  emit('update:modelValue', e.target.value)
  if (props.autoResize) {
    await nextTick()
    e.target.style.height = 'auto'
    e.target.style.height = e.target.scrollHeight + 'px'
  }
}
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full; }
.field-label    { @apply text-sm font-display font-medium flex items-center gap-1 dark:text-gray-300 text-gray-700; }
.field-required { @apply text-red-400; }
.field-optional { @apply text-xs font-normal dark:text-gray-600 text-gray-400; }

.textarea-wrapper {
  @apply relative rounded-xl border transition-all duration-200;
  @apply dark:bg-dark-700 bg-white;
}

.input-state-default { @apply dark:border-primary-900/50 border-gray-200; }
.input-state-focus   { @apply dark:border-primary-500/60 border-primary-400; box-shadow: 0 0 0 3px rgba(51,102,204,0.12); }
.input-state-error   { @apply dark:border-red-500/50 border-red-400; box-shadow: 0 0 0 3px rgba(239,68,68,0.1); }
.input-state-disabled{ @apply opacity-50; }

.textarea-field {
  @apply w-full px-4 py-3 text-sm bg-transparent outline-none font-body resize-y;
  @apply dark:text-white dark:placeholder-gray-600 text-gray-800 placeholder-gray-400;
  min-height: 80px;
}

.textarea-counter {
  @apply absolute bottom-2 right-3 text-xs tabular-nums pointer-events-none;
  @apply dark:text-gray-600 text-gray-400;
}

.field-error { @apply flex items-center gap-1 text-xs text-red-400; }
.field-hint  { @apply text-xs dark:text-gray-600 text-gray-400; }
.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
