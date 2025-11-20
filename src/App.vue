<script setup lang="ts">
import { onMounted } from 'vue';
import TheHeader from './components/TheHeader.vue';
import TheFooter from './components/TheFooter.vue';
import CookieConsent from './components/CookieConsent.vue';
import { useTheme } from './composables/useTheme';

const { initTheme } = useTheme();

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div id="app">
    <TheHeader />
    <main>
      <router-view />
    </main>
    <TheFooter />
    <CookieConsent />
  </div>
</template>

<style>
@import './styles/variables.css';
@import './styles/global.css';
</style>
