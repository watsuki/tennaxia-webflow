/**
 * heroWhy - barres du SVG du hero « Why Tennaxia » qui montent à l'apparition.
 *
 * Remplace l'embed présent en double (Why Tennaxia, études de cas).
 * Le module ne s'initialise qu'une fois par SVG, même si l'ancien embed
 * est encore là pendant la transition.
 */

export function init() {
  if (typeof gsap === 'undefined') {
    console.warn('[heroWhy] GSAP non chargé');
    return;
  }

  document.querySelectorAll('.why-hero_wrap').forEach((section) => {
    const svg = section.querySelector('.hero-why_svg');
    if (!svg || svg.dataset.tnxInit) return;
    svg.dataset.tnxInit = '1';

    const shapes = svg.querySelectorAll('rect, path');
    if (shapes.length === 0) return;

    gsap.set(shapes, { scaleY: 0, transformOrigin: 'bottom center' });

    const tl = gsap.timeline({ paused: true });
    shapes.forEach((shape, i) => {
      tl.to(shape, { scaleY: 1, duration: 0.7 + i * 0.05, ease: 'power2.out' }, i * 0.1);
    });

    // L'IntersectionObserver se déclenche aussi si la section est déjà visible au chargement
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          tl.play();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(section);
  });
}
