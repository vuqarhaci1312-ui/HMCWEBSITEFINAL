<template>
  <div class="legal-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">Hüquqi Məlumat</h1>
        <p class="fade-in">Məxfilik, Şərtlər və Siyasətlər</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="legal-nav fade-in">
          <button
            v-for="(section, index) in sections"
            :key="index"
            @click="activeSection = index"
            :class="{ 'active': activeSection === index }"
            class="legal-nav-btn"
          >
            {{ section.title }}
          </button>
        </div>

        <div class="legal-content fade-in">
          <div v-if="activeSection === 0" class="section-content">
            <h2>Məxfilik Siyasəti</h2>
            <p class="update-date">Son yenilənmə: 15 Mart 2024</p>

            <h3>1. Giriş</h3>
            <p>HMC Company ("biz", "bizim") olaraq, şəxsi məlumatlarınızın məxfiliyini qorumağı öhdəliyimiz hesab edirik. Bu Məxfilik Siyasəti, xidmətlərimizdən istifadə edərkən hansı məlumatların toplandığını, necə istifadə edildiyini və necə qorunduğunu izah edir.</p>

            <h3>2. Topladığımız Məlumatlar</h3>
            <p>Biz aşağıdakı məlumat növlərini toplaya bilərik:</p>
            <ul>
              <li><strong>Şəxsi İdentifikasiya Məlumatları:</strong> Ad, soyad, email ünvanı, telefon nömrəsi, şirkət məlumatları</li>
              <li><strong>Texniki Məlumatlar:</strong> IP ünvanı, brauzer növü, cihaz məlumatları, cookie məlumatları</li>
              <li><strong>İstifadə Məlumatları:</strong> Xidmətlərimizdən necə istifadə etdiyiniz haqqında məlumatlar</li>
              <li><strong>Ödəniş Məlumatları:</strong> Faktura ünvanı və ödəniş tarixçəsi (bank məlumatları saxlanmır)</li>
            </ul>

            <h3>3. Məlumatların İstifadəsi</h3>
            <p>Topladığımız məlumatları aşağıdakı məqsədlər üçün istifadə edirik:</p>
            <ul>
              <li>Xidmətlərin təmin edilməsi və dəstək göstərilməsi</li>
              <li>Hesab idarəçiliyi və təhlükəsizlik</li>
              <li>Faktura və ödəniş proseslərinin aparılması</li>
              <li>Xidmət keyfiyyətinin təkmilləşdirilməsi</li>
              <li>Qanuni öhdəliklərin yerinə yetirilməsi</li>
              <li>Marketing və məlumatlandırma (razılığınız əsasında)</li>
            </ul>

            <h3>4. Məlumat Təhlükəsizliyi</h3>
            <p>Biz məlumatlarınızın təhlükəsizliyini təmin etmək üçün müasir texnologiyalar və təcrübələrdən istifadə edirik:</p>
            <ul>
              <li>SSL/TLS şifrələmə</li>
              <li>Firewall və DDoS müdafiəsi</li>
              <li>Təhlükəsizlik auditləri və monitoring</li>
              <li>Məhdud giriş nəzarəti</li>
              <li>Mütəmadi backup və fəlakət bərpası planları</li>
            </ul>

            <h3>5. Məlumat Paylaşımı</h3>
            <p>Şəxsi məlumatlarınızı üçüncü tərəflərlə aşağıdakı hallarda paylaşa bilərik:</p>
            <ul>
              <li>Sizin açıq razılığınızla</li>
              <li>Qanuni tələblər və məhkəmə qərarları əsasında</li>
              <li>Xidmət təminatçıları ilə (məsələn, hosting, ödəniş sistemləri)</li>
              <li>Şirkət birləşmələri və ya satışları zamanı</li>
            </ul>

            <h3>6. Sizin Hüquqlarınız</h3>
            <p>GDPR və digər məlumat müdafiə qanunları əsasında sizin aşağıdakı hüquqlarınız var:</p>
            <ul>
              <li>Məlumatlarınıza giriş hüququ</li>
              <li>Məlumatların düzəldilməsi hüququ</li>
              <li>Məlumatların silinməsi hüququ ("unudulmaq hüququ")</li>
              <li>Emal prosesinin məhdudlaşdırılması hüququ</li>
              <li>Məlumat daşınma hüququ</li>
              <li>Etiraz hüququ</li>
            </ul>

            <h3>7. Məlumatların Saxlanma Müddəti</h3>
            <p>Şəxsi məlumatlarınızı yalnız lazım olan müddət ərzində saxlayırıq. Bu müddət xidmət növünə, qanuni tələblərə və iş məqsədlərinə əsasən dəyişə bilər.</p>

            <h3>8. Əlaqə</h3>
            <p>Məxfilik siyasətimizlə bağlı suallarınız varsa, bizimlə əlaqə saxlayın:</p>
            <p>Email: info@hmc.az<br>Telefon: +994 12 310 55 11<br>Ünvan: Bakı, Əhməd Rəcəbli küçəsi, Çinar Park Biznes Mərkəzi</p>
          </div>

          <div v-if="activeSection === 1" class="section-content">
            <h2>İstifadə Şərtləri</h2>
            <p class="update-date">Son yenilənmə: 15 Mart 2024</p>

            <h3>1. Şərtlərin Qəbulu</h3>
            <p>HMC Company xidmətlərindən istifadə etməklə, bu İstifadə Şərtlərini qəbul etmiş olursunuz. Əgər bu şərtlərlə razı deyilsinizsə, xidmətlərimizdən istifadə etməməlisiniz.</p>

            <h3>2. Xidmət Təsviri</h3>
            <p>HMC Company aşağıdakı IT xidmətlərini təqdim edir:</p>
            <ul>
              <li>Cloud Server və Virtual Server həlləri</li>
              <li>Korporativ Email və Microsoft 365 xidmətləri</li>
              <li>IP Telefon (3CX) sistemləri</li>
              <li>Web Hosting və Domain xidmətləri</li>
              <li>Active Directory və şəbəkə idarəetməsi</li>
              <li>IT Outsourcing və texniki dəstək</li>
              <li>Təhlükəsizlik həlləri və monitoring</li>
            </ul>

            <h3>3. Hesab və Qeydiyyat</h3>
            <ul>
              <li>Xidmətlərimizdən istifadə üçün hesab yaratmalısınız</li>
              <li>Hesab məlumatlarınızın düzgünlüyündən və gizliliyindən məsuliyyət daşıyırsınız</li>
              <li>Hesabınızda baş verən bütün fəaliyyətlər üçün məsulsunuz</li>
              <li>İcazəsiz giriş hallarını dərhal bizə bildirməlisiniz</li>
            </ul>

            <h3>4. İstifadə Qaydaları</h3>
            <p>Xidmətlərimizdən istifadə edərkən aşağıdakıları etməməlisiniz:</p>
            <ul>
              <li>Qanunsuz fəaliyyətlər həyata keçirmək</li>
              <li>Virus, zərərli proqram və ya digər təhlükəli kod yaymaq</li>
              <li>Başqa istifadəçilərin xidmətdən istifadəsinə mane olmaq</li>
              <li>Sistemə icazəsiz giriş cəhdləri etmək</li>
              <li>Spam göndərmək və ya kütləvi məktublar yaymaq</li>
              <li>Müəllif hüquqlarını pozmaق</li>
            </ul>

            <h3>5. Ödəniş və Faktura</h3>
            <ul>
              <li>Xidmət haqqları saytımızda göstərilən qiymətlərə uyğun hesablanır</li>
              <li>Ödənişlər aylıq, illik və ya razılaşdırılmış şəkildə aparılır</li>
              <li>Ödəniş vaxtında edilmədiyi halda xidmət dayandırıla bilər</li>
              <li>Geri ödəmə siyasəti xidmət növünə görə dəyişir</li>
            </ul>

            <h3>6. Xidmət Səviyyəsi Sazişi (SLA)</h3>
            <ul>
              <li>99.9% uptime zəmanəti təqdim edirik</li>
              <li>Planlı təmir işləri əvvəlcədən bildiriləcək</li>
              <li>24/7 texniki dəstək təmin edilir</li>
              <li>Kritik problemlər 1 saat ərzində cavablandırılır</li>
            </ul>

            <h3>7. Məsuliyyət Məhdudiyyətləri</h3>
            <p>HMC Company aşağıdakı hallarda məsuliyyət daşımır:</p>
            <ul>
              <li>Üçüncü tərəf xidmətlərinin çatışmazlığı</li>
              <li>İstifadəçi səhvləri və məlumat itkisi</li>
              <li>Force majeure halları</li>
              <li>İnternet provayderi problemləri</li>
            </ul>

            <h3>8. Müqavilənin Ləğvi</h3>
            <ul>
              <li>İstədiyiniz vaxt xidməti ləğv edə bilərsiniz</li>
              <li>Şərtlər pozulduqda biz müqaviləni ləğv edə bilərik</li>
              <li>Ləğv halında məlumatlarınız 30 gün saxlanılır</li>
            </ul>

            <h3>9. Dəyişikliklər</h3>
            <p>Bu şərtləri istədiyimiz vaxt dəyişdirmək hüququnu özümüzdə saxlayırıq. Dəyişikliklər saytda dərc edildikdən sonra qüvvəyə minir.</p>
          </div>

          <div v-if="activeSection === 2" class="section-content">
            <h2>Cookie Siyasəti</h2>
            <p class="update-date">Son yenilənmə: 15 Mart 2024</p>

            <h3>1. Cookie Nədir?</h3>
            <p>Cookie-lər veb saytları ziyarət edərkən brauzerinizə yerləşdirilən kiçik mətn fayllarıdır. Bu fayllar saytın düzgün işləməsinə və istifadəçi təcrübəsinin təkmilləşdirilməsinə kömək edir.</p>

            <h3>2. Cookie Növləri</h3>

            <h4>2.1. Vacib Cookie-lər</h4>
            <p>Bu cookie-lər saytın əsas funksiyalarının işləməsi üçün zəruridir:</p>
            <ul>
              <li><strong>Session Cookie-ləri:</strong> Hesabınıza daxil olarkən sizin kim olduğunuzu yadda saxlayır</li>
              <li><strong>Təhlükəsizlik Cookie-ləri:</strong> Fırıldaqçılığın qarşısını alır və hesabınızı qoruyur</li>
              <li><strong>Yük balanslaşdırma:</strong> Serverlərin effektiv işləməsini təmin edir</li>
            </ul>

            <h4>2.2. Funksional Cookie-lər</h4>
            <p>Bu cookie-lər təkmilləşdirilmiş funksionallıq təmin edir:</p>
            <ul>
              <li><strong>Dil seçimi:</strong> Seçdiyiniz dili yadda saxlayır</li>
              <li><strong>İstifadəçi parametrləri:</strong> Şəxsi tənzimləmələrinizi saxlayır</li>
              <li><strong>Form məlumatları:</strong> Doldurduğunuz formları yadda saxlayır</li>
            </ul>

            <h4>2.3. Analitik Cookie-lər</h4>
            <p>Saytdan necə istifadə edildiyini anlamağa kömək edir:</p>
            <ul>
              <li>Ən çox ziyarət edilən səhifələr</li>
              <li>İstifadəçi davranışı və marşrutlar</li>
              <li>Performans və yükləmə sürəti</li>
              <li>Xəta və problem təhlili</li>
            </ul>

            <h4>2.4. Marketing Cookie-ləri</h4>
            <p>İntereslərinizə uyğun məzmun göstərmək üçün istifadə olunur:</p>
            <ul>
              <li>Reklamların fərdiləşdirilməsi</li>
              <li>Kampaniya effektivliyinin ölçülməsi</li>
              <li>Sosial media inteqrasiyası</li>
            </ul>

            <h3>3. İstifadə Etdiyimiz Cookie-lər</h3>
            <table class="cookie-table">
              <thead>
                <tr>
                  <th>Cookie Adı</th>
                  <th>Növü</th>
                  <th>Məqsəd</th>
                  <th>Müddət</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>session_id</td>
                  <td>Vacib</td>
                  <td>İstifadəçi sessiyası</td>
                  <td>Session</td>
                </tr>
                <tr>
                  <td>csrf_token</td>
                  <td>Vacib</td>
                  <td>Təhlükəsizlik</td>
                  <td>Session</td>
                </tr>
                <tr>
                  <td>language</td>
                  <td>Funksional</td>
                  <td>Dil seçimi</td>
                  <td>1 il</td>
                </tr>
                <tr>
                  <td>theme</td>
                  <td>Funksional</td>
                  <td>Tema seçimi</td>
                  <td>1 il</td>
                </tr>
                <tr>
                  <td>_ga</td>
                  <td>Analitik</td>
                  <td>Google Analytics</td>
                  <td>2 il</td>
                </tr>
              </tbody>
            </table>

            <h3>4. Cookie İdarəetməsi</h3>
            <p>Cookie-ləri aşağıdakı yollarla idarə edə bilərsiniz:</p>

            <h4>4.1. Brauzer Parametrləri</h4>
            <p>Əksər brauzerlər cookie-ləri idarə etməyə imkan verir:</p>
            <ul>
              <li><strong>Chrome:</strong> Ayarlar > Məxfilik və Təhlükəsizlik > Cookie-lər</li>
              <li><strong>Firefox:</strong> Seçimlər > Məxfilik və Təhlükəsizlik > Cookie-lər</li>
              <li><strong>Safari:</strong> Parametrlər > Məxfilik > Cookie-ləri İdarə Et</li>
              <li><strong>Edge:</strong> Ayarlar > Cookie-lər və sayt icazələri</li>
            </ul>

            <h4>4.2. Cookie Razılıq Alətləri</h4>
            <p>Saytımızda cookie razılıq bannerindən istifadə edərək cookie növlərini seçə bilərsiniz.</p>

            <h3>5. Üçüncü Tərəf Cookie-ləri</h3>
            <p>Biz aşağıdakı üçüncü tərəf xidmətlərindən istifadə edirik:</p>
            <ul>
              <li><strong>Google Analytics:</strong> İstifadəçi statistikası</li>
              <li><strong>Google Tag Manager:</strong> Marketing alətləri</li>
              <li><strong>Social Media:</strong> Facebook, LinkedIn, Instagram paylaşımları</li>
            </ul>

            <h3>6. Cookie-ləri Rədd Etmənin Təsiri</h3>
            <p>Cookie-ləri söndürdükdə:</p>
            <ul>
              <li>Bəzi funksiyalar işləməyə bilər</li>
              <li>Hər dəfə dil seçməli olacaqsınız</li>
              <li>Şəxsiləşdirilmiş məzmun göstərilməyəcək</li>
              <li>Hesaba daxil olma problemləri yarana bilər</li>
            </ul>

            <h3>7. Siyasət Dəyişiklikləri</h3>
            <p>Bu cookie siyasətini vaxtaşırı yeniləyə bilərik. Dəyişikliklər bu səhifədə dərc ediləcək və yeni cookie-lər əlavə edilərsə sizə bildiriləcək.</p>

            <h3>8. Əlaqə</h3>
            <p>Cookie siyasətimizlə bağlı suallarınız varsa:</p>
            <p>Email: info@hmc.az<br>Telefon: +994 12 310 55 11</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const activeSection = ref(0);

