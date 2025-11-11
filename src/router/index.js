import { createRouter, createWebHistory } from 'vue-router';

// Vistas principales
import LoginView from '../views/LoginView.vue';
import RegistroView from '../views/RegistroView.vue';
import ForgotPasswordView from '../views/Recordar.vue';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';

// Dashboard y vistas hijas
import DashboardView from '../views/DashboardView.vue';
import ProductoNuevoView from '../views/ProductoNuevoView.vue';
import ConsultarProductosView from '../views/ConsultarProductosView.vue';
import ActualizarProductoView from '../views/ActualizarProductoView.vue';
import EliminarProductoView from '../views/EliminarProductoView.vue';

const routes = [
  { path: '/', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegistroView },
  { path: '/forgot-password', name: 'forgot-password', component: ForgotPasswordView },
  { path: '/home', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },

  {
    path: '/dashboard',
    component: DashboardView,
    children: [
      { path: '', name: 'dashboard', component: ConsultarProductosView },
      { path: 'registrar', name: 'producto-nuevo', component: ProductoNuevoView },
      { path: 'actualizar', name: 'actualizar-producto', component: ActualizarProductoView },
      { path: 'consultar', name: 'consultar-productos', component: ConsultarProductosView },
      { path: 'eliminar', name: 'eliminar-producto', component: EliminarProductoView }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

export default router;