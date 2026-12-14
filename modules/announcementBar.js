/**
 * announcementBar - bannière d'annonces au-dessus de la nav.
 *
 * Remplace l'embed de la Nav. Corrige :
 *   - getElementById('annPrev' / 'annNext' / 'annClose') sans vérification
 *     (erreur si un bouton manque) ;
 *   - script exécuté avant le DOM, hors DOMContentLoaded ;
 *   - Swiper lancé même quand la collection d'annonces est vide.
 */

const SCROLL_THRESHOLD = 150; // px avant de replier la barre
const EASE = 'cubic-bezier(.4,0,.2,1)';

export function init() {
  const bar = document.getElementById('announcementBar');
  if (!bar) return;

  // Aucune annonce publiée : la barre est masquée en CSS, rien à faire.
  if (bar.querySelector('.w-dyn-empty')) return;

  const swiperEl = bar.querySelector('.swiper-announcement');
  let swiper = null;

  if (swiperEl && typeof Swiper !== 'undefined') {
    swiper = swiperEl.swiper || new Swiper(swiperEl, {
      direction: 'vertical',
      loop: swiperEl.querySelectorAll('.swiper-slide').length > 1,
      autoplay: { delay: 4500, disableOnInteraction: false },
      speed: 600,
    });
  } else if (swiperEl) {
    console.warn('[announcementBar] Swiper non chargé');
  }

  const on = (id, fn) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', fn);
  };

  on('annPrev', () => swiper && swiper.slidePrev());
  on('annNext', () => swiper && swiper.slideNext());

  // Fermeture manuelle (croix) : définitive pour la page
  let dismissed = false;
  on('annClose', () => {
    dismissed = true;
    collapse();
  });

  const barHeight = bar.offsetHeight;
  bar.style.willChange = 'height, opacity, transform';
  bar.style.overflow = 'hidden';
  bar.style.transition = [
    `height .45s ${EASE}`,
    `opacity .35s ${EASE}`,
    `transform .45s ${EASE}`,
  ].join(', ');

  function collapse() {
    bar.style.height = barHeight + 'px'; // valeur de départ précise pour la transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.height = '0px';
        bar.style.opacity = '0';
        bar.style.transform = 'translateY(-8px)';
      });
    });
    if (swiper && swiper.autoplay) swiper.autoplay.stop();
  }

  function expand() {
    bar.style.height = barHeight + 'px';
    bar.style.opacity = '1';
    bar.style.transform = 'translateY(0)';
    if (swiper && swiper.autoplay) swiper.autoplay.start();
  }

  // Replie en descendant, réaffiche en remontant en haut de page
  let visible = true;
  window.addEventListener(
    'scroll',
    () => {
      if (dismissed) return;
      const y = window.scrollY;
      if (y > SCROLL_THRESHOLD && visible) {
        visible = false;
        collapse();
      } else if (y <= SCROLL_THRESHOLD && !visible) {
        visible = true;
        expand();
      }
    },
    { passive: true }
  );
}
