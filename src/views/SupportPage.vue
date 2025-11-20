<template>
  <div class="support-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">Texniki Dəstək</h1>
        <p class="fade-in">Kömək etmək üçün burayıq</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="support-options">
          <div class="option-card glass-card fade-in">
            <h3>Sorğu Göndər</h3>
            <p>Texniki kömək üçün dəstək sorğusu yarat</p>
            <button class="btn-primary">Sorğu Yarat</button>
          </div>
          <div class="option-card glass-card fade-in">
            <h3>Canlı Çat</h3>
            <p>Dəstək komandası ilə söhbət et</p>
            <button class="btn-primary">Çatı Başlat</button>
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
.support-page { padding-top: var(--header-height); }
.page-header { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: var(--spacing-3xl) 0; text-align: center; }
.page-header h1 { font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: var(--spacing-md); }
.support-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--spacing-xl); max-width: 900px; margin: 0 auto; }
.option-card { padding: var(--spacing-2xl); text-align: center; }
@media (max-width: 768px) { .support-options { grid-template-columns: 1fr; } }
</style>