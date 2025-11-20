<template>
  <section class="stats-section">
    <div class="container">
      <div class="stats-grid">
        <div v-for="(stat, index) in stats" :key="index" class="stat-item fade-in">
          <div class="stat-number">{{ animatedValues[index] }}+</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const stats = [
  { value: 500, label: 'Active Clients' },
  { value: 1000, label: 'Projects Completed' },
  { value: 50, label: 'Expert Team' },
  { value: 99, label: 'Client Satisfaction' }
];

const animatedValues = ref(stats.map(() => '0'));

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stats.forEach((stat, index) => {
            animateValue(index, stat.value, 2000);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const section = document.querySelector('.stats-section');
  if (section) observer.observe(section);
});

function animateValue(index: number, target: number, duration: number) {
  const start = 0;
  const startTime = Date.now();

  const animate = () => {
    const currentTime = Date.now();
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const currentValue = Math.floor(start + (target - start) * progress);
    animatedValues.value[index] = currentValue.toString();

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  animate();
}
</script>

<style scoped>
.stats-section {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  padding: var(--spacing-3xl) 0;
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-2xl);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
}

.stat-label {
  font-size: 1.1rem;
  opacity: 0.9;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
}
</style>
