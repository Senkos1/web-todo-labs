import { createRouter, createWebHashHistory } from 'vue-router'
import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import TodoPage from '../pages/TodoPage.vue'
import AboutPage from '../pages/AboutPage.vue'
import { useUserStore } from '../stores/user'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: { name: 'todos' } },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: { guest: true }
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
      meta: { guest: true }
    },
    {
      path: '/todos',
      name: 'todos',
      component: TodoPage,
      meta: { requiresAccount: true }
    },
    { path: '/about', name: 'about', component: AboutPage },
    { path: '/:pathMatch(.*)*', redirect: { name: 'todos' } }
  ]
})

router.beforeEach((to) => {
  const user = useUserStore()
  if (to.meta.requiresAccount && !user.isSignedIn) return { name: 'login' }
  if (to.meta.guest && user.isSignedIn) return { name: 'todos' }
})

export default router
