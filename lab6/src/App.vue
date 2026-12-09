<script setup>
import { ref, watch } from 'vue';
import { readStorage, saveStorage } from './storage';
import { useTheme } from './useTheme';
import TodoWorkspace from './components/TodoWorkspace.vue';
import ThemeToggle from './components/ThemeToggle.vue';
const dark = useTheme();
const key = 'web-labs.todo6';
const tasks = ref(readStorage(key, [
    { id: 'notes', title: 'Разобрать конспект по веб-разработке', done: false },
    { id: 'layout', title: 'Проверить макет на телефоне', done: false },
    { id: 'setup', title: 'Подготовить рабочую папку', done: true }
]));
watch(tasks, (next) => saveStorage(key, next), { deep: true });
function add(title) {
    tasks.value.push({ id: crypto.randomUUID(), title, done: false });
}
function rename(id, title) {
    const task = tasks.value.find(item => item.id === id);
    if (task)
        task.title = title;
}
function toggle(id) {
    const task = tasks.value.find(item => item.id === id);
    if (task)
        task.done = !task.done;
}
function remove(id) {
    tasks.value = tasks.value.filter(item => item.id !== id);
}
</script>

<template>

  <main class="shell">
    <header class="masthead">
      <a class="brand" href="./"><span class="mark" aria-hidden="true">✓</span> Список задач</a>
      <ThemeToggle :dark="dark" @toggle="dark = !dark" />
    </header>
    <TodoWorkspace :items="tasks" @add="add" @rename="rename" @toggle="toggle" @remove="remove" />
  </main>
</template>
