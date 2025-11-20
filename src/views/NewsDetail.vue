<template>
  <div class="news-detail-page">
    <div class="page-header">
      <div class="container">
        <div class="meta-info">
          <span class="date">{{ post?.date }}</span>
          <span class="category">{{ post?.category }}</span>
        </div>
        <h1 class="fade-in">{{ post?.title }}</h1>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="content-wrapper fade-in">
          <div class="featured-image" v-if="post?.image" :style="{ backgroundImage: `url(${post.image})` }"></div>
          <div class="content" v-html="post?.content"></div>
          <router-link to="/news" class="back-button">← Xəbərlərə qayıt</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const route = useRoute();
const post = ref<any>(null);

const blogPosts = [
  {
    id: 1,
    title: '2025-ci ildə Süni İntellekt və Biznes Transformasiyası',
    excerpt: 'Süni intellekt texnologiyaları biznes proseslərini necə dəyişir və şirkətlərə hansı imkanlar yaradır.',
    date: '15 Yanvar 2025',
    category: 'Texnologiya',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    content: `
      <h2>Süni İntellekt: Gələcəyin Texnologiyası Bu Gündən Başlayır</h2>
      <p>2025-ci il süni intellekt texnologiyalarının biznes dünyasında tam inteqrasiyası ili kimi qiymətləndirilir. HMC Company olaraq müştərilərimizə ən son AI həllərini təqdim edirik.</p>

      <h3>AI-nin Biznesə Təsiri</h3>
      <p>Süni intellekt artıq sadəcə gələcəyin texnologiyası deyil. Bu gün minlərlə şirkət AI vasitəsilə:</p>
      <ul>
        <li>Müştəri xidmətini avtomatlaşdırır (chatbotlar, virtual assistentlər)</li>
        <li>Məlumat analizi və proqnozlaşdırma aparır</li>
        <li>Biznes proseslərini optimallaşdırır</li>
        <li>Marketinq kampaniyalarını fərdiləşdirir</li>
        <li>Təhlükəsizlik sistemlərini gücləndirir</li>
      </ul>

      <h3>HMC Company AI Həlləri</h3>
      <p>Biz müştərilərimizə aşağıdakı AI xidmətlərini təklif edirik:</p>
      <ul>
        <li>AI-əsaslı chatbot sistemlərinin qurulması</li>
        <li>Maşın öyrənməsi modellərinin inteqrasiyası</li>
        <li>Big Data analizi və vizuallaşdırma</li>
        <li>Prediktiv analitika sistemləri</li>
      </ul>

      <h3>Nəticə</h3>
      <p>Süni intellekt texnologiyaları artıq lüks deyil, zərurətdir. Rəqiblərinizə qarşı üstünlük əldə etmək və biznesinizi gələcəyə hazırlamaq üçün AI həllərindən istifadə edin.</p>
    `
  },
  {
    id: 2,
    title: 'Cloud Computing 2025: Bulud Texnologiyalarının Gələcəyi',
    excerpt: 'Bulud serverlər və cloud həllər 2025-ci ildə bizneslərin infrastrukturunu necə formalaşdırır.',
    date: '10 Yanvar 2025',
    category: 'Cloud',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
    content: `
      <h2>Bulud Texnologiyaları: İT İnfrastrukturunun Gələcəyi</h2>
      <p>2025-ci ildə bulud texnologiyaları artıq standart hala gəlib. HMC Company olaraq ən etibarlı və təhlükəsiz cloud həllərini təqdim edirik.</p>

      <h3>Niyə Bulud Serverlər?</h3>
      <ul>
        <li><strong>Miqyaslanma:</strong> Ehtiyacınıza görə resursları artırın və ya azaldın</li>
        <li><strong>Qənaət:</strong> Fiziki server xərcləri və texniki personal xərclərindən azad olun</li>
        <li><strong>Etibarlılıq:</strong> 99.9% uptime zəmanəti</li>
        <li><strong>Təhlükəsizlik:</strong> Peşəkar data mərkəzlərində qorunan məlumatlar</li>
        <li><strong>Çeviklik:</strong> İstənilən yerdən istənilən cihazdan giriş</li>
      </ul>

      <h3>HMC Cloud Həlləri</h3>
      <p>Bizim cloud xidmətlərimiz:</p>
      <ul>
        <li>VPS və Dedicated Server həlləri</li>
        <li>Cloud Backup və Disaster Recovery</li>
        <li>Cloud Storage həlləri</li>
        <li>Hybrid Cloud infrastrukturu</li>
        <li>24/7 monitorinq və dəstək</li>
      </ul>

      <h3>Migration Xidmətləri</h3>
      <p>Mövcud infrastrukturunuzu buluda köçürmək istəyirsiniz? HMC komandası sıfır downtime ilə migration prosesini həyata keçirir.</p>
    `
  },
  {
    id: 3,
    title: 'Kibertəhlükəsizlik 2025: Yeni Təhlükələr və Müdafiə Üsulları',
    excerpt: 'Rəqəmsal təhlükələrdən qorunmaq üçün 2025-ci ildə tətbiq edilməli olan təhlükəsizlik strategiyaları.',
    date: '5 Yanvar 2025',
    category: 'Təhlükəsizlik',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
    content: `
      <h2>Kibertəhlükəsizlik: Biznesinizi Rəqəmsal Təhlükələrdən Qoruyun</h2>
      <p>2025-ci ildə kibertəhlükələr daha sofistike hala gəlir. HMC Company olaraq biznesinizi maksimum qorumaq üçün kompleks təhlükəsizlik həlləri təklif edirik.</p>

      <h3>Əsas Təhlükələr</h3>
      <ul>
        <li>Ransomware hücumları</li>
        <li>Phishing və sosial mühəndislik</li>
        <li>DDoS hücumları</li>
        <li>İçəri təhlükələr</li>
        <li>Zero-day vulnerabilities</li>
      </ul>

      <h3>HMC Təhlükəsizlik Həlləri</h3>
      <p>Biznesinizi qorumaq üçün təklif etdiyimiz xidmətlər:</p>
      <ul>
        <li><strong>Firewall və IPS/IDS:</strong> Şəbəkə səviyyəsində qoruma</li>
        <li><strong>Antivirus və Endpoint Protection:</strong> Bütün cihazların qorunması</li>
        <li><strong>SIEM:</strong> Real-time təhlükə monitorinqi</li>
        <li><strong>Backup və Recovery:</strong> Məlumat itkisinin qarşısını alın</li>
        <li><strong>Security Audit:</strong> Zəifliklərin müəyyən edilməsi</li>
        <li><strong>Penetration Testing:</strong> Sistemlərin sınaqdan keçirilməsi</li>
      </ul>

      <h3>İşçi Təlimatı</h3>
      <p>Texniki həllərlə yanaşı, işçilərinizin kibertəhlükəsizlik sahəsində bilikli olması vacibdir. HMC security awareness trainingleri təşkil edir.</p>
    `
  },
  {
    id: 4,
    title: 'DevOps və CI/CD: Proqram Təminatının Sürətli İnkişafı',
    excerpt: 'DevOps metodologiyası və CI/CD praktikalarının 2025-ci ildəki əhəmiyyəti və tətbiqi.',
    date: '28 Dekabr 2024',
    category: 'DevOps',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
    content: `
      <h2>DevOps: Development və Operations-ın İnteqrasiyası</h2>
      <p>Müasir proqram təminatının inkişafında DevOps və CI/CD praktikalarının tətbiqi məhsuldarlığı əhəmiyyətli dərəcədə artırır.</p>

      <h3>DevOps Nədir?</h3>
      <p>DevOps development və operations komandalarının əməkdaşlığını təkmilləşdirən mədəniyyət və praktikalar toplusudur. Əsas məqsəd proqram təminatının daha sürətli və etibarlı şəkildə istehsal mühitinə çatdırılmasıdır.</p>

      <h3>CI/CD Pipeline</h3>
      <p>Continuous Integration və Continuous Deployment avtomatlaşdırılmış deployment prosesidir:</p>
      <ul>
        <li>Avtomatik test edilmə</li>
        <li>Kod keyfiyyətinin yoxlanması</li>
        <li>Avtomatik deployment</li>
        <li>Rollback mexanizmləri</li>
      </ul>

      <h3>HMC DevOps Xidmətləri</h3>
      <ul>
        <li>CI/CD pipeline qurulması</li>
        <li>Container orchestration (Kubernetes, Docker)</li>
        <li>Infrastructure as Code (Terraform, Ansible)</li>
        <li>Monitoring və logging sistemləri</li>
        <li>DevOps məsləhət xidmətləri</li>
      </ul>
    `
  },
  {
    id: 5,
    title: 'Mikroservislər Arxitekturası: Monolitdən Mikroservislərə Keçid',
    excerpt: 'Müasir proqram təminatında mikroservislər arxitekturasının üstünlükləri və tətbiq edilməsi.',
    date: '20 Dekabr 2024',
    category: 'Arxitektura',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
    content: `
      <h2>Mikroservislər: Miqyaslana Bilən və Çevik Arxitektura</h2>
      <p>Mikroservislər arxitekturası böyük tətbiqləri kiçik, müstəqil xidmətlərə bölməklə daha çevik və miqyaslana bilən sistem yaradır.</p>

      <h3>Mikroservislər vs Monolit</h3>
      <p><strong>Monolit Arxitektura:</strong> Bütün funksionallıqlar bir yerdə</p>
      <p><strong>Mikroservislər:</strong> Hər xidmət ayrıca deploy edilə və miqyaslana bilər</p>

      <h3>Üstünlüklər</h3>
      <ul>
        <li>Müstəqil deployment və miqyaslanma</li>
        <li>Texnologiya müxtəlifliyi</li>
        <li>Fault isolation (bir servisin səhvi digərlərinə təsir etmir)</li>
        <li>Komanda muxtariyyəti</li>
        <li>Daha sürətli inkişaf tsikli</li>
      </ul>

      <h3>Çətinliklər və Həllər</h3>
      <ul>
        <li><strong>Distributed sistemin mürəkkəbliyi:</strong> API Gateway, Service Mesh</li>
        <li><strong>Data idarəetməsi:</strong> Database per service pattern</li>
        <li><strong>Monitoring:</strong> Distributed tracing, centralized logging</li>
        <li><strong>Testing:</strong> Contract testing, chaos engineering</li>
      </ul>
    `
  },
  {
    id: 6,
    title: 'IP Telefon Sistemləri: 3CX ilə Müasir Kommunikasiya',
    excerpt: 'Korporativ şirkətlər üçün IP telefon sistemlərinin üstünlükləri və 3CX həllərinin tətbiqi.',
    date: '15 Dekabr 2024',
    category: 'Kommunikasiya',
    image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg',
    content: `
      <h2>IP Telefon: Ənənəvi Telefoniyadan Rəqəmsal Kommunikasiyaya</h2>
      <p>IP telefon sistemləri müasir biznesin kommunikasiya ehtiyaclarını qarşılayan, qənaət edən və çevik həllərdir.</p>

      <h3>IP Telefon Üstünlükləri</h3>
      <ul>
        <li><strong>Qənaət:</strong> Beynəlxalq zənglər internetdən keçir</li>
        <li><strong>Çeviklik:</strong> İstənilən yerdən zəng edin</li>
        <li><strong>İnteqrasiya:</strong> CRM və digər sistemlərlə inteqrasiya</li>
        <li><strong>Funksionallıq:</strong> IVR, call recording, call center funksiyaları</li>
        <li><strong>Miqyaslanma:</strong> Asanlıqla yeni istifadəçilər əlavə edin</li>
      </ul>

      <h3>3CX Phone System</h3>
      <p>HMC Company 3CX platinum partneridir. 3CX dünya üzrə ən populyar IP PBX həllidir:</p>
      <ul>
        <li>Web-based idarəetmə paneli</li>
        <li>Mobil və desktop tətbiqlər</li>
        <li>Video konfrans</li>
        <li>Live Chat və WhatsApp inteqrasiyası</li>
        <li>Hotel PMS inteqrasiyası</li>
      </ul>

      <h3>HMC 3CX Xidmətləri</h3>
      <ul>
        <li>3CX quraşdırılması və konfiqurasiyası</li>
        <li>Mövcud nömrələrin portlanması</li>
        <li>SIP trunk təminatı</li>
        <li>İşçi təlimləri</li>
        <li>24/7 texniki dəstək</li>
      </ul>
    `
  }
];

