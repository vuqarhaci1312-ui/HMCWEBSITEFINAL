<template>
  <header class="header" :class="{ 'scrolled': isScrolled }">
    <div class="container">
      <div class="header-content">
        <router-link to="/" class="header-logo">
          <img src="/Adobe Express - file.png" alt="HMC Company Logo" class="logo-img" />
        </router-link>
        <nav class="nav-desktop" :class="{ 'hidden': isMobileMenuOpen }">
          <router-link to="/" class="nav-link">Ana Səhifə</router-link>

          <router-link to="/about" class="nav-link">{{ $t('nav.about') }}</router-link>
          <router-link to="/partners" class="nav-link">{{ $t('nav.partners') }}</router-link>
          <router-link to="/team" class="nav-link">{{ $t('nav.team') }}</router-link>
          <router-link to="/news" class="nav-link">{{ $t('nav.news') }}</router-link>

          <router-link to="/services" class="nav-link">{{ $t('nav.services') }}</router-link>
          <router-link to="/marketing" class="nav-link">{{ $t('nav.marketing') }}</router-link>

          <router-link to="/contact" class="nav-link">{{ $t('nav.contact') }}</router-link>
          <router-link to="/support" class="nav-link">{{ $t('nav.support') }}</router-link>
          <router-link to="/faq" class="nav-link">{{ $t('nav.faq') }}</router-link>
          <router-link to="/legal" class="nav-link">{{ $t('nav.legal') }}</router-link>
        </nav>

        <div class="header-actions">
          <div class="language-switcher" @click="toggleLanguageDropdown" ref="langSwitcher">
            <button class="current-lang-btn">
              {{ currentLocale.toUpperCase() }}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <transition name="dropdown">
              <div v-if="showLanguageDropdown" class="language-dropdown">
                <button
                  v-for="lang in languages.filter(l => l !== currentLocale)"
                  :key="lang"
                  @click.stop="changeLanguage(lang)"
                  class="dropdown-lang-btn"
                >
                  {{ lang.toUpperCase() }}
                </button>
              </div>
            </transition>
          </div>

          <button @click="toggleTheme" class="theme-toggle" :aria-label="isDark ? 'Light mode' : 'Dark mode'">
            <svg v-if="!isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="5" stroke-width="2"/>
              <line x1="12" y1="1" x2="12" y2="3" stroke-width="2" stroke-linecap="round"/>
              <line x1="12" y1="21" x2="12" y2="23" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke-width="2" stroke-linecap="round"/>
              <line x1="1" y1="12" x2="3" y2="12" stroke-width="2" stroke-linecap="round"/>
              <line x1="21" y1="12" x2="23" y2="12" stroke-width="2" stroke-linecap="round"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke-width="2" stroke-linecap="round"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>

          <button @click="showLoginModal = true" class="btn-outline auth-btn">{{ $t('nav.login') }}</button>
          <button @click="showSignupModal = true" class="btn-primary auth-btn">{{ $t('nav.signup') }}</button>

          <button @click="toggleMobileMenu" class="hamburger" :class="{ 'active': isMobileMenuOpen }">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>

    <transition name="slide">
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <nav class="mobile-nav">
          <router-link to="/" class="mobile-nav-link" @click="toggleMobileMenu">Ana Səhifə</router-link>
          <router-link to="/about" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.about') }}</router-link>
          <router-link to="/services" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.services') }}</router-link>
          <router-link to="/marketing" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.marketing') }}</router-link>
          <router-link to="/news" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.news') }}</router-link>
          <router-link to="/partners" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.partners') }}</router-link>
          <router-link to="/team" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.team') }}</router-link>
          <router-link to="/contact" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.contact') }}</router-link>
          <router-link to="/support" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.support') }}</router-link>
          <router-link to="/faq" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.faq') }}</router-link>
          <router-link to="/legal" class="mobile-nav-link" @click="toggleMobileMenu">{{ $t('nav.legal') }}</router-link>
        </nav>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showLoginModal" class="modal-overlay" @click="showLoginModal = false">
        <div class="modal-content glass-card" @click.stop>
          <button @click="showLoginModal = false" class="modal-close">&times;</button>
          <h3>Daxil ol</h3>
          <form @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group">
              <label for="login-email">Email</label>
              <input
                type="email"
                id="login-email"
                v-model="loginForm.email"
                required
                placeholder="email@example.com"
              >
            </div>
            <div class="form-group">
              <label for="login-password">Şifrə</label>
              <input
                type="password"
                id="login-password"
                v-model="loginForm.password"
                required
                placeholder="••••••••"
              >
            </div>
            <div class="form-actions">
              <a href="#" class="forgot-password">Şifrəni unutdum?</a>
            </div>
            <button type="submit" class="btn-primary btn-full">Daxil ol</button>
            <p class="auth-switch">
              Hesabınız yoxdur? <a href="#" @click.prevent="switchToSignup">Qeydiyyatdan keçin</a>
            </p>
          </form>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showSignupModal" class="modal-overlay" @click="showSignupModal = false">
        <div class="modal-content glass-card" @click.stop>
          <button @click="showSignupModal = false" class="modal-close">&times;</button>
          <h3>Qeydiyyat</h3>
          <form @submit.prevent="handleSignup" class="auth-form">
            <div class="form-group">
              <label for="signup-name">Ad Soyad</label>
              <input
                type="text"
                id="signup-name"
                v-model="signupForm.name"
                required
                placeholder="Ad Soyadınız"
              >
            </div>
            <div class="form-group">
              <label for="signup-email">Email</label>
              <input
                type="email"
                id="signup-email"
                v-model="signupForm.email"
                required
                placeholder="email@example.com"
              >
            </div>
            <div class="form-group">
              <label for="signup-password">Şifrə</label>
              <input
                type="password"
                id="signup-password"
                v-model="signupForm.password"
                required
                placeholder="••••••••"
                minlength="6"
              >
            </div>
            <div class="form-group">
              <label for="signup-confirm">Şifrəni təsdiqlə</label>
              <input
                type="password"
                id="signup-confirm"
                v-model="signupForm.confirmPassword"
                required
                placeholder="••••••••"
              >
            </div>
            <button type="submit" class="btn-primary btn-full">Qeydiyyatdan keç</button>
            <p class="auth-switch">
              Artıq hesabınız var? <a href="#" @click.prevent="switchToLogin">Daxil olun</a>
            </p>
          </form>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useTheme } from '../composables/useTheme';

