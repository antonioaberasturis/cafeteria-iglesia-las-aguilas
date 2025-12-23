import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth";

import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import SalesNewView from "../views/SalesNewView.vue";
import SalesListView from "../views/SalesListView.vue";
import UsersListView from "../views/UsersListView.vue";
import LoanReportsView from "../views/LoanReportsView.vue";

const routes = [
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { public: true }
  },
  {
    path: "/",
    redirect: "/dashboard"
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: DashboardView,
    meta: { requiresAuth: true, requiresRole: "admin" }
  },
  {
    path: "/sales/new",
    name: "sales-new",
    component: SalesNewView,
    meta: { requiresAuth: true, requiresRole: ["admin", "venta"] }
  },
  { path: "/sales/list", 
    name: "sales-list", 
    component: SalesListView, 
    meta: { requiresAuth: true, requiresRole: ["admin", "venta"] }
  },
  {
    path: "/sales/:id",
    name: "sales-show",
    component: SaleDetailView,
    meta: { requiresAuth: true }
  },
  { path: "/admin/products", 
    name: "products-list", 
    component: ProductsListView, 
    meta: { requiresAuth: true, requiresRole: "admin", requiresRole: "admin" }
  },
  {
    path: "/admin/users",
    name: "users-list",
    component: UsersListView,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  { path: "/sales/loans", 
    name: "sales-loans", 
    component: LoanReportsView, 
    meta: { requiresAuth: true, requiresRole: ["admin", "venta"] }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Guard global
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next("/login");
  }

  if (to.meta.requiresRole) {
    const role = authStore.user?.role;
    const required = to.meta.requiresRole;

    if (Array.isArray(required)) {
      if (!required.includes(role)) return next("/sales/new");
    } else {
      if (role !== required) return next("/sales/new");
    }
  }

  next();
});


export default router;
