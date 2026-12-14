/**
 * pixelReveal - SVG « pixels » qui se colorent au scroll (sections Earth et Quote).
 *
 * Remplace les deux embeds de Why Tennaxia. Corrige :
 *   - querySelector('.earth_bg_img').querySelectorAll(...) sans vérification
 *     (plantage si la section n'est pas sur la page) ;
 *   - sélecteurs globaux : chaque section ne touche que ses propres éléments.
 * Les ScrollTrigger créés ici sont gardés dans `triggers` : jamais de getAll().kill().
 */

const OFF_WHITE = '#fafaf8';

const SECTIONS = [
  { root: '.earth_wrap', svg: '.earth_bg_img', step: 0.25 },
  { root: '.quote_wrap', svg: '.quote_bg_img', step: 0.3, secondTitle: '.quote_title_wrap.is-right' },
];

const triggers = [];

export function init() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('[pixelReveal] GSAP / ScrollTrigger non chargés');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  SECTIONS.forEach((config) => {
    document.querySelectorAll(config.root).forEach((root) => setup(root, config));
  });
}

function setup(root, config) {
  const svg = root.querySelector(config.svg);
  if (svg && !svg.dataset.tnxInit) {
    svg.dataset.tnxInit = '1';
    const rects = Array.from(svg.querySelectorAll('rect'));

    // Couleur d'origine de chaque rect, puis tout en blanc cassé
    const colors = rects.map((el) => {
      el.removeAttribute('style');
      const fill = el.getAttribute('fill');
      gsap.set(el, { fill: OFF_WHITE, attr: { stroke: OFF_WHITE, 'stroke-width': 0.5 } });
      return fill;
    });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: root, start: 'top 60%', toggleActions: 'play none none none' },
    });
    triggers.push(tl.scrollTrigger);

    tl.to({}, { duration: 0.6 }); // petite pause avant la cascade

    shuffle(rects.map((_, i) => i)).forEach((i, n) => {
      tl.to(
        rects[i],
        {
          fill: colors[i],
          attr: { stroke: colors[i], 'stroke-width': 0.5 },
          duration: config.step,
          ease: 'power1.out',
        },
        n === 0 ? '>0' : '<0.03'
      );
    });
  }

  // Quote : le deuxième titre se défloute passé 40 % de la section
  const title = config.secondTitle && root.querySelector(config.secondTitle);
  if (title) {
    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top 30%',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (self.progress >= 0.4) {
          title.classList.add('is-active');
          st.kill(); // plus besoin de surveiller
        }
      },
    });
    triggers.push(st);
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