const { locale } = useI18n();
const { isDark, toggleTheme } = useTheme();

const currentLocale = ref('az');
const languages = ['az', 'en', 'ru'];
const isMobileMenuOpen = ref(false);
const showLoginModal = ref(false);
const showSignupModal = ref(false);
const showLanguageDropdown = ref(false);
const langSwitcher = ref<HTMLElement | null>(null);

const loginForm = ref({
  email: '',
  password: ''
});

const signupForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
});
const isScrolled = ref(false);

const changeLanguage = (lang: string) => {
  locale.value = lang;
  currentLocale.value = lang;
  showLanguageDropdown.value = false;
};

const toggleLanguageDropdown = () => {
  showLanguageDropdown.value = !showLanguageDropdown.value;
};

const handleClickOutside = (event: MouseEvent) => {
  if (langSwitcher.value && !langSwitcher.value.contains(event.target as Node)) {
    showLanguageDropdown.value = false;
  }
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : '';
};

const switchToSignup = () => {
  showLoginModal.value = false;
  showSignupModal.value = true;
};

const switchToLogin = () => {
  showSignupModal.value = false;
  showLoginModal.value = true;
};

const handleLogin = () => {
  console.log('Login:', loginForm.value);
  alert('Daxil ol funksiyası hazırlanmaqdadır');
};

const handleSignup = () => {
  if (signupForm.value.password !== signupForm.value.confirmPassword) {
    alert('Şifrələr uyğun gəlmir!');
    return;
  }
  console.log('Signup:', signupForm.value);
  alert('Qeydiyyat funksiyası hazırlanmaqdadır');
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  document.addEventListener('click', handleClickOutside);
  locale.value = 'az';
  currentLocale.value = 'az';
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', handleClickOutside);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10000;
  background: transparent;
  transition: all var(--transition-normal);
  height: var(--header-height);
}

.header.scrolled {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: var(--shadow-sm);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-height);
  gap: var(--spacing-md);
}

.header-logo {
  flex-shrink: 0;
  height: 50px;
  display: flex;
  align-items: center;
  transition: transform var(--transition-fast);
}

.header-logo:hover {
  transform: scale(1.05);
}

.logo-img {
  height: 100%;
  width: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.1);
}

[data-theme="dark"] .logo-img {
  mix-blend-mode: screen;
  filter: brightness(1.2) contrast(1.1);
}

.nav-desktop {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex: 1;
  justify-content: flex-start;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0 var(--spacing-sm);
  margin-left: var(--spacing-md);
  position: relative;
  z-index: 1;
  scrollbar-width: thin;
  scrollbar-color: var(--color-primary) transparent;
}

.nav-desktop::-webkit-scrollbar {
  height: 4px;
}

.nav-desktop::-webkit-scrollbar-track {
  background: transparent;
}

.nav-desktop::-webkit-scrollbar-thumb {
  background: var(--color-primary);
  border-radius: 10px;
}

.nav-desktop::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary-dark);
}

.nav-link {
  color: var(--color-text-dark);
  font-weight: 500;
  font-size: 0.8rem;
  transition: color var(--transition-fast);
  white-space: nowrap;
  padding: 0.45rem 0.55rem;
  border-radius: var(--border-radius-sm);
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-shrink: 0;
}

.language-switcher {
  position: relative;
  background: var(--glass-bg);
  padding: 0.25rem;
  border-radius: var(--border-radius-sm);
  backdrop-filter: blur(10px);
  cursor: pointer;
  z-index: 200;
}

.current-lang-btn {
  padding: 0.4rem 0.8rem;
  border-radius: var(--border-radius-sm);
  font-size: 0.85rem;
  font-weight: 600;
  color: white;
  background: var(--color-primary);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 70px;
  justify-content: space-between;
}

