<template>
  <div class="marketing-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">Marketing & Case Studies</h1>
        <p class="fade-in">Success stories and insights</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="content fade-in">
          <div class="coming-soon">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <h2>Tezliklə</h2>
            <p>Marketing və uğur hekayələrimiz hazırlanmaqdadır. Yaxın zamanda bu bölməni ziyarət edin və şirkətimizin nailiyyətləri ilə tanış olun.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '../composables/useScrollAnimation';
useScrollAnimation();
</script>

<style scoped>
.marketing-page { padding-top: var(--header-height); }
.page-header {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}
.page-header h1 { font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: var(--spacing-md); }
.page-header p { font-size: 1.3rem; opacity: 0.9; }
.content { max-width: 800px; margin: 0 auto; }
.coming-soon {
  text-align: center;
  padding: var(--spacing-3xl) 0;
  background: var(--color-bg-white);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-md);
}
.coming-soon svg {
  margin: 0 auto var(--spacing-xl);
  animation: pulse 2s ease-in-out infinite;
}
.coming-soon h2 {
  font-size: 2.5rem;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}
.coming-soon p {
  font-size: 1.2rem;
  color: var(--color-text-gray);
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>