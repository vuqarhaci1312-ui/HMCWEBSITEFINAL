<template>
  <div class="news-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">Xəbərlər və Bloq</h1>
        <p class="fade-in">Son yeniliklər və məlumatlar</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="news-grid">
          <div v-for="post in blogPosts" :key="post.id" class="news-card glass-card fade-in">
            <div class="news-image" :style="{ backgroundImage: `url(${post.image})` }"></div>
            <div class="news-meta">
              <span class="news-date">{{ post.date }}</span>
              <span class="news-category">{{ post.category }}</span>
            </div>
            <h3>{{ post.title }}</h3>
            <p>{{ post.excerpt }}</p>
            <router-link :to="`/news/${post.id}`" class="read-more">Daha ətraflı →</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const blogPosts = [
  {
    id: 1,
    title: '2025-ci ildə Süni İntellekt və Biznes Transformasiyası',
    excerpt: 'Süni intellekt texnologiyaları biznes proseslərini necə dəyişir və şirkətlərə hansı imkanlar yaradır.',
    date: '15 Yanvar 2025',
    category: 'Texnologiya',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg'
  },
  {
    id: 2,
    title: 'Cloud Computing 2025: Bulud Texnologiyalarının Gələcəyi',
    excerpt: 'Bulud serverlər və cloud həllər 2025-ci ildə bizneslərin infrastrukturunu necə formalaşdırır.',
    date: '10 Yanvar 2025',
    category: 'Cloud',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg'
  },
  {
    id: 3,
    title: 'Kibertəhlükəsizlik 2025: Yeni Təhlükələr və Müdafiə Üsulları',
    excerpt: 'Rəqəmsal təhlükələrdən qorunmaq üçün 2025-ci ildə tətbiq edilməli olan təhlükəsizlik strategiyaları.',
    date: '5 Yanvar 2025',
    category: 'Təhlükəsizlik',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
  },
  {
    id: 4,
    title: 'DevOps və CI/CD: Proqram Təminatının Sürətli İnkişafı',
    excerpt: 'DevOps metodologiyası və CI/CD praktikalarının 2025-ci ildəki əhəmiyyəti və tətbiqi.',
    date: '28 Dekabr 2024',
    category: 'DevOps',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg'
  },
  {
    id: 5,
    title: 'Mikroservislər Arxitekturası: Monolitdən Mikroservislərə Keçid',
    excerpt: 'Müasir proqram təminatında mikroservislər arxitekturasının üstünlükləri və tətbiq edilməsi.',
    date: '20 Dekabr 2024',
    category: 'Arxitektura',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg'
  },
  {
    id: 6,
    title: 'IP Telefon Sistemləri: 3CX ilə Müasir Kommunikasiya',
    excerpt: 'Korporativ şirkətlər üçün IP telefon sistemlərinin üstünlükləri və 3CX həllərinin tətbiqi.',
    date: '15 Dekabr 2024',
    category: 'Kommunikasiya',
    image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg'
  }
];
</script>

<style scoped>
.news-page { padding-top: var(--header-height); }
.page-header {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}
.page-header h1 { font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: var(--spacing-md); }
.page-header p { font-size: 1.3rem; opacity: 0.9; }
.news-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-xl); }
.news-card { padding: var(--spacing-xl); transition: transform 0.3s ease; }
.news-card:hover { transform: translateY(-8px); }
.news-image {
  height: 200px;
  background-size: cover;
  background-position: center;
  border-radius: var(--border-radius-md);
  margin-bottom: var(--spacing-md);
}
.news-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
  font-size: 0.85rem;
}
.news-date {
  color: var(--color-text-secondary);
}
.news-category {
  background: var(--color-primary);
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-weight: 500;
}
.news-card h3 {
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}
.news-card p {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  line-height: 1.6;
}
.read-more {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
  transition: gap 0.3s ease;
  display: inline-block;
}
.read-more:hover {
  gap: 8px;
}
</style>