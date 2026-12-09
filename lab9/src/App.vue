<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useTheme } from './useTheme'
import { useUserStore } from './stores/user'
import ThemeToggle from './components/ThemeToggle.vue'

const dark = useTheme()
const user = useUserStore()
const router = useRouter()
async function logout() {
  user.logout()
  await router.replace({ name: 'login' })
}
</script>

<template>
  <div class="shell">
    <header class="masthead">
      <RouterLink
        class="brand"
        :to="{ name: user.isSignedIn ? 'todos' : 'login' }"
      >
        <span class="mark" aria-hidden="true">✓</span> Список задач
      </RouterLink>
      <nav class="profile-nav" aria-label="Страницы">
        <RouterLink v-if="user.isSignedIn" :to="{ name: 'todos' }"
          >Задачи</RouterLink
        >
        <RouterLink :to="{ name: 'about' }">О приложении</RouterLink>
        <ThemeToggle :dark="dark" @toggle="dark = !dark" />
        <button
          v-if="user.isSignedIn"
          class="button secondary"
          type="button"
          @click="logout"
        >
          Выйти
        </button>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>