const sections = [
  { title: 'Məxfilik Siyasəti' },
  { title: 'İstifadə Şərtləri' },
  { title: 'Cookie Siyasəti' }
];
</script>

<style scoped>
.legal-page {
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

.legal-nav {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-3xl);
  flex-wrap: wrap;
}

.legal-nav-btn {
  padding: var(--spacing-md) var(--spacing-2xl);
  border-radius: 50px;
  background: var(--color-bg-white);
  color: var(--color-text-dark);
  font-weight: 600;
  font-size: 1rem;
  border: 2px solid transparent;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}

.legal-nav-btn:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.legal-nav-btn.active {
  background: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-md);
}

.legal-content {
  max-width: 900px;
  margin: 0 auto;
  background: var(--color-bg-white);
  padding: var(--spacing-3xl);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-md);
}

.section-content h2 {
  color: var(--color-primary);
  font-size: 2.5rem;
  margin-bottom: var(--spacing-md);
}

.update-date {
  color: var(--color-text-gray);
  font-style: italic;
  margin-bottom: var(--spacing-2xl);
}

.section-content h3 {
  color: var(--color-text-dark);
  font-size: 1.8rem;
  margin-top: var(--spacing-2xl);
  margin-bottom: var(--spacing-md);
}

.section-content h4 {
  color: var(--color-text-dark);
  font-size: 1.4rem;
  margin-top: var(--spacing-lg);
  margin-bottom: var(--spacing-sm);
}

