<template>
    <div class="card" :class="[variantClass, paddingClass, { 'card-hoverable': hoverable, 'card-flat': flat }]">

        <!-- ══ HEADER ══ -->
        <div v-if="$slots.header || title" class="card-header" :class="{ 'card-header-border': headerBorder }">
            <slot name="header">
                <!-- Header por defecto si solo pasas title/subtitle -->
                <div class="flex items-center justify-between gap-4 min-w-0">

                    <div class="flex items-center gap-3 min-w-0">
                        <!-- Ícono opcional -->
                        <div v-if="icon" class="card-icon" :class="iconClass">
                            <Icon :name="icon" size="15" />
                        </div>

                        <div class="min-w-0">
                            <h3 class="card-title">{{ title }}</h3>
                            <p v-if="subtitle" class="card-subtitle">{{ subtitle }}</p>
                        </div>
                    </div>

                    <!-- Slot para acciones del header (botones, badges, etc.) -->
                    <div v-if="$slots.headerActions" class="flex items-center gap-2 flex-shrink-0">
                        <slot name="headerActions" />
                    </div>
                </div>
            </slot>
        </div>

        <!-- ══ BODY ══ -->
        <div v-if="$slots.default" class="card-body" :class="[bodyClass, themeStore.isDark ? 'text-white' : 'text-primary-900'] ">
            <slot />
        </div>

        <!-- ══ FOOTER ══ -->
        <div v-if="$slots.footer" class="card-footer" :class="{ 'card-footer-border': footerBorder }">
            <slot name="footer" />
        </div>

    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/themeStore'
import Icon from '../Icon.vue'

const themeStore = useThemeStore()

const props = defineProps({
    /** Título en el header por defecto */
    title: { type: String, default: '' },

    /** Subtítulo debajo del título */
    subtitle: { type: String, default: '' },

    /** Ícono Lucide en el header */
    icon: { type: String, default: '' },

    /**
     * Variante visual
     * 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'ghost'
     */
    variant: { type: String, default: 'default' },

    /**
     * Padding del body
     * 'none' | 'sm' | 'md' | 'lg'
     */
    padding: { type: String, default: 'md' },

    /** Efecto hover (escala + sombra) */
    hoverable: { type: Boolean, default: false },

    /** Sin borde ni sombra */
    flat: { type: Boolean, default: false },

    /** Línea divisora entre header y body */
    headerBorder: { type: Boolean, default: true },

    /** Línea divisora entre body y footer */
    footerBorder: { type: Boolean, default: true },

    /** Clase extra para el body */
    bodyClass: { type: String, default: '' },
})

// ── Clases por variante ──
const variantClass = computed(() => ({
    default: 'card-default',
    primary: 'card-primary',
    success: 'card-success',
    warning: 'card-warning',
    danger: 'card-danger',
    ghost: 'card-ghost',
}[props.variant] || 'card-default'))

// ── Clases del ícono por variante ──
const iconClass = computed(() => ({
    default: 'dark:bg-primary-500/30 dark:text-primary-400 bg-primary-50 text-primary-600',
    primary: 'bg-primary-500/20 text-primary-300',
    success: 'dark:bg-emerald-900/30 dark:text-emerald-400 bg-emerald-50 text-emerald-600',
    warning: 'dark:bg-amber-900/30 dark:text-amber-400 bg-amber-50 text-amber-600',
    danger: 'dark:bg-red-900/30 dark:text-red-400 bg-red-50 text-red-600',
    ghost: 'dark:bg-white/5 dark:text-gray-400 bg-gray-100 text-gray-500',
}[props.variant] || ''))

// ── Padding del body ──
const paddingClass = computed(() => ({
    none: '',
    sm: 'card-padding-sm',
    md: 'card-padding-md',
    lg: 'card-padding-lg',
}[props.padding] || 'card-padding-md'))
</script>

<style scoped></style>