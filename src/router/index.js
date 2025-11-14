import { createRouter, createWebHistory } from "vue-router";
import { useAppState } from "../composables/useAppState";
import Home from "../views/Home.vue";
import Projects from "../views/Projects.vue";
import Upload from "../views/Upload.vue";

const routes = [
  {
    path: "/",
    redirect: "/upload",
  },
  {
    path: "/home",
    name: "Home",
    component: Home,
    meta: { requiresData: true },
  },
  {
    path: "/projects",
    name: "Projects",
    component: Projects,
    meta: { requiresData: true },
  },
  {
    path: "/upload",
    name: "Upload",
    component: Upload,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guard to redirect to upload if data not loaded
router.beforeEach((to, from, next) => {
  const { isDataLoaded } = useAppState();

  if (to.meta.requiresData && !isDataLoaded.value) {
    next("/upload");
  } else if (to.path === "/" && isDataLoaded.value) {
    next("/home");
  } else {
    next();
  }
});

export default router;
