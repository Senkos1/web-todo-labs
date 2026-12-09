<script setup lang="ts">
import { onMounted, ref } from 'vue'

const props = defineProps({
  initial: { type: String, default: '' },
  editing: Boolean
})
const emit = defineEmits({
  save: (name: string) => name.trim().length > 0,
  close: null
})
const title = ref(props.initial)
const dialog = ref<HTMLDialogElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const error = ref('')
onMounted(() => {
  dialog.value?.showModal()
  input.value?.select()
})
function submit() {
  const value = title.value.trim()
  if (!value) {
    error.value = 'Введите название задачи.'
    input.value?.focus()
    return
  }
  emit('save', value)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    aria-labelledby="modal-heading"
    @click.self="emit('close')"
    @cancel.prevent="emit('close')"
  >
    <form class="editor" @submit.prevent="submit">
      <h2 id="modal-heading">
        {{ editing ? 'Изменить задачу' : 'Новая задача' }}
      </h2>
      <label for="todo-title">Название</label>
      <input
        id="todo-title"
        ref="input"
        v-model="title"
        class="field"
        required
        maxlength="120"
        :aria-invalid="Boolean(error)"
        autofocus
        @input="error = ''"
      />
      <p v-if="error" role="alert">{{ error }}</p>
      <div class="task-actions">
        <button class="button secondary" type="button" @click="emit('close')">
          Отмена
        </button>
        <button class="button primary" type="submit">Сохранить</button>
      </div>
    </form>
  </dialog>
</template>
