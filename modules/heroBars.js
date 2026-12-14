/**
 * heroBars - colonnes du fond du hero qui montent en cascade à l'apparition.
 *
 * Remplace deux embeds quasi identiques :
 *   - Home                     : .home-hero_bg_wrap    / .home-hero_bg_item
 *   - Partenariat Groupe Ortec : .partner-hero_bg_wrap / .partner-hero_bg_item
 */

const SECTIONS = [
  { root: '.home-hero_bg_wrap', items: '.home-hero_bg_item' },
  { root: '.partner-hero_bg_wrap', items: '.partner-hero_bg_item' },
];

const EASINGS = [
  'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  'cubic-bezier(0.33, 0.1, 0.5, 1)',
  'cubic-bezier(0.215, 0.61, 0.355, 1)',
  'cubic-bezier(0.33, 0, 0.67, 1)',
  'cubic-bezier(0.34, 0.95, 0.64, 1)',
];
const DURATIONS = [0.6, 0.7, 0.8, 0.9, 1.0];
const STAGGER = 80; // ms entre deux colonnes

export function init() {
  SECTIONS.forEach(({ root, items }) => {
    document.querySelectorAll(root).forEach((wrap) => setup(wrap, items));
  });
}

function setup(wrap, itemSelector) {
  if (wrap.dataset.tnxInit) return;
  wrap.dataset.tnxInit = '1';

  const items = Array.from(wrap.querySelectorAll(itemSelector));
  if (items.length === 0) return;

  items.forEach((item) => {
    item.style.transition = 'none';
    item.style.height = '0px';
  });

  let played = false;
  const play = () => {
    if (played) return;
    played = true;
    items.forEach((item, i) => {
      setTimeout(() => {
        item.style.transition = `height ${DURATIONS[i % DURATIONS.length]}s ${EASINGS[i % EASINGS.length]}`;
        item.style.height = ''; // retour à la hauteur définie dans Webflow
      }, i * STAGGER);
    });
  };

  // Se déclenche aussi si le hero est déjà visible au chargement
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.4)) {
        // petit délai au premier affichage pour laisser la page se poser
        setTimeout(play, document.readyState === 'complete' ? 0 : 400);
        io.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  io.observe(wrap);
}
