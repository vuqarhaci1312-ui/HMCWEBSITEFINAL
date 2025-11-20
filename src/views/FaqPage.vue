<template>
  <div class="faq-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">{{ $t('faq.title') }}</h1>
        <p class="fade-in">{{ $t('faq.subtitle') }}</p>
      </div>
    </div>

    <section class="faq-content section">
      <div class="container">
        <div class="faq-categories">
          <button
            v-for="(category, index) in categories"
            :key="index"
            @click="activeCategory = index"
            :class="{ 'active': activeCategory === index }"
            class="category-btn"
          >
            {{ category.name }}
          </button>
        </div>

        <div class="faq-list">
          <div
            v-for="(item, index) in categories[activeCategory].items"
            :key="index"
            class="faq-item fade-in"
          >
            <button
              @click="toggleItem(index)"
              class="faq-question"
              :class="{ 'active': activeItem === index }"
            >
              <span>{{ item.question }}</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                :class="{ 'rotated': activeItem === index }"
              >
                <polyline points="6 9 12 15 18 9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <transition name="accordion">
              <div v-if="activeItem === index" class="faq-answer">
                <p>{{ item.answer }}</p>
              </div>
            </transition>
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

const activeCategory = ref(0);
const activeItem = ref<number | null>(null);

const toggleItem = (index: number) => {
  activeItem.value = activeItem.value === index ? null : index;
};

const categories = [
  {
    name: 'Ümumi Xidmətlər',
    items: [
      {
        question: 'HMC Company hansı xidmətləri təqdim edir?',
        answer: 'Biz kompleks IT həlləri təqdim edirik: bulud serverləri, korporativ email, IP telefon (3CX), web hosting, Active Directory, IT autsorsinq, təhlükəsizlik həlləri, backup, monitoring və infrastruktur məsləhətləri.'
      },
      {
        question: '24/7 dəstək təqdim edirsinizmi?',
        answer: 'Bəli, biznesinizin fasiləsiz fəaliyyətini təmin etmək üçün bütün xidmətlərimiz üçün gecə-gündüz texniki dəstək və monitoring təqdim edirik.'
      },
      {
        question: 'Mövcud infrastrukturumuzu köçürməkdə kömək edə bilərsinizmi?',
        answer: 'Əlbəttə! Minimal dayanma müddəti ilə tam miqrasiya dəstəyi təqdim edir, platformamıza rahat keçidi təmin edirik.'
      }
    ]
  },
  {
    name: 'Təhlükəsizlik və Uyğunluq',
    items: [
      {
        question: 'Məlumat təhlükəsizliyini necə təmin edirsiniz?',
        answer: 'Korporativ səviyyəli təhlükəsizlik tədbirləri həyata keçiririk: şifrələmə, DDoS müdafiəsi, mütəmadi təhlükəsizlik auditləri və beynəlxalq standartlara uyğunluq.'
      },
      {
        question: 'Xidmətləriniz GDPR-a uyğundur?',
        answer: 'Bəli, bütün xidmətlərimiz GDPR və digər beynəlxalq məlumat müdafiəsi qaydalarına uyğun olaraq dizayn edilmişdir.'
      },
      {
        question: 'Backup və fəlakət bərpası təmin edirsinizmi?',
        answer: 'Bəli, məlumatlarınızı qorumaq üçün avtomatik backup həlləri və kompleks fəlakət bərpası planları təqdim edirik.'
      }
    ]
  },
  {
    name: 'Qiymətlər və Ödənişlər',
    items: [
      {
        question: 'Qiymətlər necə strukturlaşdırılıb?',
        answer: 'Ehtiyaclarınıza uyğun çevik qiymət modelləri təklif edirik: aylıq abunəliklər, illik planlar və fərdi korporativ paketlər.'
      },
      {
        question: 'Quraşdırma haqqı varmı?',
        answer: 'Quraşdırma haqqları xidmətə görə dəyişir. Sizin spesifik tələblərinizə əsasən təfərrüatlı qiymət təklifi üçün bizimlə əlaqə saxlayın.'
      },
      {
        question: 'Hansı ödəniş üsullarını qəbul edirsiniz?',
        answer: 'Bank köçürmələri, kredit kartları qəbul edirik və korporativ müştərilər üçün faktura tərtib edə bilərik.'
      }
    ]
  },
  {
    name: 'SLA və Dəstək',
    items: [
      {
        question: 'Uptime zəmanətiniz nədir?',
        answer: 'Kompleks SLA ilə dəstəklənən bulud və hosting xidmətlərimiz üçün 99.9% uptime zəmanəti veririk.'
      },
      {
        question: 'Dəstək sorğularına nə qədər tez cavab verirsiniz?',
        answer: 'Kritik problemlər 1 saat ərzində, yüksək prioritetli məsələlər 4 saat ərzində, standart sorğular isə 24 saat ərzində həll olunur.'
      },
      {
        question: 'SLA-nı fərdiləşdirmək mümkündürmü?',
        answer: 'Bəli, spesifik tələbləri olan korporativ müştərilər üçün fərdiləşdirilmiş SLA variantları təklif edirik.'
      }
    ]
  },
  {
    name: 'Texniki Təfərrüatlar',
    items: [
      {
        question: 'Serverləriniz harada yerləşir?',
        answer: 'Serverlərimiz ehtiyat üçün bir neçə coğrafi məkanda yerləşən Tier III+ data mərkəzlərindədir.'
      },
      {
        question: 'Resursları lazım olduqda artıra bilərəmmi?',
        answer: 'Bəli, bütün bulud xidmətlərimiz artan ehtiyaclarınızı ödəmək üçün ani miqyaslandırmanı dəstəkləyir.'
      },
      {
        question: 'Hibrid bulud konfiqurasiyalarını dəstəkləyirsinizmi?',
        answer: 'Bəli, hibrid bulud həlləri üçün mövcud on-premise infrastrukturunuzla inteqrasiya edə bilərik.'
      }
    ]
  },
  {
    name: 'IT Autsorsinq',
    items: [
      {
        question: 'IT autsorsinqə nələr daxildir?',
        answer: 'IT autsorsinqimiz help desk dəstəyi, infrastruktur idarəetməsi, təhlükəsizlik monitorinqi, proqram yeniləmələri, vendor idarəetməsi və strateji IT planlaşdırmasını əhatə edir.'
      },
      {
        question: 'Spesifik IT funksiyalarını autsorsinq edə bilərikmi?',
        answer: 'Bəli, ehtiyaclarınıza əsasən konkret xidmətləri seçməyə imkan verən modul autsorsinq variantları təqdim edirik.'
      },
      {
        question: 'IT fövqəladə hallarını necə idarə edirsiniz?',
        answer: 'Kritik hadisələri dərhal həll etmək üçün 24/7 əlçatan xüsusi təcili cavab komandalarımız var.'
      }
    ]
  }
];
</script>

