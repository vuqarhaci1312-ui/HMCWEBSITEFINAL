<template>
  <div class="contact-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">{{ $t('contact.title') }}</h1>
        <p class="fade-in">{{ $t('contact.subtitle') }}</p>
      </div>
    </div>

    <section class="contact-content section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-form-container glass-card fade-in">
            <h2>Send us a message</h2>
            <form @submit.prevent="handleSubmit" class="contact-form">
              <div class="form-group">
                <label>{{ $t('contact.name') }}</label>
                <input type="text" v-model="form.name" required class="form-input">
              </div>
              <div class="form-group">
                <label>{{ $t('contact.email') }}</label>
                <input type="email" v-model="form.email" required class="form-input">
              </div>
              <div class="form-group">
                <label>{{ $t('contact.phone') }}</label>
                <input type="tel" v-model="form.phone" class="form-input">
              </div>
              <div class="form-group">
                <label>{{ $t('contact.message') }}</label>
                <textarea v-model="form.message" rows="5" required class="form-input"></textarea>
              </div>
              <button type="submit" class="btn-primary">{{ $t('contact.send') }}</button>
            </form>
          </div>

          <div class="contact-info">
            <div class="info-card glass-card fade-in">
              <div class="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>Ünvan</h3>
              <p>Bakı, Əhməd Rəcəbli küçəsi, Çinar Park Biznes Mərkəzi</p>
            </div>

            <div class="info-card glass-card fade-in">
              <div class="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3>Email</h3>
              <p>info@hmc.az</p>
            </div>

            <div class="info-card glass-card fade-in">
              <div class="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3>Telefon</h3>
              <p>+994 12 310 55 11</p>
            </div>

            <div class="quick-contact">
              <h3>Sürətli Əlaqə</h3>
              <div class="quick-contact-btns">
                <a href="https://wa.me/994774775511" target="_blank" class="contact-btn whatsapp">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
                <a href="https://www.instagram.com/hmccompany.az?igsh=M2E2NzQ0eGl2YWR3" target="_blank" class="contact-btn instagram">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
                <a href="https://www.linkedin.com/company/110273981/admin/dashboard/" target="_blank" class="contact-btn linkedin">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="map-container fade-in">
          <div class="map-placeholder">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <p>Interactive Map</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const handleSubmit = () => {
  console.log('Form submitted:', form);
  alert('Message sent successfully!');
  Object.assign(form, { name: '', email: '', phone: '', message: '' });
};
</script>

<style scoped>
.contact-page {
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

.contact-content {
  background: var(--color-bg-light);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-3xl);
}

.contact-form-container {
  padding: var(--spacing-2xl);
}

.contact-form-container h2 {
  margin-bottom: var(--spacing-xl);
}

.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-weight: 600;
  color: var(--color-text-dark);
}

.form-input {
  width: 100%;
  padding: var(--spacing-md);
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: var(--border-radius-md);
  background: var(--color-bg-white);
  color: var(--color-text-dark);
  font-size: 1rem;
  transition: all var(--transition-fast);
}

.form-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.1);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.info-card {
  padding: var(--spacing-xl);
  text-align: center;
}

.info-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, rgba(255, 87, 34, 0.1), rgba(255, 87, 34, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-md);
}

.info-card h3 {
  font-size: 1.3rem;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-dark);
}

.info-card p {
  color: var(--color-text-gray);
}

.quick-contact {
  padding: var(--spacing-xl);
}

.quick-contact h3 {
  font-size: 1.3rem;
  margin-bottom: var(--spacing-md);
  text-align: center;
}

.quick-contact-btns {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.contact-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  font-weight: 600;
  color: white;
  transition: all var(--transition-fast);
}

.whatsapp {
  background: #25D366;
}

.whatsapp:hover {
  background: #20BA5A;
  transform: translateY(-2px);
}

.instagram {
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
}

.instagram:hover {
  background: linear-gradient(45deg, #d97d2a 0%, #cd5a33 25%, #c31e3a 50%, #b31d5d 75%, #a31077 100%);
  transform: translateY(-2px);
}

.linkedin {
  background: #0077b5;
}

.linkedin:hover {
  background: #006399;
  transform: translateY(-2px);
}

.map-container {
  background: var(--color-bg-white);
  border-radius: var(--border-radius-xl);
  overflow: hidden;
  height: 400px;
}

.map-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 87, 34, 0.05), rgba(255, 87, 34, 0.1));
  color: var(--color-text-gray);
}

.map-placeholder p {
  margin-top: var(--spacing-md);
  font-size: 1.2rem;
  font-weight: 600;
}

@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
