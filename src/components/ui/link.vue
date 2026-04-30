<template>
    <button class="detail-link font-display font-semibold text-sm"
        :class="themeStore.isDark ? 'text-white' : 'text-primary-900'" @click="emit('click')">
        {{ props.label }}
        <Icon name="ExternalLink" class="detail-icon" />
    </button>
</template>

<script setup>
import Icon from '../Icon.vue';
import { useThemeStore } from '@/stores/themeStore';

const themeStore = useThemeStore();

const props = defineProps({
    label: { type: String, default: '' }
});

const emit = defineEmits(['click']);
</script>

<style scoped>
.detail-link {
    @apply border-b border-b-primary-200 p-0.5 bg-transparent  ;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    transition: border-color 0.2s ease, color 0.2s ease;
}

.detail-link:hover {
    @apply border-b-primary-500 text-primary-500 ;
}

.detail-icon {
    width: 12px;
    height: 12px;
    opacity: 0.45;
    transition: opacity 0.2s;
}

.detail-link:hover .detail-icon {
    opacity: 0.9;
}
</style>