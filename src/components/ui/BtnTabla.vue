<template>
    <Tooltip :text="tooltip" :position="tooltipPosition">
        <div class="p-1.5 rounded-lg transition-colors cursor-pointer"
            :class="themeStore.isDark ? typeClasses.black : typeClasses.white">
            <Icon :name="props.icon" size="20" />
        </div>
    </Tooltip>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/themeStore'
import Icon from '../Icon.vue'
import Tooltip from './Tooltip.vue'

const themeStore = useThemeStore()

const props = defineProps({
    icon: { default: '', type: String },
    type: { default: 'olive', type: String },
    tooltip: { default: 'bottom', type: String, },
    tooltipPosition: { default: 'top', type: String, },
})

const types = {
    red: {
        white: 'text-red-500 hover:text-red-400 hover:bg-red-900/30',
        black: 'text-red-400 hover:text-red-600 hover:bg-red-50'
    },
    orange: {
        white: 'text-orange-500 hover:text-orange-400 hover:bg-orange-900/20',
        black: 'text-orange-400 hover:text-orange-600 hover:bg-orange-50'
    },
    amber: {
        white: 'text-amber-500 hover:text-amber-400 hover:bg-amber-900/20',
        black: 'text-amber-500 hover:text-amber-400 hover:bg-amber-50'
    },
    yellow: {
        white: 'text-yellow-500 hover:text-yellow-400 hover:bg-yellow-900/30',
        black: 'text-yellow-400 hover:text-yellow-600 hover:bg-yellow-50'
    },
    lime: {
        white: 'text-lime-500 hover:text-lime-400 hover:bg-lime-900/20',
        black: 'text-lime-400 hover:text-lime-600 hover:bg-lime-50'
    },
    green: {
        white: 'text-green-500 hover:text-green-400 hover:bg-green-900/20',
        black: 'text-green-500 hover:text-green-400 hover:bg-green-50'
    },
    emerald: {
        white: 'text-emerald-500 hover:text-emerald-400 hover:bg-emerald-900/30',
        black: 'text-emerald-400 hover:text-emerald-600 hover:bg-emerald-50'
    },
    teal: {
        white: 'text-teal-500 hover:text-teal-400 hover:bg-teal-900/20',
        black: 'text-teal-400 hover:text-teal-600 hover:bg-teal-50'
    },
    cyan: {
        white: 'text-cyan-500 hover:text-cyan-400 hover:bg-cyan-900/20',
        black: 'text-cyan-500 hover:text-cyan-400 hover:bg-cyan-50'
    },
    sky: {
        white: 'text-sky-500 hover:text-sky-400 hover:bg-sky-900/30',
        black: 'text-sky-400 hover:text-sky-600 hover:bg-sky-50'
    },
    blue: {
        white: 'text-blue-500 hover:text-blue-400 hover:bg-blue-900/20',
        black: 'text-blue-400 hover:text-blue-600 hover:bg-blue-50'
    },
    indigo: {
        white: 'text-indigo-500 hover:text-indigo-400 hover:bg-indigo-900/20',
        black: 'text-indigo-500 hover:text-indigo-400 hover:bg-indigo-50'
    },
    violet: {
        white: 'text-violet-500 hover:text-violet-400 hover:bg-violet-900/20',
        black: 'text-violet-500 hover:text-violet-400 hover:bg-violet-50'
    },
    purple: {
        white: 'text-purple-500 hover:text-purple-400 hover:bg-purple-900/20',
        black: 'text-purple-500 hover:text-purple-400 hover:bg-purple-50'
    },
    fuchsia: {
        white: 'text-fuchsia-500 hover:text-fuchsia-400 hover:bg-fuchsia-900/20',
        black: 'text-fuchsia-500 hover:text-fuchsia-400 hover:bg-fuchsia-50'
    },
    pink: {
        white: 'text-pink-500 hover:text-pink-400 hover:bg-pink-900/20',
        black: 'text-pink-500 hover:text-pink-400 hover:bg-pink-50'
    },
    rose: {
        white: 'text-rose-500 hover:text-rose-400 hover:bg-rose-900/20',
        black: 'text-rose-500 hover:text-rose-400 hover:bg-rose-50'
    },
    slate: {
        white: 'text-slate-500 hover:text-slate-400 hover:bg-slate-900/20',
        black: 'text-slate-500 hover:text-slate-400 hover:bg-slate-50'
    },
    mauve: {
        white: 'text-mauve-500 hover:text-mauve-400 hover:bg-mauve-900/20',
        black: 'text-mauve-500 hover:text-mauve-400 hover:bg-mauve-50'
    },
    olive: {
        white: 'text-olive-500 hover:text-olive-400 hover:bg-olive-900/20',
        black: 'text-olive-500 hover:text-olive-400 hover:bg-olive-50'
    },
}

const typeClasses = computed(() => types[props.type] ?? types.blue)
</script>