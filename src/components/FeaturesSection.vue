<template>
  <section class="features-section section">
    <div class="container">
      <div class="section-header fade-in">
        <h2 class="section-title">Niyə HMC Company seçməlisiniz?</h2>
        <p class="section-subtitle">Biznesinizin tələblərinə uyğunlaşdırılmış professional IT həllər</p>
      </div>

      <div class="features-grid">
        <div v-for="(feature, index) in features" :key="index" class="feature-card fade-in">
          <div class="feature-number">{{ String(index + 1).padStart(2, '0') }}</div>
          <div class="feature-icon" v-html="feature.icon"></div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const features = [
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>`,
    title: '24/7 Dəstək',
    description: 'İnfrastrukturunuz üçün 24 saat texniki dəstək və monitorinq'
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>`,
    title: 'Yüksək Performans',
    description: 'Maksimum əlçatanlıq və sürət təmin edən optimallaşdırılmış infrastruktur'
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>`,
    title: 'Sürətli Quraşdırma',
    description: 'IT infrastrukturunuzun tez qurulması və yerləşdirilməsi'
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>`,
    title: 'Miqyaslana Bilən Həllər',
    description: 'Biznesiniz böyüdükcə infrastrukturunuzu artırın'
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>`,
    title: 'Enterprise Təhlükəsizlik',
    description: 'Məlumatlarınızı qoruyan qabaqcıl təhlükəsizlik tədbirləri'
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>`,
    title: 'Sərfəli Qiymət',
    description: 'Şəffaf ödəniş ilə rəqabətli qiymətlər'
  }
];
</script>

<style scoped>
.features-section {
  background: var(--color-bg-light);
}

.section-header {
  text-align: center;
  max-width: 800px;
  margin: 0 auto var(--spacing-3xl);
}

.section-subtitle {
  font-size: 1.2rem;
  color: var(--color-text-gray);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
}

.feature-card {
  background: var(--color-bg-white);
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 0;
  background: var(--color-primary);
  transition: height var(--transition-normal);
}

.feature-card:hover::before {
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.feature-number {
  font-size: 3rem;
  font-weight: 700;
  color: rgba(255, 87, 34, 0.1);
  line-height: 1;
  margin-bottom: var(--spacing-md);
}

.feature-icon {
  margin-bottom: var(--spacing-lg);
}

.feature-title {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-text-dark);
}

.feature-description {
  color: var(--color-text-gray);
  line-height: 1.8;
}

@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
