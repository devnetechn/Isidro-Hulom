// ===========================
// IHES Journal — Vue App
// ===========================

const { createApp } = Vue;
const { createRouter, createWebHashHistory } = VueRouter;

// Routes
const routes = [
  { path: '/', component: HomePage },
  { path: '/articles', component: ArticlesList },
  { path: '/article/:id', component: ArticleDetail },
  { path: '/about', component: AboutPage },
  { path: '/gallery', component: GalleryPage },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

// App
const app = createApp({
  data() {
    return {
      scrolled: false,
      menuOpen: false
    };
  },
  mounted() {
    window.addEventListener('scroll', () => {
      this.scrolled = window.scrollY > 30;
    });
  }
});

app.use(router);
app.mount('#app');