onMounted(() => {
  const id = parseInt(route.params.id as string);
  post.value = blogPosts.find(p => p.id === id) || blogPosts[0];
});
</script>

<style scoped>
.news-detail-page { padding-top: var(--header-height); }

.page-header {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}

.meta-info {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  margin-bottom: var(--spacing-md);
  font-size: 0.95rem;
  opacity: 0.9;
}

.date, .category {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: var(--border-radius-sm);
}

.content-wrapper {
  max-width: 900px;
  margin: 0 auto;
}

.featured-image {
  width: 100%;
  height: 400px;
  background-size: cover;
  background-position: center;
  border-radius: var(--border-radius-lg);
  margin-bottom: var(--spacing-2xl);
}

.content {
  background: var(--color-bg-white);
  padding: var(--spacing-2xl);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  line-height: 1.8;
  color: var(--color-text-dark);
}

.content :deep(h2) {
  color: var(--color-primary);
  font-size: 2rem;
  margin-top: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
}

.content :deep(h3) {
  color: var(--color-text-dark);
  font-size: 1.5rem;
  margin-top: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

.content :deep(p) {
  margin-bottom: var(--spacing-md);
  color: var(--color-text-gray);
}

.content :deep(ul) {
  margin: var(--spacing-md) 0;
  padding-left: var(--spacing-xl);
}

.content :deep(li) {
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-gray);
}

.content :deep(strong) {
  color: var(--color-text-dark);
  font-weight: 600;
}

.back-button {
  display: inline-block;
  margin-top: var(--spacing-xl);
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--color-primary);
  color: white;
  border-radius: var(--border-radius-md);
  text-decoration: none;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.back-button:hover {
  background: var(--color-primary-dark);
  transform: translateX(-4px);
}

@media (max-width: 768px) {
  .featured-image {
    height: 250px;
  }

  .content {
    padding: var(--spacing-lg);
  }

  .content :deep(h2) {
    font-size: 1.5rem;
  }

  .content :deep(h3) {
    font-size: 1.25rem;
  }
}
</style>