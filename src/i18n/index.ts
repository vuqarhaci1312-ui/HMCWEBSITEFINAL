import { createI18n } from 'vue-i18n';

const messages = {
  az: {
    nav: {
      about: 'Haqqımızda',
      services: 'Məhsul və Xidmətlər',
      marketing: 'Marketing',
      news: 'Xəbərlər və Blog',
      partners: 'Tərəfdaşlar',
      team: 'Team',
      contact: 'Əlaqə',
      support: 'Texniki Dəstək',
      faq: 'FAQ',
      legal: 'Hüquq',
      login: 'Daxil ol',
      signup: 'Qeydiyyat'
    },
    hero: {
      badge: 'YENİ',
      title: 'Korporativ IT Həlləri',
      subtitle: 'Bulud server, mail, hosting və tam IT outsourcing xidmətləri',
      description: 'Müəssisənizin rəqəmsal transformasiyasını peşəkar komandamızla həyata keçirin',
      cta: 'Başlayaq'
    },
    services: {
      title: 'Xidmətlərimiz',
      subtitle: 'Enterprise səviyyəli IT həllər',
      cloud: {
        title: 'Bulud Server',
        desc: 'Yüksək performanslı və təhlükəsiz bulud infrastruktur'
      },
      email: {
        title: 'Korporativ Mail',
        desc: 'Professional korporativ email həlləri'
      },
      phone: {
        title: '3CX IP Telefoniya',
        desc: 'Müasir IP əsaslı telefon sistemləri'
      },
      hosting: {
        title: 'Web Hosting',
        desc: 'Sürətli və etibarlı hosting xidmətləri'
      },
      ad: {
        title: 'Active Directory',
        desc: 'Mərkəzləşdirilmiş şəbəkə idarəetməsi'
      },
      outsourcing: {
        title: 'IT Outsourcing',
        desc: 'Tam IT infrastruktur dəstəyi'
      }
    },
    team: {
      title: 'Komandamız',
      subtitle: 'Peşəkar mütəxəssislər'
    },
    partners: {
      title: 'Tərəfdaşlarımız',
      subtitle: 'Etibarlı biznes partnyorları'
    },
    contact: {
      title: 'Əlaqə',
      subtitle: 'Bizimlə əlaqə saxlayın',
      name: 'Ad Soyad',
      email: 'Email',
      phone: 'Telefon',
      message: 'Mesajınız',
      send: 'Göndər'
    },
    faq: {
      title: 'Tez-tez verilən suallar',
      subtitle: 'Ən çox soruşulan suallar'
    },
    footer: {
      description: 'Professional IT xidmətləri və həllər',
      rights: 'Bütün hüquqlar qorunur'
    }
  },
  en: {
    nav: {
      about: 'About Us',
      services: 'Products & Services',
      marketing: 'Marketing',
      news: 'News & Blog',
      partners: 'Partners',
      team: 'Team',
      contact: 'Contact',
      support: 'Technical Support',
      faq: 'FAQ',
      legal: 'Legal',
      login: 'Log In',
      signup: 'Sign Up'
    },
    hero: {
      badge: 'NEW',
      title: 'Enterprise IT Solutions',
      subtitle: 'Cloud servers, email, hosting and complete IT outsourcing services',
      description: 'Transform your business digitally with our professional team',
      cta: 'Get Started'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Enterprise-level IT solutions',
      cloud: {
        title: 'Cloud Server',
        desc: 'High-performance and secure cloud infrastructure'
      },
      email: {
        title: 'Corporate Email',
        desc: 'Professional corporate email solutions'
      },
      phone: {
        title: '3CX IP Telephony',
        desc: 'Modern IP-based phone systems'
      },
      hosting: {
        title: 'Web Hosting',
        desc: 'Fast and reliable hosting services'
      },
      ad: {
        title: 'Active Directory',
        desc: 'Centralized network management'
      },
      outsourcing: {
        title: 'IT Outsourcing',
        desc: 'Complete IT infrastructure support'
      }
    },
    team: {
      title: 'Our Team',
      subtitle: 'Professional experts'
    },
    partners: {
      title: 'Our Partners',
      subtitle: 'Trusted business partners'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Get in touch with us',
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Your Message',
      send: 'Send'
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Most common questions'
    },
    footer: {
      description: 'Professional IT services and solutions',
      rights: 'All rights reserved'
    }
  },
  ru: {
    nav: {
      about: 'О нас',
      services: 'Продукты и Услуги',
      marketing: 'Маркетинг',
      news: 'Новости и Блог',
      partners: 'Партнеры',
      team: 'Команда',
      contact: 'Контакты',
      support: 'Техническая Поддержка',
      faq: 'FAQ',
      legal: 'Правовая информация',
      login: 'Войти',
      signup: 'Регистрация'
    },
    hero: {
      badge: 'НОВОЕ',
      title: 'Корпоративные IT Решения',
      subtitle: 'Облачные серверы, почта, хостинг и полный IT аутсорсинг',
      description: 'Цифровая трансформация вашего бизнеса с нашей профессиональной командой',
      cta: 'Начать'
    },
    services: {
      title: 'Наши Услуги',
      subtitle: 'IT решения корпоративного уровня',
      cloud: {
        title: 'Облачный Сервер',
        desc: 'Высокопроизводительная и безопасная облачная инфраструктура'
      },
      email: {
        title: 'Корпоративная Почта',
        desc: 'Профессиональные решения корпоративной электронной почты'
      },
      phone: {
        title: '3CX IP Телефония',
        desc: 'Современные телефонные системы на базе IP'
      },
      hosting: {
        title: 'Веб Хостинг',
        desc: 'Быстрые и надежные услуги хостинга'
      },
      ad: {
        title: 'Active Directory',
        desc: 'Централизованное управление сетью'
      },
      outsourcing: {
        title: 'IT Аутсорсинг',
        desc: 'Полная поддержка IT инфраструктуры'
      }
    },
    team: {
      title: 'Наша Команда',
      subtitle: 'Профессиональные специалисты'
    },
    partners: {
      title: 'Наши Партнеры',
      subtitle: 'Надежные бизнес-партнеры'
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Свяжитесь с нами',
      name: 'Полное имя',
      email: 'Email',
      phone: 'Телефон',
      message: 'Ваше сообщение',
      send: 'Отправить'
    },
    faq: {
      title: 'Часто задаваемые вопросы',
      subtitle: 'Наиболее распространенные вопросы'
    },
    footer: {
      description: 'Профессиональные IT услуги и решения',
      rights: 'Все права защищены'
    }
  }
};

export const i18n = createI18n({
  legacy: false,
  locale: 'az',
  fallbackLocale: 'en',
  messages
});
