import { createRouter, createWebHistory } from 'vue-router';

// Vistas principales
import LoginView from '../views/LoginView.vue';
import RegistroView from '../views/RegistroView.vue';
import ForgotPasswordView from '../views/Recordar.vue'; // archivo se llama Recordar.vue
import DashboardView from '../views/DashboardView.vue';
import ProductoNuevoView from '../views/ProductoNuevoView.vue'; // nueva vista de registro de productos
// import UpdateProductoView from '../views/UpdateProductoView'; // nueva vista de registro de productos
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';

const routes = [
  {
    path: '/',
    name: 'login',
    component: LoginView
  },
  {
    path: '/register',
    name: 'register',
    component: RegistroView
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: ForgotPasswordView
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView
  },
  {
    path: '/producto-nuevo',
    name: 'producto-nuevo',
    component: ProductoNuevoView
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

export default router;