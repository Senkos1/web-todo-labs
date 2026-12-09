<script setup lang="ts">
defineProps({ value: { type: String, required: true } })
const emit = defineEmits({
  search: (value: string) => typeof value === 'string'
})
function update(event: Event) {
  if (event.target instanceof HTMLInputElement)
    emit('search', event.target.value)
}
</script>

<template>
  <label class="sr-only" for="search">Поиск по названию</label>
  <input
    id="search"
    class="field"
    type="search"
    placeholder="Поиск по названию"
    :value="value"
    @input="update"
  />
</template>
