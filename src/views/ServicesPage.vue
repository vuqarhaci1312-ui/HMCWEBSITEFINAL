<template>
  <div class="services-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">{{ $t('services.title') }}</h1>
        <p class="fade-in">{{ $t('services.subtitle') }}</p>
      </div>
    </div>

    <section class="services-detail section">
      <div class="container">
        <div v-for="(service, index) in services" :key="index" class="service-detail-card fade-in">
          <div class="service-detail-content">
            <div class="service-detail-header">
              <div class="service-icon-large" v-html="service.icon"></div>
              <div>
                <h2>{{ service.title }}</h2>
                <p class="service-tagline">{{ service.tagline }}</p>
              </div>
            </div>

            <div class="service-description">
              <h3>Ümumi məlumat</h3>
              <p>{{ service.overview }}</p>
            </div>

            <div class="service-features">
              <h3>Əsas xüsusiyyətlər</h3>
              <ul>
                <li v-for="(feature, idx) in service.features" :key="idx">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div class="service-benefits">
              <h3>Üstünlüklər</h3>
              <div class="benefits-grid">
                <div v-for="(benefit, idx) in service.benefits" :key="idx" class="benefit-item">
                  <div class="benefit-icon">{{ idx + 1 }}</div>
                  <p>{{ benefit }}</p>
                </div>
              </div>
            </div>

            <button class="btn-primary" @click="orderService(service.title)">Sifariş et</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '../composables/useScrollAnimation';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

const { t } = useI18n();
const router = useRouter();

useScrollAnimation();

const orderService = (serviceName: string) => {
  router.push({ path: '/contact', query: { service: serviceName } });
};

