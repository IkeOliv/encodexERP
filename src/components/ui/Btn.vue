<template>
    <button class="btn-primary text-sm flex items-center gap-1">
        <icon :name="props.icon" :size="16"/>
        {{ props.text  }}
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

<style scoped>
</style>