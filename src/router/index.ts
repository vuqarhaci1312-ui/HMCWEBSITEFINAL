import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomePage.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutPage.vue')
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../views/ServicesPage.vue')
  },
  {
    path: '/marketing',
    name: 'Marketing',
    component: () => import('../views/MarketingPage.vue')
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('../views/NewsPage.vue')
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: () => import('../views/NewsDetail.vue')
  },
  {
    path: '/partners',
    name: 'Partners',
    component: () => import('../views/PartnersPage.vue')
  },
  {
    path: '/team',
    name: 'Team',
    component: () => import('../views/TeamPage.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactPage.vue')
  },
  {
    path: '/support',
    name: 'Support',
    component: () => import('../views/SupportPage.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('../views/FaqPage.vue')
  },
  {
    path: '/legal',
    name: 'Legal',
    component: () => import('../views/LegalPage.vue')
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }
    return { top: 0, behavior: 'smooth' };
  }
});
