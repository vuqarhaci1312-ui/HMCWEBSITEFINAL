<template>
  <div class="team-page">
    <div class="page-header">
      <div class="container">
        <h1 class="fade-in">{{ $t('team.title') }}</h1>
        <p class="fade-in">{{ $t('team.subtitle') }}</p>
      </div>
    </div>

    <section class="team-carousel-section section">
      <div class="carousel-container">
        <div class="carousel-track" ref="carouselTrack">
          <div
            v-for="(member, index) in [...teamMembers, ...teamMembers]"
            :key="`member-${index}`"
            class="team-card glass-card"
          >
            <div class="team-image">
              <img :src="member.image" :alt="member.name">
            </div>
            <h3 class="team-name">{{ member.name }}</h3>
            <p class="team-position">{{ member.position }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useScrollAnimation } from '../composables/useScrollAnimation';

useScrollAnimation();

const teamMembers = [
  {
    name: 'Mehman İsmayılov',
    position: 'Founder',
    image: '/MEHMANISMAYILOV1.webp'
  },
  {
    name: 'Nazilə Fərəcova',
    position: 'SEO',
    image: '/NAZILEFERECOVA1.webp'
  },
  {
    name: 'Mətin Fərəcov',
    position: 'Satış Meneceri',
    image: '/METINFERECOV1.webp'
  },
  {
    name: 'Ceyran Əzizova',
    position: 'Mühasib',
    image: '/CEYRANAZIZOVA.webp'
  },
  {
    name: 'Nərmin Əliyeva',
    position: 'Sistem Administratoru',
    image: '/NERMINELIYEVA.webp'
  },
  {
    name: 'Nərgiz Rızazadə',
    position: 'Layihə Meneceri',
    image: '/NERGIZRZAZADE.webp'
  },
  {
    name: 'Tural Hacızadə',
    position: 'İT Mütəxəssisi',
    image: '/TURALHACIZADE.webp'
  },
  {
    name: 'Nurlan Muradov',
    position: 'İT Mütəxəssisi',
    image: '/NURLANMURADOV.webp'
  },
  {
    name: 'Vüqar Hacıyev',
    position: 'Full-Stack Developer',
    image: '/VUQARHACIYEV.webp'
  },
  {
    name: 'Sevinc Abdulkərimova',
    position: 'Marketing Team Lead',
    image: '/SEVINCABDULKERIMOVA.webp'
  },
  {
    name: 'Ayşən Şərifli',
    position: 'Marketing Specialist',
    image: '/AYTENSHERIFLI1.webp'
  },
  {
    name: 'Xatun Kərimova',
    position: 'Sosial Media Meneceri',
    image: '/XATUNKERIMOVA1.webp'
  },
  {
    name: 'Nərmin Rəhimli',
    position: 'Sosial Media Meneceri',
    image: '/nerminrehimli.webp'
  }
];

const carouselTrack = ref<HTMLElement | null>(null);
let animationId: number;
let isDragging = ref(false);
let startX = 0;
let scrollLeft = 0;
let position = 0;
let velocity = 0;

onMounted(() => {
  const speed = 0.5;
  const track = carouselTrack.value;

  if (!track) return;

  const handleStart = (e: MouseEvent | TouchEvent) => {
    isDragging.value = true;
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    startX = pageX - track.offsetLeft;
    scrollLeft = position;
    velocity = 0;
    track.style.cursor = 'grabbing';
  };

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (!isDragging.value) return;
    e.preventDefault();
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - track.offsetLeft;
    const walk = (x - startX) * 2;
    position = scrollLeft + walk;
  };

  const handleEnd = () => {
    isDragging.value = false;
    if (track) {
      track.style.cursor = 'grab';
    }
  };

  track.addEventListener('mousedown', handleStart as EventListener);
  track.addEventListener('mousemove', handleMove as EventListener);
  track.addEventListener('mouseup', handleEnd);
  track.addEventListener('mouseleave', handleEnd);
  track.addEventListener('touchstart', handleStart as EventListener, { passive: false });
  track.addEventListener('touchmove', handleMove as EventListener, { passive: false });
  track.addEventListener('touchend', handleEnd);

  const animate = () => {
    if (track && !isDragging.value) {
      position -= speed;
      const cardWidth = 350 + 24;
      const totalWidth = cardWidth * teamMembers.length;

      if (Math.abs(position) >= totalWidth) {
        position = 0;
      }

      track.style.transform = `translateX(${position}px)`;
    } else if (track && isDragging.value) {
      track.style.transform = `translateX(${position}px)`;
    }
    animationId = requestAnimationFrame(animate);
  };

  animate();
});

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
});
</script>

<style scoped>
.team-page {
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

.team-carousel-section {
  overflow: hidden;
  padding: var(--spacing-3xl) 0;
}

.carousel-container {
  overflow: hidden;
  position: relative;
}

.carousel-track {
  display: flex;
  gap: var(--spacing-lg);
  will-change: transform;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
}

.carousel-track:active {
  cursor: grabbing;
}

.team-card {
  flex: 0 0 350px;
  padding: var(--spacing-xl);
  text-align: center;
  transition: all var(--transition-normal);
}

.team-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.team-image {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto var(--spacing-lg);
  border: 4px solid var(--color-primary);
  box-shadow: var(--shadow-md);
}

.team-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.team-name {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-xs);
  color: var(--color-text-dark);
}

.team-position {
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-md);
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .team-card {
    flex: 0 0 280px;
  }

  .team-image {
    width: 150px;
    height: 150px;
  }

  .team-name {
    font-size: 1.2rem;
  }

  .team-position {
    font-size: 1rem;
  }
}

@media (min-width: 2560px) {
  .team-card {
    flex: 0 0 450px;
  }

  .team-image {
    width: 250px;
    height: 250px;
  }
}
</style>
