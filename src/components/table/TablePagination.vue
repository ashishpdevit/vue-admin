<template>
  <div class="mt-6 flex flex-col gap-4 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex items-center gap-3">
      <span class="uppercase tracking-[0.3em] text-[11px]">Rows</span>
      <select
        class="rounded-2xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 focus:border-primary focus:outline-none"
        :value="pageSize"
        @change="onPageSizeChange"
      >
        <option v-for="option in pageSizeOptions" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>
    <div class="flex items-center justify-between gap-4 sm:justify-end">
      <span class="text-neutral-400">{{ rangeLabel }}</span>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="grid h-9 w-9 place-items-center rounded-2xl border border-neutral-200 text-neutral-500 transition hover:border-primary hover:text-primary disabled:opacity-40"
          :disabled="page <= 1"
          @click="updatePage(page - 1)"
        >
          <i class="fa-solid fa-chevron-left text-xs"></i>
        </button>
        <span class="text-neutral-700">{{ page }}</span>
        <button
          type="button"
          class="grid h-9 w-9 place-items-center rounded-2xl border border-neutral-200 text-neutral-500 transition hover:border-primary hover:text-primary disabled:opacity-40"
          :disabled="page >= pageCount"
          @click="updatePage(page + 1)"
        >
          <i class="fa-solid fa-chevron-right text-xs"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 },
  total: { type: Number, default: 0 },
  pageSizeOptions: {
    type: Array,
    default: () => [10, 20, 50, 100],
  },
})

const emit = defineEmits(['update:page', 'update:pageSize'])

const pageCount = computed(() => {
  const value = Math.ceil(props.total / props.pageSize)
  return Number.isFinite(value) && value > 0 ? value : 1
})

const rangeLabel = computed(() => {
  if (!props.total) return '0 of 0'
  const start = (props.page - 1) * props.pageSize + 1
  const end = Math.min(props.total, props.page * props.pageSize)
  return `${start} - ${end} of ${props.total}`
})

const updatePage = (value) => {
  emit('update:page', Math.min(Math.max(1, value), pageCount.value))
}

const onPageSizeChange = (event) => {
  const nextSize = Number.parseInt(event.target.value, 10)
  emit('update:pageSize', nextSize)
}
</script>
