<template>
  <div class="field-wrapper">

    <label v-if="label" class="field-label">
      {{ label }}
      <span v-if="required" class="field-required">*</span>
    </label>

    <!-- Drop zone -->
    <div
      class="dropzone"
      :class="{
        'dropzone-drag': isDragging,
        'dropzone-error': error,
        'dropzone-disabled': disabled,
        'dropzone-has-files': files.length > 0
      }"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
      @click="!disabled && fileInput.click()"
    >
      <input
        ref="fileInput"
        type="file"
        class="sr-only"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="onFileChange"
      />

      <Transition name="zone-switch" mode="out-in">
        <!-- Empty state -->
        <div v-if="files.length === 0" key="empty" class="dropzone-content">
          <div class="dropzone-icon" :class="{ 'dropzone-icon-drag': isDragging }">
            <Icon :name="isDragging ? 'FolderOpen' : 'UploadCloud'" size="28" />
          </div>
          <p class="dropzone-title">
            {{ isDragging ? 'Suelta aquí' : 'Arrastra archivos o' }}
            <span v-if="!isDragging" class="dropzone-link">haz clic para seleccionar</span>
          </p>
          <p class="dropzone-sub">{{ acceptLabel }} · Máx {{ maxSizeLabel }}</p>
        </div>

        <!-- Files list -->
        <div v-else key="files" class="dropzone-files" @click.stop>
          <div
            v-for="(file, i) in files"
            :key="i"
            class="file-item"
          >
            <div class="file-icon">
              <Icon :name="getFileIcon(file)" size="16" />
            </div>
            <div class="file-info">
              <span class="file-name">{{ file.name }}</span>
              <span class="file-size">{{ formatSize(file.size) }}</span>
            </div>
            <button type="button" class="file-remove" @click="removeFile(i)">
              <Icon name="X" size="14" />
            </button>
          </div>

          <!-- Add more -->
          <button
            v-if="multiple"
            type="button"
            class="file-add-more"
            @click="fileInput.click()"
          >
            <Icon name="Plus" size="14" />
            Agregar más
          </button>
        </div>
      </Transition>
    </div>

    <Transition name="field-msg">
      <p v-if="error" class="field-error"><Icon name="AlertCircle" size="12" />{{ error }}</p>
      <p v-else-if="hint" class="field-hint">{{ hint }}</p>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  modelValue:  { default: null },
  label:       { type: String,  default: '' },
  hint:        { type: String,  default: '' },
  error:       { type: String,  default: '' },
  accept:      { type: String,  default: '*' },
  multiple:    { type: Boolean, default: false },
  disabled:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
  maxSize:     { type: Number,  default: 10 }, // MB
})

const emit = defineEmits(['update:modelValue', 'change'])

const fileInput = ref(null)
const isDragging = ref(false)
const files      = ref([])

const acceptLabel = computed(() => {
  if (props.accept === '*') return 'Todos los archivos'
  return props.accept.split(',').map(a => a.trim().replace('.', '').toUpperCase()).join(', ')
})

const maxSizeLabel = computed(() => `${props.maxSize} MB`)

function onFileChange(e) {
  addFiles(Array.from(e.target.files))
  e.target.value = ''
}

function onDrop(e) {
  isDragging.value = false
  addFiles(Array.from(e.dataTransfer.files))
}

function addFiles(newFiles) {
  const valid = newFiles.filter(f => f.size <= props.maxSize * 1024 * 1024)
  if (props.multiple) files.value.push(...valid)
  else files.value = [valid[0]].filter(Boolean)
  emitChange()
}

function removeFile(i) {
  files.value.splice(i, 1)
  emitChange()
}

function emitChange() {
  const val = props.multiple ? files.value : (files.value[0] || null)
  emit('update:modelValue', val)
  emit('change', val)
}

