<script setup>
defineProps({ value: { type: String, required: true } });
const emit = defineEmits({ search: (value) => typeof value === 'string' });
function update(event) {
    if (event.target instanceof HTMLInputElement)
        emit('search', event.target.value);
}
</script>

<template>

  <label class="sr-only" for="search">Поиск по названию</label>
  <input id="search" class="field" type="search" placeholder="Поиск по названию" :value="value" @input="update">
</template>
