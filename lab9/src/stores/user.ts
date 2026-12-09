import { defineStore } from 'pinia'

interface Account {
  email: string
  salt: number[]
  hash: string
}

function normalize(email: string): string {
  return email.trim().toLowerCase()
}

async function passwordHash(
  password: string,
  salt: Uint8Array<ArrayBuffer>
): Promise<string> {
  const bytes = new TextEncoder().encode(password)
  const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, [
    'deriveBits'
  ])
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations: 210000
    },
    key,
    256
  )
  return Array.from(new Uint8Array(bits), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('')
}

export const useUserStore = defineStore('user', {
  state: () => ({ accounts: [] as Account[], email: null as string | null }),
  getters: {
    isSignedIn: (state) =>
      state.accounts.some((account) => account.email === state.email)
  },
  actions: {
    async register(rawEmail: string, password: string) {
      const email = normalize(rawEmail)
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new Error('Проверьте адрес электронной почты.')
      if (password.length < 8) throw new Error('Введите не менее 8 символов.')
      if (this.accounts.some((account) => account.email === email))
        throw new Error('Этот email уже зарегистрирован.')
      const salt = crypto.getRandomValues(new Uint8Array(16))
      const hash = await passwordHash(password, salt)
      if (this.accounts.some((account) => account.email === email))
        throw new Error('Этот email уже зарегистрирован.')
      this.accounts.push({ email, salt: Array.from(salt), hash })
      this.email = email
    },
    async login(rawEmail: string, password: string) {
      const email = normalize(rawEmail)
      const account = this.accounts.find(
        (candidate) => candidate.email === email
      )
      if (
        !account ||
        (await passwordHash(password, Uint8Array.from(account.salt))) !==
          account.hash
      ) {
        throw new Error('Неверный email или пароль.')
      }
      this.email = email
    },
    logout() {
      this.email = null
    }
  },
  persist: { key: 'web-labs.todo-accounts-user' }
})
