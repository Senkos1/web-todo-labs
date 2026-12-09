<script setup lang="ts">
defineProps({ dark: Boolean })
const emit = defineEmits(['toggle'])
</script>

<template>
  <button
    class="button secondary"
    type="button"
    :aria-pressed="dark"
    @click="emit('toggle')"
  >
    Тёмная тема
  </button>
</template>
