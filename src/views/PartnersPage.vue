<template>
  <div class="partners-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">{{ $t('partners.title') }}</h1>
        <p class="fade-in">{{ $t('partners.subtitle') }}</p>
      </div>
    </div>

    <section class="partners-carousel-section section">
      <div class="carousel-container">
        <div class="carousel-track" ref="carouselTrack1">
          <div
            v-for="(partner, index) in [...partners, ...partners]"
            :key="`partner-row1-${index}`"
            class="partner-logo-card glass-card"
          >
            <img :src="partner.logo" :alt="partner.name" class="partner-logo" />
          </div>
        </div>
      </div>

      <div class="carousel-container carousel-reverse">
        <div class="carousel-track" ref="carouselTrack2">
          <div
            v-for="(partner, index) in [...partners, ...partners]"
            :key="`partner-row2-${index}`"
            class="partner-logo-card glass-card"
          >
            <img :src="partner.logo" :alt="partner.name" class="partner-logo" />
          </div>
        </div>
      </div>
    </section>

    <section class="partners-info section">
      <div class="container">
        <div class="info-grid">
          <div class="info-card glass-card fade-in">
            <h3>Strateji Tərəfdaşlıqlar</h3>
            <p>Ən yaxşı həlləri təqdim etmək üçün sahə liderləri ilə əməkdaşlıq edirik</p>
          </div>
          <div class="info-card glass-card fade-in">
            <h3>Texnologiya Tərəfdaşları</h3>
            <p>Aparıcı texnologiya satıcıları və xidmət provayderleri ilə işləyirik</p>
          </div>
          <div class="info-card glass-card fade-in">
            <h3>Sertifikatlı Tərəfdaşlar</h3>
            <p>Əsas texnologiya brendlərinin sertifikatlı və səlahiyyətli tərəfdaşları</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const partners = [
  { name: 'Partner 1', logo: '/1 (1).webp' },
  { name: 'Partner 2', logo: '/3 (1).webp' },
  { name: 'Partner 3', logo: '/4 (1).webp' },
  { name: 'Partner 4', logo: '/5 (1).webp' },
  { name: 'Partner 5', logo: '/6 (2).webp' },
  { name: 'Arter', logo: '/logos/1.jpg' },
  { name: 'Onur Plast', logo: '/logos/3.jpg' },
  { name: 'Fatech', logo: '/logos/4.jpg' },
  { name: 'Proshine', logo: '/logos/5.jpg' },
  { name: 'Partner 10', logo: '/1 (1).webp' },
  { name: 'Partner 11', logo: '/3 (1).webp' },
  { name: 'Partner 12', logo: '/4 (1).webp' },
];

const carouselTrack1 = ref<HTMLElement | null>(null);
const carouselTrack2 = ref<HTMLElement | null>(null);
let animationId1: number;
let animationId2: number;

onMounted(() => {
  let position1 = 0;
  let position2 = 0;
  const speed = 0.5;

  const animate1 = () => {
    if (carouselTrack1.value) {
      position1 -= speed;
      const cardWidth = 200 + 24;
      const totalWidth = cardWidth * partners.length;

      if (Math.abs(position1) >= totalWidth) {
        position1 = 0;
      }

      carouselTrack1.value.style.transform = `translateX(${position1}px)`;
    }
    animationId1 = requestAnimationFrame(animate1);
  };

  const animate2 = () => {
    if (carouselTrack2.value) {
      position2 += speed;
      const cardWidth = 200 + 24;
      const totalWidth = cardWidth * partners.length;

      if (position2 >= 0) {
        position2 = -totalWidth;
      }

      carouselTrack2.value.style.transform = `translateX(${position2}px)`;
    }
    animationId2 = requestAnimationFrame(animate2);
  };

  animate1();
  setTimeout(() => {
    position2 = -(200 + 24) * partners.length;
    animate2();
  }, 0);
});

onUnmounted(() => {
  if (animationId1) cancelAnimationFrame(animationId1);
  if (animationId2) cancelAnimationFrame(animationId2);
});
</script>

<style scoped>
.partners-page {
  padding-top: var(--header-height);
}

.page-header {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}

.page-header h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: var(--spacing-md);
}

.page-header p {
  font-size: 1.3rem;
  opacity: 0.9;
}

.partners-carousel-section {
  background: var(--color-bg-light);
  padding: var(--spacing-3xl) 0;
}

.carousel-container {
  overflow: hidden;
  margin-bottom: var(--spacing-xl);
}

.carousel-track {
  display: flex;
  gap: var(--spacing-lg);
  will-change: transform;
}

.partner-logo-card {
  flex: 0 0 300px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-normal);
  overflow: hidden;
  padding: 0;
}

.partner-logo-card:hover {
  transform: scale(1.05);
  box-shadow: var(--shadow-lg);
}

.partner-logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--border-radius-md);
}

.partners-info {
  background: var(--color-bg-white);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
}

.info-card {
  padding: var(--spacing-xl);
  text-align: center;
}

.info-card h3 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-text-dark);
}

.info-card p {
  color: var(--color-text-gray);
  line-height: 1.8;
}

@media (max-width: 1024px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .partner-logo-card {
    flex: 0 0 200px;
    height: 130px;
  }
}

@media (min-width: 2560px) {
  .partner-logo-card {
    flex: 0 0 400px;
    height: 250px;
  }
}
</style>
