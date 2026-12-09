<script setup>
import TodoItem from './TodoItem.vue';
defineProps({
    name: { type: String, required: true },
    items: { type: Array, required: true },
    emptyText: { type: String, required: true }
});
const emit = defineEmits({
    toggle: (id) => id.length > 0,
    edit: (todo) => todo.id.length > 0,
    remove: (id) => id.length > 0
});
</script>

<template>

  <section class="task-group" :aria-label="name">
    <h2>{{ name }}</h2>
    <ul v-if="items.length" class="tasks">
      <TodoItem v-for="item in items" :key="item.id" :todo="item"
        @toggle="emit('toggle', $event)" @edit="emit('edit', $event)" @remove="emit('remove', $event)" />
    </ul>
    <p v-else class="muted empty">{{ emptyText }}</p>
  </section>
</template>