.current-lang-btn:hover {
  transform: translateY(-2px);
}

.language-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background: var(--color-bg-white);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  z-index: 300;
  min-width: 80px;
}

.dropdown-lang-btn {
  width: 100%;
  padding: 0.7rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-dark);
  transition: all var(--transition-fast);
  text-align: left;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.dropdown-lang-btn:last-child {
  border-bottom: none;
}

.dropdown-lang-btn:hover {
  background: var(--color-primary);
  color: white;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.nav-dropdown {
  position: relative;
  display: inline-block;
}

.nav-dropdown-trigger {
  cursor: pointer;
}

.nav-dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  background: var(--color-bg-white);
  border-radius: var(--border-radius-md);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  overflow: visible;
  z-index: 99999;
  min-width: 180px;
}

.nav-dropdown-link {
  display: block;
  width: 100%;
  padding: 0.7rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-dark);
  transition: all var(--transition-fast);
  text-align: left;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  white-space: nowrap;
}

[data-theme="dark"] .nav-dropdown-menu {
  background: var(--color-bg-dark);
}

[data-theme="dark"] .nav-dropdown-link {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.nav-dropdown-link:last-child {
  border-bottom: none;
}

.nav-dropdown-link:hover {
  background: var(--color-primary);
  color: white;
}

.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--glass-bg);
  color: var(--color-text-dark);
  transition: all var(--transition-fast);
  z-index: 200;
}

.theme-toggle:hover {
  background: var(--color-primary);
  color: white;
  transform: rotate(20deg);
}

.auth-btn {
  padding: 0.6rem 1.5rem;
  font-size: 0.9rem;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  width: 30px;
  height: 30px;
  padding: 0;
}

.hamburger span {
  width: 100%;
  height: 3px;
  background: var(--color-text-dark);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(8px, 8px);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

.mobile-menu {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  height: calc(100vh - var(--header-height));
  background: var(--color-bg-white);
  padding: 0;
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 9999;
  -webkit-overflow-scrolling: touch;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: var(--spacing-md) 0;
  min-height: 100%;
  width: 100%;
}

.mobile-nav-link {
  padding: var(--spacing-lg) var(--spacing-xl);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-text-dark);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  transition: all var(--transition-fast);
  display: block;
  width: 100%;
  text-align: left;
  background: var(--color-bg-white);
  position: relative;
  z-index: 1;
}

[data-theme="dark"] .mobile-nav-link {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-nav-link:first-child {
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

[data-theme="dark"] .mobile-nav-link:first-child {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-nav-link:hover,
.mobile-nav-link.router-link-active {
  color: var(--color-primary);
  background: rgba(255, 87, 34, 0.1);
  padding-left: var(--spacing-2xl);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: var(--spacing-lg);
}

.modal-content {
  width: 100%;
  max-width: 500px;
  padding: var(--spacing-2xl);
  position: relative;
}

.modal-close {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  font-size: 2rem;
  color: var(--color-text-gray);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all var(--transition-fast);
}

.modal-close:hover {
  background: var(--color-primary);
  color: white;
}

.auth-form {
  margin-top: var(--spacing-xl);
}

.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 600;
  color: var(--color-text-dark);
}

.form-group input {
  width: 100%;
  padding: var(--spacing-md);
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: var(--border-radius-md);
  font-size: 1rem;
  transition: all var(--transition-fast);
}

.form-group input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.1);
}

.form-actions {
  margin-bottom: var(--spacing-lg);
  text-align: right;
}

.forgot-password {
  color: var(--color-primary);
  font-size: 0.9rem;
  text-decoration: none;
}

.forgot-password:hover {
  text-decoration: underline;
}

.btn-full {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: 1rem;
}

.auth-switch {
  text-align: center;
  margin-top: var(--spacing-lg);
  color: var(--color-text-gray);
}

.auth-switch a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

.auth-switch a:hover {
  text-decoration: underline;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-from {
  transform: translateY(-100%);
}

.slide-enter-to {
  transform: translateY(0);
}

.slide-leave-from {
  transform: translateY(0);
}

.slide-leave-to {
  transform: translateY(-100%);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-normal);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 1400px) {
  .nav-link {
    font-size: 0.75rem;
    padding: 0.4rem 0.5rem;
  }
}

@media (max-width: 1200px) {
  .header {
    z-index: 10000;
  }

  .header-logo {
    height: 40px;
  }

  .nav-desktop,
  .auth-btn {
    display: none;
  }

  .hamburger {
    display: flex;
    order: 10;
    margin-left: auto;
    z-index: 10001;
    position: relative;
  }

  .header-actions {
    gap: 0.75rem;
    flex: 1;
    justify-content: flex-end;
  }

  .language-switcher {
    order: 1;
    z-index: 10001;
  }

  .theme-toggle {
    order: 2;
    z-index: 10001;
  }

  .mobile-menu {
    display: block;
  }
}

@media (min-width: 2560px) {
  .nav-link {
    font-size: 1.1rem;
  }

  .logo-placeholder {
    font-size: 2rem;
  }
}
</style>
