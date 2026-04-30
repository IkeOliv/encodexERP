<template>
    <div class="w-8 h-8 bg-primary-300/10 border border-primary-500 text-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs">
        {{ props.text.charAt(0) }}
    </div>
</template>

<script setup>
const props = defineProps({
    text: {
        type: String,
        default: 'Avatar'
    }
});

</script>
