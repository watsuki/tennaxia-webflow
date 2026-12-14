/**
 * platformMobileSwiper - la liste « Plateforme » de la Home devient un slider en mobile.
 *
 * Remplace l'embed de la Home. Le slider est créé sous 768px et détruit au-dessus.
 */

const MOBILE_QUERY = '(max-width: 767px)';

export function init() {
  if (typeof Swiper === 'undefined') {
    console.warn('[platformMobileSwiper] Swiper non chargé');
    return;
  }

  const layout = document.querySelector('.platform_mobile_layout');
  if (!layout) return;
  const section = layout.closest('section, .platform_wrap') || document;
  const pagination = section.querySelector('.platform_mobile_nav');

  const mq = window.matchMedia(MOBILE_QUERY);
  let swiper = null;
  let wrapper = null;

  function create() {
    if (swiper) return;
    const slides = layout.querySelectorAll('.platform_list_item');
    if (slides.length === 0) return;

    layout.classList.add('swiper-wrapper');
    slides.forEach((s) => s.classList.add('swiper-slide'));

    wrapper = document.createElement('div');
    wrapper.className = 'swiper platform-swiper';
    layout.parentNode.insertBefore(wrapper, layout);
    wrapper.appendChild(layout);

    swiper = new Swiper(wrapper, {
      slidesPerView: 'auto',
      loop: true,
      pagination: pagination
        ? {
            el: pagination,
            clickable: true,
            bulletClass: 'platform_mobile_nav_dot',
            bulletActiveClass: 'is-active',
            renderBullet: (i, className) => `<div class="${className}"></div>`,
          }
        : false,
    });
  }

  function destroy() {
    if (!swiper) return;
    swiper.destroy(true, true);
    swiper = null;
    layout.classList.remove('swiper-wrapper');
    layout.querySelectorAll('.platform_list_item').forEach((s) => s.classList.remove('swiper-slide'));
    wrapper.parentNode.insertBefore(layout, wrapper);
    wrapper.remove();
    wrapper = null;
  }

  const apply = () => (mq.matches ? create() : destroy());
  if (mq.addEventListener) mq.addEventListener('change', apply);
  else mq.addListener(apply);
  apply();
}
