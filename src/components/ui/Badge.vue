<template>
  <span :class="['badge-pill', toneClass]">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  color: { type: String, default: 'neutral' },
})

const toneClass = computed(() => {
  const palette = {
    primary: 'bg-primary-light text-primary-dark',
    success: 'bg-success-light text-success-dark',
    warning: 'bg-warning-light text-warning-dark',
    info: 'bg-info-light text-info-dark',
    danger: 'bg-danger-light text-danger-dark',
    neutral: 'bg-neutral-100 text-neutral-600',
  }

  const legacyMap = {
    green: 'success',
    red: 'danger',
    gray: 'neutral',
  }

  const key = legacyMap[props.color] ?? props.color
  return palette[key] ?? palette.neutral
})
</script>

