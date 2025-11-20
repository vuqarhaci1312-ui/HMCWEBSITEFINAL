<template>
  <section class="services-preview section">
    <div class="container">
      <div class="section-header fade-in">
        <h2 class="section-title">{{ $t('services.title') }}</h2>
        <p class="section-subtitle">{{ $t('services.subtitle') }}</p>
      </div>

      <div class="services-grid">
        <div v-for="(service, index) in services" :key="index" class="service-card glass-card fade-in">
          <div class="service-icon">
            <component :is="service.icon" />
          </div>
          <h3 class="service-title">{{ service.title }}</h3>
          <p class="service-description">{{ service.description }}</p>
          <router-link to="/services" class="service-link">
            Learn more
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const CloudIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('path', { d: 'M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z' })
]);

const EmailIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }),
  h('polyline', { points: '22,6 12,13 2,6' })
]);

const PhoneIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
]);

const ServerIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('rect', { x: 2, y: 2, width: 20, height: 8, rx: 2, ry: 2 }),
  h('rect', { x: 2, y: 14, width: 20, height: 8, rx: 2, ry: 2 }),
  h('line', { x1: 6, y1: 6, x2: 6.01, y2: 6 }),
  h('line', { x1: 6, y1: 18, x2: 6.01, y2: 18 })
]);

const NetworkIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('circle', { cx: 12, cy: 12, r: 3 }),
  h('path', { d: 'M12 1v6m0 6v6' }),
  h('path', { d: 'M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24' }),
  h('path', { d: 'M1 12h6m6 0h6' }),
  h('path', { d: 'M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24' })
]);

const OutsourcingIcon = () => h('svg', {
  width: 48,
  height: 48,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'var(--color-primary)',
  'stroke-width': 2
}, [
  h('path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }),
  h('circle', { cx: 9, cy: 7, r: 4 }),
  h('path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }),
  h('path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' })
]);

const services = [
  {
    icon: CloudIcon,
    title: t('services.cloud.title'),
    description: t('services.cloud.desc')
  },
  {
    icon: EmailIcon,
    title: t('services.email.title'),
    description: t('services.email.desc')
  },
  {
    icon: PhoneIcon,
    title: t('services.phone.title'),
    description: t('services.phone.desc')
  },
  {
    icon: ServerIcon,
    title: t('services.hosting.title'),
    description: t('services.hosting.desc')
  },
  {
    icon: NetworkIcon,
    title: t('services.ad.title'),
    description: t('services.ad.desc')
  },
  {
    icon: OutsourcingIcon,
    title: t('services.outsourcing.title'),
    description: t('services.outsourcing.desc')
  }
];
</script>

<style scoped>
.services-preview {
  background: var(--color-bg-white);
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

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--spacing-xl);
}

.service-card {
  padding: var(--spacing-xl);
  transition: all var(--transition-normal);
  cursor: pointer;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.service-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(255, 87, 34, 0.1), rgba(255, 87, 34, 0.05));
  border-radius: var(--border-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-lg);
  transition: all var(--transition-normal);
}

.service-card:hover .service-icon {
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-primary));
}

.service-card:hover .service-icon svg {
  stroke: white;
}

.service-title {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-text-dark);
}

.service-description {
  color: var(--color-text-gray);
  line-height: 1.8;
  margin-bottom: var(--spacing-lg);
}

.service-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-primary);
  font-weight: 600;
  transition: gap var(--transition-fast);
}

.service-link:hover {
  gap: var(--spacing-sm);
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 2560px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
