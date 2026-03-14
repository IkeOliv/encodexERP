<template>
    <div ref="triggerRef" class="tooltip-trigger" @mouseenter="onShow" @mouseleave="onHide" @focus="onShow"
        @blur="onHide">
        <slot />

        <Teleport to="body">
            <Transition name="tooltip-fade">
                <div v-if="visible" ref="tooltipRef" class="tooltip-box" :style="tooltipStyle" role="tooltip">
                    {{ text }}
                    <!-- Flechita -->
                    <span class="tooltip-arrow" :style="arrowStyle" />
                </div>
            </Transition>
        </Teleport>
    </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
    /** Texto del tooltip */
    text: { type: String, required: true },

    /**
     * Posición preferida
     * 'top' | 'bottom' | 'left' | 'right'
     */
    position: { type: String, default: 'top' },

    /** Delay en ms antes de mostrarse */
    delay: { type: Number, default: 120 },

    /** Offset en px desde el elemento trigger */
    offset: { type: Number, default: 8 },
})

// ══ REFS ══
const triggerRef = ref(null)
const tooltipRef = ref(null)
const visible = ref(false)
const coords = ref({ top: 0, left: 0 })
const resolvedPos = ref(props.position)  // posición final tras flip
let showTimer = null

// ══ COMPUTED STYLES ══
const tooltipStyle = computed(() => ({
    position: 'fixed',
    top: coords.value.top + 'px',
    left: coords.value.left + 'px',
    zIndex: 9999,
}))

// La flechita apunta en la dirección contraria a la posición del tooltip
const arrowStyle = computed(() => {
    const pos = resolvedPos.value
    const map = {
        top: { bottom: '-5px', left: '50%', transform: 'translateX(-50%) rotate(45deg)' },
        bottom: { top: '-5px', left: '50%', transform: 'translateX(-50%) rotate(45deg)' },
        left: { right: '-5px', top: '50%', transform: 'translateY(-50%) rotate(45deg)' },
        right: { left: '-5px', top: '50%', transform: 'translateY(-50%) rotate(45deg)' },
    }
    return map[pos] || map.top
})

// ══ METHODS ══
function onShow() {
    clearTimeout(showTimer)
    showTimer = setTimeout(async () => {
        visible.value = true
        await nextTick()
        calculatePosition()
    }, props.delay)
}

function onHide() {
    clearTimeout(showTimer)
    visible.value = false
}

function calculatePosition() {
    if (!triggerRef.value || !tooltipRef.value) return

    const trigger = triggerRef.value.getBoundingClientRect()
    const tooltip = tooltipRef.value.getBoundingClientRect()
    const gap = props.offset
    const vw = window.innerWidth
    const vh = window.innerHeight

    let pos = props.position
    let top = 0
    let left = 0

    // ── Calcular posición base ──
    const positions = {
        top: {
            top: trigger.top - tooltip.height - gap,
            left: trigger.left + trigger.width / 2 - tooltip.width / 2,
        },
        bottom: {
            top: trigger.bottom + gap,
            left: trigger.left + trigger.width / 2 - tooltip.width / 2,
        },
        left: {
            top: trigger.top + trigger.height / 2 - tooltip.height / 2,
            left: trigger.left - tooltip.width - gap,
        },
        right: {
            top: trigger.top + trigger.height / 2 - tooltip.height / 2,
            left: trigger.right + gap,
        },
    }

    // ── Flip automático si sale de la pantalla ──
    const flipMap = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }

    const preferred = positions[pos]

    const outTop = preferred.top < 8
    const outBottom = preferred.top + tooltip.height > vh - 8
    const outLeft = preferred.left < 8
    const outRight = preferred.left + tooltip.width > vw - 8

    if ((pos === 'top' && outTop) ||
        (pos === 'bottom' && outBottom) ||
        (pos === 'left' && outLeft) ||
        (pos === 'right' && outRight)) {
        pos = flipMap[pos]
    }

    resolvedPos.value = pos

    top = positions[pos].top
    left = positions[pos].left

    // ── Clamp dentro de la pantalla ──
    top = Math.max(8, Math.min(top, vh - tooltip.height - 8))
    left = Math.max(8, Math.min(left, vw - tooltip.width - 8))

    coords.value = { top, left }
}
</script>

<style scoped>

</style>