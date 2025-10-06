<template>
  <div class="flex flex-wrap gap-2" v-bind="attrs">
    <button
      v-for="item in items"
      :key="itemKey(item)"
      type="button"
      :disabled="item.disabled"
      :class="buttonClasses(item)"
      @click="select(item)"
    >
      <span class="whitespace-nowrap">{{ item.label }}</span>
      <span v-if="item.count !== undefined" :class="countClasses(item)">
        {{ item.count }}
      </span>
    </button>
  </div>
</template>

<script setup>
import { computed, useAttrs } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  modelValue: { type: [String, Number, Object], default: null },
  size: { type: String, default: 'md' },
  allowUnselect: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const attrs = useAttrs()

const baseClasses = computed(() => {
  const sizeMap = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  }
  return [
    'inline-flex items-center gap-2 rounded-full border transition font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-60',
    sizeMap[props.size] ?? sizeMap.md,
  ].join(' ')
})

const itemKey = (item) => item?.value ?? item?.id ?? item?.label ?? String(item)

const isActive = (item) => {
  const value = item?.value ?? item
  if (value === undefined || value === null) return props.modelValue === value
  return props.modelValue === value
}

const buttonClasses = (item) => {
  const activeClasses = 'bg-primary text-white border-primary shadow-floating'
  const inactiveClasses = 'bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-100'
  return [
    baseClasses.value,
    isActive(item) ? activeClasses : inactiveClasses,
  ].join(' ')
}

const countClasses = (item) => {
  const activeClasses = 'bg-white/20 text-white'
  const inactiveClasses = 'bg-neutral-100 text-neutral-500'
  return [
    'inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide',
    isActive(item) ? activeClasses : inactiveClasses,
  ].join(' ')
}

const select = (item) => {
  if (item?.disabled) return
  const value = item?.value ?? item
  if (props.allowUnselect && isActive(item)) {
    emit('update:modelValue', null)
  } else {
    emit('update:modelValue', value)
  }
}
</script>