<style scoped>
.faq-page {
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

.faq-content {
  background: var(--color-bg-light);
}

.faq-categories {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  justify-content: center;
  margin-bottom: var(--spacing-3xl);
}

.category-btn {
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: 50px;
  background: var(--color-bg-white);
  color: var(--color-text-dark);
  font-weight: 600;
  border: 2px solid transparent;
  transition: all var(--transition-fast);
}

.category-btn:hover {
  border-color: var(--color-primary);
}

.category-btn.active {
  background: var(--color-primary);
  color: white;
}

.faq-list {
  max-width: 900px;
  margin: 0 auto;
}

.faq-item {
  background: var(--color-bg-white);
  border-radius: var(--border-radius-lg);
  margin-bottom: var(--spacing-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-fast);
}

.faq-item:hover {
  box-shadow: var(--shadow-md);
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg) var(--spacing-xl);
  text-align: left;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text-dark);
  transition: all var(--transition-fast);
}

.faq-question:hover {
  color: var(--color-primary);
}

.faq-question.active {
  color: var(--color-primary);
}

.faq-question svg {
  flex-shrink: 0;
  transition: transform var(--transition-fast);
}

.faq-question svg.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 var(--spacing-xl) var(--spacing-lg);
  color: var(--color-text-gray);
  line-height: 1.8;
}

.accordion-enter-active,
.accordion-leave-active {
  transition: all var(--transition-normal);
  overflow: hidden;
}

.accordion-enter-from,
.accordion-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}

.accordion-enter-to,
.accordion-leave-from {
  opacity: 1;
  max-height: 500px;
}

@media (max-width: 768px) {
  .faq-categories {
    flex-direction: column;
    align-items: stretch;
  }

  .category-btn {
    width: 100%;
    text-align: center;
  }

  .faq-question {
    font-size: 1rem;
    padding: var(--spacing-md);
  }
}
</style>
