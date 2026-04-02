<template>
  <div class="field-wrapper">

    <!-- Label -->
    <label v-if="label" :for="inputId" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
      <span v-if="optional" class="field-optional">(opcional)</span>
    </label>

    <!-- Input wrapper -->
    <div class="input-wrapper" :class="[stateClass, { 'input-disabled': disabled }]">

      <!-- Prefix icon -->
      <div v-if="prefixIcon" class="input-icon-left">
        <Icon :name="prefixIcon" size="16" />
      </div>

      <!-- Prefix text -->
      <span v-if="prefix" class="input-affix input-prefix">{{ prefix }}</span>

      <!-- Input -->
      <input
        :id="inputId"
        v-model="internalValue"
        class="input-field"
        :class="[
          prefixIcon || prefix ? 'pl-0' : '',
          suffixIcon || suffix || type === 'password' ? 'pr-0' : ''
        ]"
        :type="computedType"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :min="min"
        :max="max"
        :step="step"
        :autocomplete="autocomplete"
        v-bind="$attrs"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Character counter -->
      <span v-if="maxlength && showCount" class="input-counter">
        {{ String(internalValue).length }}/{{ maxlength }}
      </span>

      <!-- Clear button -->
      <button
        v-if="clearable && internalValue && !disabled"
        type="button"
        class="input-action-btn"
        tabindex="-1"
        @click="clear"
      >
        <Icon name="CircleX" size="18" />
      </button>

      <!-- Password toggle -->
      <button
        v-if="type === 'password'"
        type="button"
        class="input-action-btn"
        tabindex="-1"
        @click="showPassword = !showPassword"
      >
        <Icon :name="showPassword ? 'EyeOff' : 'Eye'" size="16" />
      </button>

      <!-- Suffix icon -->
      <div v-if="suffixIcon && type !== 'password'" class="input-icon-right">
        <Icon :name="suffixIcon" size="16" />
      </div>

      <!-- Suffix text -->
      <span v-if="suffix" class="input-affix input-suffix">{{ suffix }}</span>

      <!-- Loading spinner -->
      <div v-if="loading" class="input-icon-right">
        <Icon name="Loader2" size="16" class="animate-spin text-primary-400" />
      </div>

      <!-- State icon -->
      <div v-if="!loading && (error || success)" class="input-icon-right">
        <Icon :name="error ? 'AlertCircle' : 'CheckCircle2'" size="16"
              :class="error ? 'text-red-400' : 'text-emerald-400'" />
      </div>
    </div>

    <!-- Hint / Error -->
    <Transition name="field-msg">
      <p v-if="error" class="field-error">
        <Icon name="AlertCircle" size="12" />
        {{ error }}
      </p>
      <p v-else-if="hint" class="field-hint">{{ hint }}</p>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, useId } from 'vue'
import Icon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue:   { type: [String, Number], default: '' },
  label:        { type: String,  default: '' },
  placeholder:  { type: String,  default: '' },
  type:         { type: String,  default: 'text' }, // text|email|password|number|search|url|tel
  hint:         { type: String,  default: '' },
  error:        { type: String,  default: '' },
  success:      { type: Boolean, default: false },
  disabled:     { type: Boolean, default: false },
  readonly:     { type: Boolean, default: false },
  required:     { type: Boolean, default: false },
  optional:     { type: Boolean, default: false },
  clearable:    { type: Boolean, default: true },
  loading:      { type: Boolean, default: false },
  prefixIcon:   { type: String,  default: '' },
  suffixIcon:   { type: String,  default: '' },
  prefix:       { type: String,  default: '' },
  suffix:       { type: String,  default: '' },
  maxlength:    { type: Number,  default: null },
  showCount:    { type: Boolean, default: false },
  min:          { type: [Number, String], default: null },
  max:          { type: [Number, String], default: null },
  step:         { type: [Number, String], default: null },
  autocomplete: { type: String,  default: 'off' },
})

const emit = defineEmits(['update:modelValue', 'clear'])

const inputId      = useId ? useId() : `input-${Math.random().toString(36).slice(2)}`
const isFocused    = ref(false)
const showPassword = ref(false)

const internalValue = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const computedType = computed(() => {
  if (props.type === 'password') return showPassword.value ? 'text' : 'password'
  return props.type
})

const stateClass = computed(() => {
  if (props.disabled) return 'input-state-disabled'
  if (props.error)    return 'input-state-error'
  if (props.success)  return 'input-state-success'
  if (isFocused.value) return 'input-state-focus'
  return 'input-state-default'
})

function clear() {
  internalValue.value = ''
  emit('clear')
}
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full; }

.field-label {
  @apply text-sm font-display font-medium flex items-center gap-1;
  @apply dark:text-gray-300 text-gray-700;
}

.field-required { @apply text-red-400; }
.field-optional { @apply text-xs font-normal dark:text-gray-600 text-gray-400; }

/* ── Wrapper ── */
.input-wrapper {
  @apply flex items-center rounded-xl border transition-all duration-200 overflow-hidden;
  @apply dark:bg-dark-700 bg-white;
}

.input-state-default {
  @apply dark:border-primary-900/50 border-gray-200;
}
.input-state-focus {
  @apply dark:border-primary-500/60 border-primary-400;
  box-shadow: 0 0 0 3px rgba(51,102,204,0.12);
}
.input-state-error {
  @apply dark:border-red-500/50 border-red-400;
  box-shadow: 0 0 0 3px rgba(239,68,68,0.1);
}
.input-state-success {
  @apply dark:border-emerald-500/50 border-emerald-400;
  box-shadow: 0 0 0 3px rgba(16,185,129,0.1);
}
.input-state-disabled {
  @apply dark:border-primary-900/30 border-gray-100 opacity-50 cursor-not-allowed;
}

/* ── Input ── */
.input-field {
  @apply flex-1 min-w-0 px-4 py-2.5 text-sm bg-transparent outline-none font-body;
  @apply dark:text-white dark:placeholder-gray-600 text-gray-800 placeholder-gray-400;
}

.input-disabled .input-field { @apply cursor-not-allowed; }

/* ── Icons & affixes ── */
.input-icon-left  { @apply flex items-center pl-3 dark:text-gray-500 text-gray-400 flex-shrink-0; }
.input-icon-right { @apply flex items-center pr-3 dark:text-gray-500 text-gray-400 flex-shrink-0; }

.input-affix {
  @apply text-xs font-display font-medium px-3 py-2.5 flex-shrink-0;
  @apply dark:text-gray-500 dark:bg-dark-800/60 text-gray-500 bg-gray-50;
}
.input-prefix { @apply border-r dark:border-primary-900/40 border-gray-200; }
.input-suffix  { @apply border-l dark:border-primary-900/40 border-gray-200; }

/* ── Action buttons ── */
.input-action-btn {
  @apply flex items-center justify-center px-1 h-full transition-colors flex-shrink-0;
  @apply dark:text-gray-500 dark:hover:text-gray-300 text-gray-400 hover:text-gray-600;
}

/* ── Counter ── */
.input-counter {
  @apply text-xs pr-2 flex-shrink-0 tabular-nums;
  @apply dark:text-gray-600 text-gray-400;
}

/* ── Messages ── */
.field-error {
  @apply flex items-center gap-1 text-xs text-red-400;
}
.field-hint {
  @apply text-xs dark:text-gray-600 text-gray-400;
}

.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