const services = [
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>`,
    title: t('services.cloud.title'),
    tagline: 'Miqyaslana bilən və təhlükəsiz bulud infrastrukturu',
    overview: 'Bulud server həllərimiz 99.9% əlçatanlıq, avtomatik miqyaslama və qabaqcıl təhlükəsizlik xüsusiyyətləri ilə enterprise səviyyəli infrastruktur təmin edir. Tətbiqlərinizi yüksək performanslı bulud platformamızda əminliklə yerləşdirin.',
    features: [
      '99.9% əlçatanlıq SLA zəmanəti',
      'Tələbə əsasən avtomatik miqyaslama',
      'Qabaqcıl DDoS müdafiəsi',
      'Avtomatik ehtiyat nüsxə və fəlakət bərpası',
      'Çox regionlu yerləşdirmə variantları',
      '24/7 monitorinq və dəstək',
      'SSD disklərlə yüksək sürət',
      'Elastik resurs idarəetməsi'
    ],
    benefits: [
      'İnfrastruktur xərclərini azaldın',
      'Ehtiyac olduqca dərhal miqyaslayın',
      'Təkmilləşdirilmiş təhlükəsizlik və uyğunluq',
      'Qlobal məzmun çatdırılması'
    ]
  },
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>`,
    title: t('services.email.title'),
    tagline: 'Biznesiniz üçün professional email',
    overview: 'Xüsusi domeninizlə enterprise səviyyəli email hostinqi. Qabaqcıl spam filtrasiyası, limitsiz saxlama və biznes alətləri ilə qüsursuz inteqrasiya daxildir.',
    features: [
      'Xüsusi domen email ünvanları',
      'Qabaqcıl spam və virus müdafiəsi',
      'Böyük poçt qutusu yaddaşı (50GB+)',
      'Mobil və masaüstü sinxronizasiyası',
      'Təqvim və əlaqə idarəetməsi',
      'Arxivləşdirmə və uyğunluq alətləri',
      'Microsoft Outlook inteqrasiyası',
      'Kütləvi email göndərmə imkanı'
    ],
    benefits: [
      'Professional brend təqdimatı',
      'Təhlükəsiz biznes ünsiyyəti',
      'Asan əməkdaşlıq alətləri',
      'Köçürmə yardımı daxildir'
    ]
  },
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>`,
    title: t('services.phone.title'),
    tagline: 'Müasir IP telefoniya həlli',
    overview: '3CX IP telefoniya sistemi tam vahid rabitə həlli təmin edir. İstənilən yerdən zəng edin və qəbul edin, CRM sistemləri ilə inteqrasiya edin və rabitə xərclərini azaldın.',
    features: [
      'Proqram və mobil tətbiqlər',
      'Zəng qeydi və analitika',
      'IVR və zəng növbələri',
      'CRM inteqrasiyası',
      'Video konfrans',
      'Səsli poçtdan emailə',
      'Zəng yönləndirmə və keçid',
      'Çoxsaylı daxili nömrələr'
    ],
    benefits: [
      'Telefoniya xərclərini 80%-ə qədər azaldın',
      'İstənilən yerdən işləyin',
      'Müştəri xidmətini təkmilləşdirin',
      'Asan idarəetmə interfeysi'
    ]
  },
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
      <line x1="6" y1="6" x2="6.01" y2="6"/>
      <line x1="6" y1="18" x2="6.01" y2="18"/>
    </svg>`,
    title: t('services.hosting.title'),
    tagline: 'Sürətli, etibarlı veb hostinq',
    overview: 'SSD yaddaş, pulsuz SSL sertifikatları və məşhur CMS platformaları üçün optimallaşdırılmış yüksək performanslı veb hostinq. Veb saytlar və veb tətbiqlər üçün ideal.',
    features: [
      'Daha sürətli performans üçün SSD yaddaş',
      'Pulsuz SSL sertifikatları',
      'Bir kliklə CMS quraşdırılması',
      'Gündəlik avtomatik ehtiyat nüsxələr',
      'CDN inteqrasiyası',
      'Email hostinq daxildir',
      'cPanel idarəetmə paneli',
      'WordPress optimallaşdırması'
    ],
    benefits: [
      'Şimşək sürətində yükləmə',
      'Təkmilləşdirilmiş SEO performansı',
      'Təhlükəsiz hostinq mühiti',
      'Ekspert texniki dəstək'
    ]
  },
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 1v6m0 6v6"/>
      <path d="M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24"/>
      <path d="M1 12h6m6 0h6"/>
      <path d="M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"/>
    </svg>`,
    title: t('services.ad.title'),
    tagline: 'Mərkəzləşdirilmiş identifikasiya idarəetməsi',
    overview: 'Active Directory tətbiqi və idarəetmə xidmətləri. İstifadəçi autentifikasiyasını mərkəzləşdirin, icazələri idarə edin və təşkilatınızda təhlükəsizlik siyasətlərini tətbiq edin.',
    features: [
      'İstifadəçi və kompüter idarəetməsi',
      'Qrup Siyasəti tətbiqi',
      'Tək dəfə giriş (SSO)',
      'LDAP inteqrasiyası',
      'Çox faktorlu autentifikasiya',
      'Audit və uyğunluq hesabatları',
      'Domen nəzarətçisi idarəetməsi',
      'İstifadəçi hüquqlarının idarəsi'
    ],
    benefits: [
      'Sadələşdirilmiş istifadəçi idarəetməsi',
      'Gücləndirilmiş təhlükəsizlik nəzarəti',
      'Azaldılmış IT yükü',
      'Daha yaxşı uyğunluq'
    ]
  },
  {
    icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>`,
    title: t('services.outsourcing.title'),
    tagline: 'Tam IT infrastruktur idarəetməsi',
    overview: 'Texnologiya infrastrukturunuzun bütün aspektlərini əhatə edən tam IT autsorsinq xidmətləri. Yardım masası dəstəyindən strateji IT planlaşdırmasına qədər hamısını biz idarə edirik.',
    features: [
      '24/7 yardım masası dəstəyi',
      'İnfrastruktur monitorinqi',
      'Təhlükəsizlik idarəetməsi',
      'Proqram təminatı yeniləmələri',
      'IT strategiyası məsləhəti',
      'Təchizatçı idarəetməsi',
      'Proaktiv sistem baxımı',
      'IT büdcə planlaması'
    ],
    benefits: [
      'Proqnozlaşdırıla bilən aylıq xərclər',
      'Ekspert komandaya çıxış',
      'Əsas biznesə diqqət yetirin',
      'Proaktiv texniki xidmət'
    ]
  }
];
</script>

<style scoped>
.services-page {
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

.services-detail {
  background: var(--color-bg-light);
}

.service-detail-card {
  background: var(--color-bg-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  margin-bottom: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
}

.service-detail-content > * {
  margin-bottom: var(--spacing-xl);
}

.service-detail-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  padding-bottom: var(--spacing-xl);
  border-bottom: 2px solid rgba(255, 87, 34, 0.1);
}

.service-icon-large {
  flex-shrink: 0;
}

.service-detail-header h2 {
  font-size: 2rem;
  margin-bottom: var(--spacing-xs);
}

.service-tagline {
  font-size: 1.1rem;
  color: var(--color-text-gray);
}

.service-description h3,
.service-features h3,
.service-benefits h3 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-primary);
}

.service-description p {
  line-height: 1.8;
  color: var(--color-text-gray);
}

.service-features ul {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-md);
}

.service-features li {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--color-text-dark);
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-lg);
}

.benefit-item {
  display: flex;
  align-items: start;
  gap: var(--spacing-md);
}

.benefit-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.benefit-item p {
  color: var(--color-text-gray);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .service-detail-header {
    flex-direction: column;
    text-align: center;
  }

  .service-features ul,
  .benefits-grid {
    grid-template-columns: 1fr;
  }
}
</style>
