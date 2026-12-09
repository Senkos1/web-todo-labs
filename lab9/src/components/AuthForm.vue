<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const props = defineProps({ registration: Boolean })
const account = useUserStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const confirmation = ref('')
const error = ref('')
const busy = ref(false)

async function submit() {
  if (busy.value) return
  error.value = ''
  if (props.registration && password.value !== confirmation.value) {
    error.value = 'Пароли должны совпадать.'
    return
  }
  busy.value = true
  try {
    if (props.registration) await account.register(email.value, password.value)
    else await account.login(email.value, password.value)
    await router.replace({ name: 'todos' })
  } catch (problem) {
    error.value =
      problem instanceof Error ? problem.message : 'Операция не выполнена.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="auth" @submit.prevent="submit">
    <h1>{{ registration ? 'Регистрация' : 'Вход' }}</h1>
    <p class="muted">
      Учебная демоверсия. Используйте вымышленные данные. Профиль хранится в
      этом браузере.
    </p>
    <label for="email">Электронная почта</label>
    <input
      id="email"
      v-model.trim="email"
      class="field"
      type="email"
      autocomplete="username"
      maxlength="254"
      required
      :disabled="busy"
    />
    <label for="password">Пароль</label>
    <input
      id="password"
      v-model="password"
      class="field"
      type="password"
      :autocomplete="registration ? 'new-password' : 'current-password'"
      :minlength="registration ? 8 : undefined"
      maxlength="128"
      required
      :disabled="busy"
    />
    <template v-if="registration">
      <label for="confirmation">Повторите пароль</label>
      <input
        id="confirmation"
        v-model="confirmation"
        class="field"
        type="password"
        autocomplete="new-password"
        maxlength="128"
        required
        :disabled="busy"
      />
    </template>
    <p v-if="error" class="danger" role="alert">{{ error }}</p>
    <button class="button primary" type="submit" :disabled="busy">
      {{ busy ? 'Подождите…' : registration ? 'Зарегистрироваться' : 'Войти' }}
    </button>
    <RouterLink :to="{ name: registration ? 'login' : 'register' }">
      {{ registration ? 'Уже есть профиль? Войти' : 'Создать профиль' }}
    </RouterLink>
  </form>
</template>
