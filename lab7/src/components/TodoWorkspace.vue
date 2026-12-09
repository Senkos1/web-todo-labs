<script setup>
import { computed, nextTick, ref } from 'vue';
import SearchBar from './SearchBar.vue';
import TodoList from './TodoList.vue';
import AddTodoModal from './AddTodoModal.vue';
const props = defineProps({ items: { type: Array, required: true } });
const emit = defineEmits({
    add: (title) => title.length > 0,
    rename: (id, title) => id.length > 0 && title.length > 0,
    toggle: (id) => id.length > 0,
    remove: (id) => id.length > 0
});
const query = ref('');
const editing = ref(null);
const modalOpen = ref(false);
const addButton = ref(null);
let opener = null;
const normalized = computed(() => query.value.trim().toLocaleLowerCase('ru'));
const visible = computed(() => props.items.filter(task => task.title.toLocaleLowerCase('ru').includes(normalized.value)));
const pending = computed(() => visible.value.filter(task => !task.done));
const completed = computed(() => visible.value.filter(task => task.done));
const totalDone = computed(() => props.items.filter(task => task.done).length);
function open(item = null) {
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    editing.value = item;
    modalOpen.value = true;
}
async function close() {
    modalOpen.value = false;
    await nextTick();
    if (opener?.isConnected)
        opener.focus();
    else
        addButton.value?.focus();
}
function save(title) {
    if (!title.toLocaleLowerCase('ru').includes(normalized.value))
        query.value = '';
    if (editing.value)
        emit('rename', editing.value.id, title);
    else
        emit('add', title);
    void close();
}
</script>

<template>

  <section class="intro">
    <h1>План на день</h1>
    <p class="muted" aria-live="polite">В работе: {{ items.length - totalDone }} · Выполнено: {{ totalDone }}</p>
  </section>
  <div class="toolbar">
    <SearchBar :value="query" @search="query = $event" />
    <button ref="addButton" class="button primary" type="button" @click="open()">＋ Новая задача</button>
  </div>
  <TodoList name="В работе" :items="pending" :empty-text="normalized ? 'Совпадений нет.' : 'Задач в работе нет.'"
    @toggle="emit('toggle', $event)" @edit="open" @remove="emit('remove', $event)" />
  <TodoList name="Выполнено" :items="completed" :empty-text="normalized ? 'Совпадений нет.' : 'Выполненных задач пока нет.'"
    @toggle="emit('toggle', $event)" @edit="open" @remove="emit('remove', $event)" />
  <AddTodoModal v-if="modalOpen" :initial="editing?.title" :editing="editing !== null"
    @save="save" @close="close" />
</template>
