import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductosView from '../views/ProductosView.vue'

const routes = [
  { path: '/', 
    name: 'home', 
    component: HomeView 
  },
  { path: '/productos', 
    name: 'productos', 
    component: ProductosView 
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
