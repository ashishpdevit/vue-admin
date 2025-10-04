<template>
  <div class="border border-neutral-100 rounded-3xl overflow-hidden">
    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-neutral-100/80 border-b border-neutral-100 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          <th v-if="selectable" class="px-4 py-4 w-12">
            <input type="checkbox" :checked="allSelected" @change="toggleAll" class="h-4 w-4 rounded border-neutral-300" />
          </th>
          <th
            v-for="column in columnsToRender"
            :key="column.key"
            class="px-4 py-4 text-left whitespace-nowrap text-[11px] tracking-[0.3em]"
            :style="column.width ? { width: column.width } : undefined"
          >
            {{ column.label }}
          </th>
          <th v-if="hasActionsSlot" class="px-4 py-4 text-center text-[11px] tracking-[0.3em]">Actions</th>
        </tr>
      </thead>
      <tbody v-if="loading">
        <tr>
          <td :colspan="columnSpan" class="px-6 py-10 text-center text-sm text-neutral-500">
            <slot name="loading">
              <span class="animate-pulse">Loading...</span>
            </slot>
          </td>
        </tr>
      </tbody>
      <tbody v-else-if="!rows.length">
        <tr>
          <td :colspan="columnSpan" class="px-6 py-14 text-center text-sm text-neutral-500">
            <slot name="empty">
              {{ emptyMessage }}
            </slot>
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr
          v-for="row in rows"
          :key="rowKeyFn(row)"
          class="border-b border-neutral-100 last:border-b-0 text-sm text-neutral-600 transition hover:bg-primary-light/40"
        >
          <td v-if="selectable" class="px-4 py-4">
            <input
              type="checkbox"
              :checked="selectedSet.has(rowKeyFn(row))"
              @change="() => toggleRow(row)"
              class="h-4 w-4 rounded border-neutral-300"
            />
          </td>
          <td
            v-for="column in columnsToRender"
            :key="column.key"
            class="px-4 py-4 align-middle"
          >
            <slot :name="`cell-${column.key}`" :value="row[column.key]" :row="row" :column="column">
              {{ row[column.key] ?? '--' }}
            </slot>
          </td>
          <td v-if="hasActionsSlot" class="px-4 py-4 text-center">
            <slot name="actions" :row="row" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed, useSlots } from 'vue'

const props = defineProps({
  columns: { type: Array, default: undefined },
  headers: { type: Array, default: undefined },
  keys: { type: Array, default: undefined },
  rows: { type: Array, default: () => [] },
  rowKey: { type: [String, Function], default: 'id' },
  selectable: { type: Boolean, default: false },
  modelValue: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  emptyMessage: { type: String, default: 'No records found' },
})

const emit = defineEmits(['update:modelValue'])
const slots = useSlots()

const hasActionsSlot = computed(() => Boolean(slots.actions))

const columnsToRender = computed(() => {
  if (props.columns?.length) {
    return props.columns.map((column) => ({
      key: column.key ?? column.field,
      label: column.label ?? column.title ?? column.key ?? '',
      width: column.width,
    }))
  }

  if (props.headers?.length) {
    return props.headers.map((label, index) => ({
      key: String(props.keys?.[index] ?? index),
      label,
    }))
  }

  return []
})

const columnSpan = computed(() => columnsToRender.value.length + (props.selectable ? 1 : 0) + (hasActionsSlot.value ? 1 : 0))

const rowKeyFn = (row) => (typeof props.rowKey === 'function' ? props.rowKey(row) : row?.[props.rowKey]) ?? row

const selectedSet = computed(() => new Set(props.modelValue ?? []))

const allSelected = computed(
  () => props.rows.length > 0 && props.rows.every((row) => selectedSet.value.has(rowKeyFn(row)))
)

const toggleAll = (event) => {
  if (event.target.checked) {
    emit(
      'update:modelValue',
      props.rows.map((row) => rowKeyFn(row))
    )
  } else {
    emit('update:modelValue', [])
  }
}

const toggleRow = (row) => {
  const key = rowKeyFn(row)
  const next = new Set(selectedSet.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  emit('update:modelValue', Array.from(next))
}
</script>
