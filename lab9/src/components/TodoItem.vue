<script setup lang="ts">
import type { PropType } from 'vue'
import type { Todo } from '../types'

defineProps({ todo: { type: Object as PropType<Todo>, required: true } })
const emit = defineEmits({
  toggle: (id: string) => id.length > 0,
  edit: (todo: Todo) => todo.id.length > 0,
  remove: (id: string) => id.length > 0
})
</script>

<template>
  <li class="task" :data-done="todo.done">
    <label class="task-label">
      <input
        class="checkbox"
        type="checkbox"
        :checked="todo.done"
        @change="emit('toggle', todo.id)"
      />
      <span class="task-name">{{ todo.title }}</span>
    </label>
    <div class="task-actions">
      <button
        class="button secondary"
        type="button"
        @click="emit('edit', todo)"
      >
        Изменить
      </button>
      <button
        class="button danger"
        type="button"
        @click="emit('remove', todo.id)"
      >
        Удалить
      </button>
    </div>
  </li>
</template>
