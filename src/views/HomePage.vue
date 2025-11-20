<template>
  <div class="home-page">
    <HeroSection />
    <ServicesPreview />
    <StatsSection />
    <FeaturesSection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
import ServicesPreview from '../components/ServicesPreview.vue';
import StatsSection from '../components/StatsSection.vue';
import FeaturesSection from '../components/FeaturesSection.vue';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();
</script>

<style scoped>
.home-page {
  overflow-x: hidden;
}
</style>
