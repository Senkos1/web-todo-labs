import { defineStore } from 'pinia'
import type { Todo } from '../types'

export const useTodoStore = defineStore('todos', {
  state: () => ({ records: {} as Record<string, Todo[]> }),
  getters: {
    forUser:
      (state) =>
      (email: string): Todo[] =>
        state.records[email] ?? []
  },
  actions: {
    add(email: string, title: string) {
      const tasks = this.records[email] ?? []
      this.records[email] = [
        ...tasks,
        { id: crypto.randomUUID(), title, done: false }
      ]
    },
    rename(email: string, id: string, title: string) {
      const task = this.records[email]?.find((item) => item.id === id)
      if (task) task.title = title
    },
    toggle(email: string, id: string) {
      const task = this.records[email]?.find((item) => item.id === id)
      if (task) task.done = !task.done
    },
    remove(email: string, id: string) {
      if (this.records[email])
        this.records[email] = this.records[email].filter(
          (item) => item.id !== id
        )
    }
  },
  persist: { key: 'web-labs.todo-accounts-items' }
})
