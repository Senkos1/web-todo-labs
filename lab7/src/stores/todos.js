import { defineStore } from 'pinia';
export const useTodoStore = defineStore('todos', {
    state: () => ({ records: {} }),
    getters: {
        forUser: (state) => (email) => state.records[email] ?? []
    },
    actions: {
        add(email, title) {
            const tasks = this.records[email] ?? [];
            this.records[email] = [...tasks, { id: crypto.randomUUID(), title, done: false }];
        },
        rename(email, id, title) {
            const task = this.records[email]?.find(item => item.id === id);
            if (task)
                task.title = title;
        },
        toggle(email, id) {
            const task = this.records[email]?.find(item => item.id === id);
            if (task)
                task.done = !task.done;
        },
        remove(email, id) {
            if (this.records[email])
                this.records[email] = this.records[email].filter(item => item.id !== id);
        }
    },
    persist: { key: 'web-labs.todo-accounts-items' }
});
