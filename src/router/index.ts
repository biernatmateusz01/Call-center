import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
} from "vue-router";

const routes = [
  {
    path: "/",
    name: "tickets",
    component: () => import("../views/TicketsView.vue"),
  },
  {
    path: "/ticket/:id",
    name: "ticket",
    component: () => import("../views/TicketView.vue"),
    props: (route: RouteLocationNormalized) => ({
      id: Number(route.params.id),
    }),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
