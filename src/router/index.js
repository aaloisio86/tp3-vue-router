import { createRouter, createWebHistory } from 'vue-router'
import Formulario from '../components/Formulario.vue'
import Usuarios from '../components/Usuarios.vue'

const routes = [
  { path: '/', component: Formulario },
  { path: '/usuarios', component: Usuarios }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
