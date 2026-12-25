import { createRouter, createWebHistory } from "vue-router";
import Shell from "@/components/Shell.vue";
import { invoices, orders } from "@/lib/data";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0 }),
  routes: [
    {
      path: "/",
      component: Shell,
      children: [
        { path: "", component: () => import("@/pages/OverviewPage.vue") },
        { path: "orders", component: () => import("@/pages/OrdersPage.vue"), meta: { title: "Orders" } },
        { path: "orders/new", component: () => import("@/pages/NewOrderPage.vue"), meta: { title: "New order" } },
        {
          path: "orders/:id",
          component: () => import("@/pages/OrderPage.vue"),
          props: true,
          meta: { records: orders, title: "Order" },
        },
        { path: "products", component: () => import("@/pages/ProductsPage.vue"), meta: { title: "Products" } },
        { path: "customers", component: () => import("@/pages/CustomersPage.vue"), meta: { title: "Customers" } },
        { path: "invoices", component: () => import("@/pages/InvoicesPage.vue"), meta: { title: "Invoices" } },
        {
          path: "invoices/:id",
          component: () => import("@/pages/InvoicePage.vue"),
          props: true,
          meta: { records: invoices, title: "Invoice" },
        },
        { path: "deliveries", component: () => import("@/pages/DeliveriesPage.vue"), meta: { title: "Deliveries" } },
        { path: "reports", component: () => import("@/pages/ReportsPage.vue"), meta: { title: "Reports" } },
        { path: "components", component: () => import("@/pages/ComponentsPage.vue"), meta: { title: "Components" } },
        { path: "settings", component: () => import("@/pages/SettingsPage.vue"), meta: { title: "Settings" } },
      ],
    },
    { path: "/login", component: () => import("@/pages/LoginPage.vue"), meta: { title: "Sign in" } },
    { path: "/register", component: () => import("@/pages/RegisterPage.vue"), meta: { title: "Create an account" } },
    {
      path: "/forgot-password",
      component: () => import("@/pages/ForgotPasswordPage.vue"),
      meta: { title: "Forgot password" },
    },
    {
      path: "/:path(.*)*",
      name: "not-found",
      component: () => import("@/pages/NotFound.vue"),
      meta: { title: "Page not found" },
    },
  ],
});

/** An unknown order or invoice shows the 404 page and keeps its address. */
router.beforeEach((to) => {
  const { records } = to.meta;
  if (records && !records.some((r) => r.id === to.params.id)) {
    return { name: "not-found", params: { path: to.path.slice(1).split("/") } };
  }
});

router.afterEach((to) => {
  const title = [to.meta.title, to.params.id].filter(Boolean).join(" ");
  document.title = title ? `${title} | Freewheel` : "Freewheel";
});
