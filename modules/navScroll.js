/**
 * navScroll - ajoute .is-active sur .nav_wrap dès qu'on a défilé de plus de 10px
 * (la nav passe en fond clair, couleurs gérées par le CSS de l'embed Nav).
 *
 * Remplace le script « is-active » de l'embed de la Nav.
 */

const OFFSET = 10;

export function init() {
  const navs = document.querySelectorAll('.nav_wrap');
  if (navs.length === 0) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const active = window.scrollY > OFFSET;
    navs.forEach((nav) => nav.classList.toggle('is-active', active));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();
}
