<template>
    <!-- ══ OVERLAY (cubre pantalla completa o su contenedor) ══ -->
    <Teleport v-if="overlay" to="body">
        <Transition name="loading-fade">
            <div v-if="modelValue" class="loading-overlay" :class="{ 'loading-overlay-blur': blur }">
                <div class="loading-overlay-content">
                    <SpinnerContent :variant="variant" :size="size" :text="text" :dark-force="true" />
                </div>
            </div>
        </Transition>
    </Teleport>

    <!-- ══ INLINE (dentro de su contenedor) ══ -->
    <Transition v-else name="loading-fade">
        <div v-if="modelValue" class="loading-inline" :class="[
            fullHeight ? 'loading-full-height' : '',
            centerClass
        ]">
            <SpinnerContent :variant="variant" :size="size" :text="text" />
        </div>
    </Transition>
</template>

<script setup>
import { computed, defineComponent, h } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

// ── Spinner interno como sub-componente ──
const SpinnerContent = defineComponent({
    props: {
        variant: { type: String, default: 'spinner' },
        size: { type: String, default: 'md' },
        text: { type: String, default: '' },
        darkForce: { type: Boolean, default: false },
    },
    setup(props) {
        const themeStore = useThemeStore()

        const sizeMap = {
            xs: { box: 'w-4 h-4', dot: 'w-1 h-1', bar: 'h-3', text: 'text-xs', gap: 'gap-2' },
            sm: { box: 'w-6 h-6', dot: 'w-1.5 h-1.5', bar: 'h-4', text: 'text-xs', gap: 'gap-2' },
            md: { box: 'w-10 h-10', dot: 'w-2 h-2', bar: 'h-5', text: 'text-sm', gap: 'gap-3' },
            lg: { box: 'w-16 h-16', dot: 'w-3 h-3', bar: 'h-6', text: 'text-base', gap: 'gap-4' },
            xl: { box: 'w-24 h-24', dot: 'w-4 h-4', bar: 'h-8', text: 'text-lg', gap: 'gap-5' },
        }

        return () => {
            const s = sizeMap[props.size] || sizeMap.md
            const isDark = props.darkForce || themeStore.isDark
            const textColor = isDark ? 'text-gray-400' : 'text-gray-500'
            const primary = isDark ? '#3366CC' : '#2A54A7'

            // ── Variantes de spinner ──
            const variants = {

                // Círculo giratorio
                spinner: h('div', { class: `${s.box} relative` }, [
                    h('div', {
                        class: `absolute inset-0 rounded-full border-2 border-transparent`,
                        style: `border-top-color: ${primary}; border-right-color: ${primary}40; animation: spin 0.7s linear infinite;`
                    }),
                    h('div', {
                        class: `absolute inset-1 rounded-full border-2 border-transparent`,
                        style: `border-bottom-color: ${primary}60; animation: spin 1s linear infinite reverse;`
                    })
                ]),

                // Puntos rebotando
                dots: h('div', { class: `flex items-end ${s.gap}` },
                    [0, 1, 2].map(i =>
                        h('div', {
                            class: `${s.dot} rounded-full bg-primary-500`,
                            style: `animation: dotBounce 0.8s ease-in-out infinite; animation-delay: ${i * 0.15}s`
                        })
                    )
                ),

                // Pulso
                pulse: h('div', {
                    class: `${s.box} rounded-full bg-primary-500/30`,
                    style: `animation: pulsePing 1.2s ease-in-out infinite`
                }, [
                    h('div', { class: `w-full h-full rounded-full bg-primary-500/60`, style: `animation: pulsePing 1.2s ease-in-out infinite; animation-delay: 0.2s` }),
                ]),

                // Barras
                bars: h('div', { class: `flex items-end gap-1` },
                    [0, 1, 2, 3].map(i =>
                        h('div', {
                            class: `w-1.5 ${s.bar} rounded-full bg-primary-500`,
                            style: `animation: barGrow 0.9s ease-in-out infinite; animation-delay: ${i * 0.12}s`
                        })
                    )
                ),

                // Logo Encodex girando
                logo: h('div', {
                    class: `${s.box} rounded-xl flex items-center justify-center`,
                    style: `background: ${primary}22; border: 1px solid ${primary}44; animation: logoPulse 2s ease-in-out infinite`
                }, [
                    h('svg', {
                        class: 'w-1/2 h-1/2',
                        fill: 'none', stroke: primary, viewBox: '0 0 24 24',
                        style: 'animation: spin 2s linear infinite'
                    }, [
                        h('path', {
                            'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '1.5',
                            d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                        })
                    ])
                ]),

                // Skeleton line (para usar inline en texto)
                skeleton: h('div', { class: `flex flex-col gap-2 w-full` }, [
                    h('div', { class: `skeleton-line w-3/4` }),
                    h('div', { class: `skeleton-line w-full` }),
                    h('div', { class: `skeleton-line w-1/2` }),
                ]),
            }

            const spinner = variants[props.variant] || variants.spinner

            if (!props.text) return spinner

            return h('div', { class: `flex flex-col items-center ${s.gap}` }, [
                spinner,
                h('span', { class: `${s.text} font-display font-medium ${textColor}` }, props.text)
            ])
        }
    }
})

// ══ PROPS ══
const props = defineProps({
    /** v-model — muestra u oculta el loading */
    modelValue: { type: Boolean, default: true },

    /**
     * Variante visual
     * 'spinner' | 'dots' | 'pulse' | 'bars' | 'logo' | 'skeleton'
     */
    variant: { type: String, default: 'spinner' },

    /**
     * Tamaño
     * 'xs' | 'sm' | 'md' | 'lg' | 'xl'
     */
    size: { type: String, default: 'md' },

    /** Texto debajo del spinner */
    text: { type: String, default: '' },

    /** Si true, cubre toda la pantalla con Teleport */
    overlay: { type: Boolean, default: false },

    /** Aplica blur al fondo (solo con overlay) */
    blur: { type: Boolean, default: true },

    /** Ocupa el 100% del alto de su contenedor (solo inline) */
    fullHeight: { type: Boolean, default: false },

    /** Centrado: 'center' | 'top' | 'left' */
    center: { type: String, default: 'center' },
})

const centerClass = computed(() => ({
    center: 'loading-center',
    top: 'loading-top',
    left: 'loading-left',
}[props.center] || 'loading-center'))
</script>

<style scoped>
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes dotBounce {

    0%,
    100% {
        transform: translateY(0);
        opacity: 0.4;
    }

    50% {
        transform: translateY(-8px);
        opacity: 1;
    }
}

@keyframes pulsePing {

    0%,
    100% {
        transform: scale(0.8);
        opacity: 0.6;
    }

    50% {
        transform: scale(1.1);
        opacity: 1;
    }
}

@keyframes barGrow {

    0%,
    100% {
        transform: scaleY(0.4);
        opacity: 0.5;
    }

    50% {
        transform: scaleY(1);
        opacity: 1;
    }
}

@keyframes logoPulse {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(51, 102, 204, 0);
    }

    50% {
        box-shadow: 0 0 20px 4px rgba(51, 102, 204, 0.3);
    }
}

@keyframes shimmer {
    0% {
        background-position: 100% 0;
    }

    100% {
        background-position: -100% 0;
    }
}
</style>