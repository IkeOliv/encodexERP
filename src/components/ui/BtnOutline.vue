<template>
    <button class="btn-ghost text-sm flex items-center gap-2">
        <icon :name="props.icon" :size="16" />
        {{ props.text }}
    </button>
</template>

<script setup>
import icon from '../Icon.vue';


const props = defineProps({
    text: {
        default: 'Soy un boton',    
        type: String,
    },
    icon:{
        default: '',
        type: String,
    },
});

</script>

<style lang="scss" scoped></style>