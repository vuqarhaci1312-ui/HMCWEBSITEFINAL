import { onMounted, onUnmounted } from 'vue';

export function useScrollAnimation() {
  let observer: IntersectionObserver | null = null;

  const initObserver = () => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer?.observe(el));
  };

  onMounted(() => {
    setTimeout(initObserver, 100);
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  return {
    initObserver
  };
}
