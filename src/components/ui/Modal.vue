<template>
    <Teleport to="body">
        <Transition name="modal-fade">
            <div v-if="modelValue" class="modal-backdrop" @click.self="!persistent && close()">
                <Transition name="modal-slide">
                    <div v-if="modelValue" class="modal-container" :class="[sizeClass, variantClass]" role="dialog"
                        aria-modal="true" :aria-labelledby="title ? 'modal-title' : undefined">

                        <!-- ══ HEADER ══ -->
                        <div v-if="title || $slots.header" class="modal-header">
                            <slot name="header">
                                <div class="flex items-center gap-3">
                                    <!-- Icon -->
                                    <div v-if="icon || variant !== 'default'" class="modal-icon" :class="iconBgClass">
                                        <slot name="icon">
                                            <component :is="variantIcon" class="w-5 h-5" :class="iconColorClass" />
                                        </slot>
                                    </div>
                                    <!-- Title -->
                                    <div>
                                        <h2 id="modal-title" class="modal-title">{{ title }}</h2>
                                        <p v-if="subtitle" class="modal-subtitle">{{ subtitle }}</p>
                                    </div>
                                </div>
                            </slot>

                            <!-- Close button -->
                            <button v-if="!persistent" @click="close" class="modal-close-btn" aria-label="Cerrar">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <!-- Divider -->
                        <div v-if="title || $slots.header" class="modal-divider" />

                        <!-- ══ BODY ══ -->
                        <div class="modal-body" :class="{ 'modal-body-scroll': scrollable }">
                            <slot />
                        </div>

                        <!-- ══ FOOTER ══ -->
                        <div v-if="$slots.footer || showDefaultFooter" class="modal-footer">
                            <slot name="footer">
                                <!-- Default footer buttons -->
                                <div class="flex items-center justify-end gap-3">
                                    <button v-if="cancelText" @click="cancel" class="btn-ghost text-sm py-2 px-5">
                                        {{ cancelText }}
                                    </button>
                                    <button v-if="confirmText" @click="confirm" class="btn-confirm text-sm py-2 px-5"
                                        :class="confirmBtnClass" :disabled="confirmLoading">
                                        <svg v-if="confirmLoading" class="w-4 h-4 animate-spin" fill="none"
                                            viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                                stroke-width="4" />
                                            <path class="opacity-75" fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        {{ confirmText }}
                                    </button>
                                </div>
                            </slot>
                        </div>

                    </div>
                </Transition>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { computed, watch, onUnmounted, h } from 'vue'

// ══ PROPS ══
const props = defineProps({
    /** v-model para abrir/cerrar */
    modelValue: { type: Boolean, default: false },

    /** Título del modal */
    title: { type: String, default: '' },

    /** Subtítulo debajo del título */
    subtitle: { type: String, default: null },

    /**
     * Variante visual
     * 'default' | 'info' | 'success' | 'warning' | 'danger'
     */
    variant: { type: String, default: 'default' },

    /**
     * Tamaño del modal
     * 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
     */
    size: { type: String, default: 'md' },

    /** Si true, no se cierra al hacer clic en el backdrop ni con ESC */
    persistent: { type: Boolean, default: false },

    /** Cuerpo con scroll interno */
    scrollable: { type: Boolean, default: false },

    /** Texto botón cancelar (footer por defecto) */
    cancelText: { type: String, default: 'Cancelar' },

    /** Texto botón confirmar (footer por defecto) */
    confirmText: { type: String, default: '' },

    /** Muestra spinner en botón confirmar */
    confirmLoading: { type: Boolean, default: false },

    /** Ícono personalizado en header (componente Vue) */
    icon: { type: Object, default: null },
})

const emit = defineEmits([
    'update:modelValue',
    'close',
    'confirm',
    'cancel',
])

// ══ COMPUTED ══
const sizeClass = computed(() => ({
    xs: 'modal-xs',
    sm: 'modal-sm',
    md: 'modal-md',
    lg: 'modal-lg',
    xl: 'modal-xl',
    full: 'modal-full',
}[props.size] || 'modal-md'))

const variantClass = computed(() => props.variant !== 'default' ? `modal-${props.variant}` : '')

const iconBgClass = computed(() => ({
    default: 'dark:bg-primary-500/15 bg-primary-50',
    info: 'dark:bg-primary-500/15 bg-primary-50',
    success: 'dark:bg-emerald-500/15 bg-emerald-50',
    warning: 'dark:bg-amber-500/15 bg-amber-50',
    danger: 'dark:bg-red-500/15 bg-red-50',
}[props.variant]))

const iconColorClass = computed(() => ({
    default: 'dark:text-primary-400 text-primary-600',
    info: 'dark:text-primary-400 text-primary-600',
    success: 'dark:text-emerald-400 text-emerald-600',
    warning: 'dark:text-amber-400 text-amber-600',
    danger: 'dark:text-red-400 text-red-600',
}[props.variant]))

const confirmBtnClass = computed(() => ({
    default: 'btn-confirm-primary',
    info: 'btn-confirm-primary',
    success: 'btn-confirm-success',
    warning: 'btn-confirm-warning',
    danger: 'btn-confirm-danger',
}[props.variant]))

const showDefaultFooter = computed(() => props.cancelText || props.confirmText)

// Variant icons as render functions
const IconInfo = {
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
        h('path', {
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2',
            d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        })
    ])
}
const IconSuccess = {
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
        h('path', {
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2',
            d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
        })
    ])
}
const IconWarning = {
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
        h('path', {
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2',
            d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
        })
    ])
}
const IconDanger = {
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
        h('path', {
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2',
            d: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        })
    ])
}
const IconDefault = {
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
        h('path', {
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '1.5',
            d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
        })
    ])
}

const variantIcon = computed(() => props.icon || ({
    default: IconDefault,
    info: IconInfo,
    success: IconSuccess,
    warning: IconWarning,
    danger: IconDanger,
}[props.variant]))

// ══ KEYBOARD / SCROLL ══
function handleKeydown(e) {
    if (e.key === 'Escape' && !props.persistent) close()
}

watch(() => props.modelValue, (val) => {
    if (val) {
        document.addEventListener('keydown', handleKeydown)
        document.body.style.overflow = 'hidden'
    } else {
        document.removeEventListener('keydown', handleKeydown)
        document.body.style.overflow = ''
    }
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
})

// ══ ACTIONS ══
function close() { emit('update:modelValue', false); emit('close') }
function confirm() { emit('confirm') }
function cancel() { emit('cancel'); close() }
</script>

<style scoped>

</style>