.section-content p {
  color: var(--color-text-gray);
  line-height: 1.8;
  margin-bottom: var(--spacing-md);
}

.section-content ul {
  margin-left: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
}

.section-content li {
  color: var(--color-text-gray);
  line-height: 1.8;
  margin-bottom: var(--spacing-sm);
}

.section-content strong {
  color: var(--color-text-dark);
  font-weight: 600;
}

.cookie-table {
  width: 100%;
  border-collapse: collapse;
  margin: var(--spacing-lg) 0;
}

.cookie-table th,
.cookie-table td {
  padding: var(--spacing-md);
  text-align: left;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.cookie-table th {
  background: var(--color-primary);
  color: white;
  font-weight: 600;
}

.cookie-table tr:hover {
  background: rgba(255, 87, 34, 0.05);
}

@media (max-width: 768px) {
  .legal-content {
    padding: var(--spacing-xl);
  }

  .section-content h2 {
    font-size: 2rem;
  }

  .section-content h3 {
    font-size: 1.5rem;
  }

  .legal-nav {
    flex-direction: column;
  }

  .legal-nav-btn {
    width: 100%;
  }

  .cookie-table {
    font-size: 0.85rem;
  }

  .cookie-table th,
  .cookie-table td {
    padding: var(--spacing-sm);
  }
}
</style>
