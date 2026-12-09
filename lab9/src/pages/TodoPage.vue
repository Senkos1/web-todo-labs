<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '../stores/user'
import { useTodoStore } from '../stores/todos'
import TodoWorkspace from '../components/TodoWorkspace.vue'

const user = useUserStore()
const store = useTodoStore()
const items = computed(() => (user.email ? store.forUser(user.email) : []))
function add(title: string) {
  if (user.email) store.add(user.email, title)
}
function rename(id: string, title: string) {
  if (user.email) store.rename(user.email, id, title)
}
function toggle(id: string) {
  if (user.email) store.toggle(user.email, id)
}
function remove(id: string) {
  if (user.email) store.remove(user.email, id)
}
</script>

<template>
  <TodoWorkspace
    :items="items"
    @add="add"
    @rename="rename"
    @toggle="toggle"
    @remove="remove"
  />
</template>
