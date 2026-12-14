/**
 * heroMobileSwiper - slider d'images du hero en mobile (Hero V2 : Home, Ortec).
 *
 * Remplace l'embed. Constat au 14/12/2026 : le slider ne contient qu'une image
 * et aucun élément .home-hero_mobile_slide / .home-hero_mobile_swiper_nav,
 * donc l'ancien script ne faisait rien (pas de points). Ce module ne lance
 * Swiper que s'il y a au moins 2 slides, et n'ajoute les points que si le
 * conteneur .home-hero_mobile_swiper_nav existe.
 */

export function init() {
  if (typeof Swiper === 'undefined') {
    console.warn('[heroMobileSwiper] Swiper non chargé');
    return;
  }

  document.querySelectorAll('.home-hero_mobile_swiper').forEach((el) => {
    if (el.swiper) return;
    const slides = el.querySelectorAll('.home-hero_mobile_slide');
    if (slides.length < 2) return;

    const wrap = el.closest('.home-hero_mobile_swiper_wrap') || el.parentElement;
    const nav = wrap.querySelector('.home-hero_mobile_swiper_nav');

    new Swiper(el, {
      slidesPerView: 'auto',
      spaceBetween: 40,
      loop: true,
      centeredSlides: true,
      initialSlide: 1,
      wrapperClass: 'home-hero_mobile_list',
      slideClass: 'home-hero_mobile_slide',
      autoplay: { delay: 3000, disableOnInteraction: false },
      pagination: nav
        ? {
            el: nav,
            clickable: true,
            bulletClass: 'home-hero_mobile_swiper_dot',
            bulletActiveClass: 'is-active',
            renderBullet: (i, className) => `<div class="${className}"></div>`,
          }
        : false,
    });
  });
}
