<template>
  <button
    :type="type"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-60',
      variantClasses
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const variantClasses = computed(() => {
  const classes = {
    primary:
      'bg-primary text-white shadow-floating hover:bg-primary-dark focus:ring-offset-2 focus:ring-offset-white',
    outline:
      'border border-neutral-200 bg-white text-neutral-600 hover:border-primary hover:text-primary focus:ring-offset-2 focus:ring-offset-white',
    ghost:
      'bg-transparent text-neutral-600 hover:bg-neutral-100',
  }
  return classes[props.variant] ?? classes.primary
})
</script>