function formatSize(bytes) {
  if (bytes < 1024)       return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function getFileIcon(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  if (['jpg','jpeg','png','gif','webp','svg'].includes(ext)) return 'Image'
  if (['pdf'].includes(ext))                                  return 'FileText'
  if (['xls','xlsx','csv'].includes(ext))                     return 'Sheet'
  if (['doc','docx'].includes(ext))                           return 'FileText'
  if (['zip','rar','7z'].includes(ext))                       return 'Archive'
  if (['mp4','mov','avi'].includes(ext))                      return 'Video'
  return 'File'
}
</script>

<style scoped>
.field-wrapper  { @apply flex flex-col gap-1.5 w-full; }
.field-label    { @apply text-sm font-display font-medium dark:text-gray-300 text-gray-700; }
.field-required { @apply text-red-400; }
.field-error    { @apply flex items-center gap-1 text-xs text-red-400; }
.field-hint     { @apply text-xs dark:text-gray-600 text-gray-400; }

.dropzone {
  @apply rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer overflow-hidden;
  @apply dark:border-primary-900/50 dark:hover:border-primary-700/60;
  @apply border-gray-200 hover:border-primary-300;
  @apply dark:bg-dark-700/50 bg-gray-50/50;
}

.dropzone-drag {
  @apply dark:border-primary-500/60 border-primary-400 !important;
  @apply dark:bg-primary-900/10 bg-primary-50 !important;
  box-shadow: 0 0 0 3px rgba(51,102,204,0.12);
}

.dropzone-error   { @apply dark:border-red-500/50 border-red-400 !important; }
.dropzone-disabled { @apply opacity-50 cursor-not-allowed; }
.dropzone-has-files { @apply cursor-default; }

.dropzone-content {
  @apply flex flex-col items-center justify-center gap-2 p-8 text-center;
}

.dropzone-icon {
  @apply w-14 h-14 rounded-2xl flex items-center justify-center mb-1 transition-all duration-200;
  @apply dark:bg-primary-900/20 dark:text-primary-600 bg-primary-50 text-primary-400;
}

.dropzone-icon-drag {
  @apply dark:bg-primary-800/30 dark:text-primary-400 bg-primary-100 text-primary-500 scale-110 !important;
}

.dropzone-title {
  @apply text-sm dark:text-gray-400 text-gray-500;
}

.dropzone-link {
  @apply text-primary-500 font-medium ml-1;
}

.dropzone-sub {
  @apply text-xs dark:text-gray-600 text-gray-400;
}

/* File list */
.dropzone-files { @apply p-3 flex flex-col gap-2; }

.file-item {
  @apply flex items-center gap-3 p-2.5 rounded-xl border transition-colors;
  @apply dark:bg-dark-700 dark:border-primary-900/30 bg-white border-gray-100;
}

.file-icon {
  @apply w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0;
  @apply dark:bg-primary-900/30 dark:text-primary-400 bg-primary-50 text-primary-500;
}

.file-info  { @apply flex-1 min-w-0; }
.file-name  { @apply text-sm font-medium truncate block dark:text-gray-200 text-gray-700; }
.file-size  { @apply text-xs dark:text-gray-600 text-gray-400; }

.file-remove {
  @apply w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors;
  @apply dark:text-gray-600 dark:hover:text-red-400 dark:hover:bg-red-900/20;
  @apply text-gray-400 hover:text-red-500 hover:bg-red-50;
}

.file-add-more {
  @apply flex items-center gap-1.5 text-xs font-display font-medium px-3 py-2 rounded-lg border border-dashed transition-colors;
  @apply dark:border-primary-900/40 dark:text-gray-600 dark:hover:text-primary-400 dark:hover:border-primary-700/50;
  @apply border-gray-200 text-gray-400 hover:text-primary-500 hover:border-primary-300;
}

.field-msg-enter-active, .field-msg-leave-active { transition: all 0.2s ease; }
.field-msg-enter-from, .field-msg-leave-to { opacity: 0; transform: translateY(-4px); }
.zone-switch-enter-active, .zone-switch-leave-active { transition: all 0.2s ease; }
.zone-switch-enter-from, .zone-switch-leave-to { opacity: 0; }
</style>
