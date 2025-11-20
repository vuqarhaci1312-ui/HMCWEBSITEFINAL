<template>
  <transition name="slide-up">
    <div v-if="showConsent" class="cookie-consent">
      <div class="cookie-content">
        <div class="cookie-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="8" cy="10" r="1" fill="currentColor"/>
            <circle cx="16" cy="10" r="1" fill="currentColor"/>
            <circle cx="12" cy="15" r="1" fill="currentColor"/>
            <circle cx="8" cy="16" r="1" fill="currentColor"/>
            <circle cx="16" cy="14" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div class="cookie-text">
          <h3>Cookie Bildirişi</h3>
          <p>
            Veb saytımız sizə daha yaxşı təcrübə təqdim etmək üçün cookie-lərdən istifadə edir.
            Saytdan istifadə etməklə cookie siyasətimizi qəbul etmiş olursunuz.
            <router-link to="/legal" @click="acceptCookies">Ətraflı məlumat</router-link>
          </p>
        </div>
        <div class="cookie-actions">
          <button @click="acceptCookies" class="btn-accept">
            Qəbul edirəm
          </button>
          <button @click="rejectCookies" class="btn-reject">
            İmtina
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const showConsent = ref(false);

const acceptCookies = () => {
  localStorage.setItem('cookie-consent', 'accepted');
  showConsent.value = false;
};

const rejectCookies = () => {
  localStorage.setItem('cookie-consent', 'rejected');
  showConsent.value = false;
};

onMounted(() => {
  const consent = localStorage.getItem('cookie-consent');
  if (!consent) {
    setTimeout(() => {
      showConsent.value = true;
    }, 1500);
  }
});
</script>

<style scoped>
.cookie-consent {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  padding: var(--spacing-lg);
  background: var(--color-bg-white);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
  border-top: 3px solid var(--color-primary);
}

.cookie-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.cookie-icon {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, rgba(255, 87, 34, 0.1), rgba(255, 87, 34, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}

.cookie-text {
  flex: 1;
}

.cookie-text h3 {
  font-size: 1.2rem;
  color: var(--color-text-dark);
  margin-bottom: var(--spacing-xs);
}

.cookie-text p {
  color: var(--color-text-gray);
  line-height: 1.6;
  font-size: 0.95rem;
}

.cookie-text a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: underline;
}

.cookie-text a:hover {
  text-decoration: none;
}

.cookie-actions {
  display: flex;
  gap: var(--spacing-md);
  flex-shrink: 0;
}

.btn-accept {
  padding: var(--spacing-md) var(--spacing-2xl);
  background: var(--color-primary);
  color: white;
  border-radius: var(--border-radius-md);
  font-weight: 600;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.btn-accept:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-reject {
  padding: var(--spacing-md) var(--spacing-xl);
  background: transparent;
  color: var(--color-text-gray);
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: var(--border-radius-md);
  font-weight: 600;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.btn-reject:hover {
  border-color: var(--color-text-gray);
  color: var(--color-text-dark);
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

@media (max-width: 768px) {
  .cookie-content {
    flex-direction: column;
    text-align: center;
  }

  .cookie-icon {
    width: 50px;
    height: 50px;
  }

  .cookie-actions {
    flex-direction: column;
    width: 100%;
  }

  .btn-accept,
  .btn-reject {
    width: 100%;
  }

  .cookie-text h3 {
    font-size: 1.1rem;
  }

  .cookie-text p {
    font-size: 0.9rem;
  }
}
</style>
