<template>
  <div class="field-wrapper">

    <label v-if="label" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
    </label>

    <div
      class="tags-wrapper"
      :class="[stateClass, { 'input-disabled': disabled }]"
      @click="inputRef?.focus()"
    >
      <!-- Tags -->
      <TransitionGroup name="tag-pop" tag="div" class="tags-list">
        <span
          v-for="(tag, i) in modelValue"
          :key="tag"
          class="tag"
        >
          {{ tag }}
          <button
            v-if="!disabled"
            type="button"
            class="tag-remove"
            @click.stop="removeTag(i)"
          >
            <Icon name="X" size="10" />
          </button>
        </span>
      </TransitionGroup>

      <!-- Input -->
      <input
        v-if="!disabled && (max === 0 || modelValue.length < max)"
        ref="inputRef"
        v-model="inputValue"
        type="text"
        class="tag-input"
        :placeholder="modelValue.length === 0 ? placeholder : ''"
        @keydown.enter.prevent="addTag"
        @keydown.backspace="onBackspace"
        @keydown.188.prevent="addTag"
        @focus="isFocused = true"
        @blur="isFocused = false; addTag()"
      />
    </div>

    <div class="flex items-center justify-between">
      <Transition name="field-msg">
        <p v-if="error" class="field-error"><Icon name="AlertCircle" size="12" />{{ error }}</p>
        <p v-else-if="hint" class="field-hint">{{ hint }}</p>
      </Transition>
      <span v-if="max > 0" class="tag-counter">{{ modelValue.length }}/{{ max }}</span>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  modelValue:  { type: Array,   default: () => [] },
  label:       { type: String,  default: '' },
  placeholder: { type: String,  default: 'Escribe y presiona Enter...' },
  hint:        { type: String,  default: '' },
  error:       { type: String,  default: '' },
  disabled:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
  max:         { type: Number,  default: 0 }, // 0 = sin límite
  allowDupes:  { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const inputRef   = ref(null)
const inputValue = ref('')
const isFocused  = ref(false)

const stateClass = computed(() => {
  if (props.disabled)   return 'input-state-disabled'
  if (props.error)      return 'input-state-error'
  if (isFocused.value)  return 'input-state-focus'
  return 'input-state-default'
})

function addTag() {
  const val = inputValue.value.trim()
  if (!val) return
  if (!props.allowDupes && props.modelValue.includes(val)) { inputValue.value = ''; return }
  if (props.max > 0 && props.modelValue.length >= props.max) return
  emit('update:modelValue', [...props.modelValue, val])
  inputValue.value = ''
}

function removeTag(i) {
  const arr = [...props.modelValue]
  arr.splice(i, 1)
  emit('update:modelValue', arr)
}

function onBackspace() {
  if (inputValue.value === '' && props.modelValue.length > 0) {
    removeTag(props.modelValue.length - 1)
  }
}
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full; }
.field-label    { @apply text-sm font-display font-medium flex items-center gap-1 dark:text-gray-300 text-gray-700; }
.field-required { @apply text-red-400; }
.field-error    { @apply flex items-center gap-1 text-xs text-red-400; }
.field-hint     { @apply text-xs dark:text-gray-600 text-gray-400; }

.tags-wrapper {
  @apply flex flex-wrap gap-1.5 items-center px-3 py-2 rounded-xl border transition-all duration-200 min-h-[42px] cursor-text;
  @apply dark:bg-dark-700 bg-white;
}

.input-state-default  { @apply dark:border-primary-900/50 border-gray-200; }
.input-state-focus    { @apply dark:border-primary-500/60 border-primary-400; box-shadow: 0 0 0 3px rgba(51,102,204,0.12); }
.input-state-error    { @apply dark:border-red-500/50 border-red-400; box-shadow: 0 0 0 3px rgba(239,68,68,0.1); }
.input-state-disabled { @apply opacity-50 cursor-not-allowed; }

.tags-list { @apply flex flex-wrap gap-1.5 items-center; }

.tag {
  @apply inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-display font-medium;
  @apply dark:bg-primary-900/30 dark:text-primary-300 dark:border dark:border-primary-700/40;
  @apply bg-primary-50 text-primary-700 border border-primary-200;
}

.tag-remove {
  @apply flex items-center justify-center w-3.5 h-3.5 rounded-full transition-colors;
  @apply dark:hover:bg-primary-700/50 hover:bg-primary-200;
}

.tag-input {
  @apply flex-1 min-w-[120px] text-sm bg-transparent outline-none py-1;
  @apply dark:text-white dark:placeholder-gray-600 text-gray-800 placeholder-gray-400;
}

.tag-counter {
  @apply text-xs tabular-nums dark:text-gray-600 text-gray-400;
}

.tag-pop-enter-active { transition: all 0.15s cubic-bezier(0.34,1.56,0.64,1); }
.tag-pop-leave-active { transition: all 0.1s ease; }
.tag-pop-enter-from, .tag-pop-leave-to { opacity: 0; transform: scale(0.8); }

.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
