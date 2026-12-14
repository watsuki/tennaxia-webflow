/**
 * footerSlider - slider Swiper du footer (toutes les pages).
 *
 * Remplace l'embed du composant Footer. Swiper est chargé par Webflow
 * (Site settings) : variable globale `Swiper`.
 */

export function init() {
  if (typeof Swiper === 'undefined') {
    console.warn('[footerSlider] Swiper non chargé');
    return;
  }

  document.querySelectorAll('.footer_swiper').forEach((el) => {
    if (el.swiper) return; // déjà initialisé (ancien embed encore présent)

    // Les flèches et les points sont cherchés près du slider, pas dans toute la page
    const scope = el.closest('footer, .footer_wrap') || document;

    new Swiper(el, {
      slidesPerView: 'auto',
      loop: true,
      allowTouchMove: true,
      simulateTouch: true,
      navigation: {
        nextEl: scope.querySelector('.footer_slider_nav.next-slide'),
        prevEl: scope.querySelector('.footer_slider_nav.prev-slide'),
      },
      pagination: {
        el: scope.querySelector('.footer_swiper_nav'),
        clickable: true,
        bulletClass: 'platform_mobile_nav_dot',
        bulletActiveClass: 'is-active',
        renderBullet: (index, className) => `<div class="${className}"></div>`,
      },
    });
  });
}
