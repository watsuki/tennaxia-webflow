/**
 * tabsRotation - tuiles actives au survol + rotation automatique (768px et plus).
 *
 * Remplace les deux embeds copiés-collés :
 *   - section Data Flow  (.data_wrap)   : Home, Partenariat Groupe Ortec
 *   - section Carbon     (.carbon_wrap) : pages produit (une image par onglet)
 *
 * Correctif principal : chaque section ne supprime QUE ses propres ScrollTrigger.
 * Les anciens scripts faisaient ScrollTrigger.getAll().forEach(kill), ce qui
 * coupait les autres animations GSAP de la page.
 */

const DESKTOP_QUERY = '(min-width: 768px)';
const ROTATION_DELAY = 5000;

console.log('test')

// Une entrée par type de section. Les sélecteurs sont cherchés DANS la section.
const SECTIONS = [
  {
    root: '.data_wrap',
    tiles: '.data_list_main_text_wrap',
    images: null,
    // En mobile, la première tuile reste active (comportement d'origine).
    mobileFirstActive: true,
  },
  {
    root: '.carbon_wrap',
    tiles: '.carbon_list_wrap .data_list_main_text_wrap',
    images: '.carbon_inner_img_wrap .carbon_img', // data-img-id <-> data-tab-id
    mobileFirstActive: false,
  },
];

export function init() {
  SECTIONS.forEach((config) => {
    document.querySelectorAll(config.root).forEach((root) => setupSection(root, config));
  });
}

function setupSection(root, config) {
  const tiles = Array.from(root.querySelectorAll(config.tiles));
  if (tiles.length === 0) return;
  const images = config.images ? Array.from(root.querySelectorAll(config.images)) : [];

  const hasScrollTrigger = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  const mq = window.matchMedia(DESKTOP_QUERY);

  let enabled = false;
  let timer = null;
  let current = 0;
  let paused = false; // souris sur une tuile
  let triggers = [];  // uniquement les ScrollTrigger de CETTE section

  function showImage(tile) {
    if (images.length === 0) return;
    const tabId = tile.getAttribute('data-tab-id');
    images.forEach((img) => {
      const match = img.getAttribute('data-img-id') === tabId;
      img.style.opacity = match ? '1' : '0';
      img.style.visibility = match ? 'visible' : 'hidden';
    });
  }

  function resetImages() {
    images.forEach((img) => {
      img.style.opacity = '';
      img.style.visibility = '';
    });
  }

  function activate(index) {
    tiles.forEach((t) => t.classList.remove('is-active'));
    const tile = tiles[index];
    if (!tile) return;
    tile.classList.add('is-active');
    current = index;
    showImage(tile);
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(next, ROTATION_DELAY);
  }

  function next() {
    if (!enabled || paused) return;
    activate((current + 1) % tiles.length);
    schedule();
  }

  function killTriggers() {
    triggers.forEach((t) => t.kill());
    triggers = [];
  }

  function createTriggers() {
    if (!hasScrollTrigger) return;
    killTriggers();

    triggers.push(
      ScrollTrigger.create({
        trigger: root,
        start: 'top 80%',
        onEnter: () => {
          if (!enabled) return;
          activate(0);
          schedule();
        },
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        onLeaveBack: () => {
          if (!enabled) return;
          clearTimeout(timer);
          paused = false;
          tiles.forEach((t) => t.classList.remove('is-active'));
        },
      })
    );
  }

  function enable() {
    enabled = true;
    activate(0);
    schedule();
    createTriggers();
  }

  function disable() {
    enabled = false;
    paused = false;
    clearTimeout(timer);
    killTriggers();
    tiles.forEach((t) => t.classList.remove('is-active'));
    resetImages();
    if (config.mobileFirstActive) tiles[0].classList.add('is-active');
  }

  tiles.forEach((tile, index) => {
    tile.addEventListener('mouseenter', () => {
      if (!enabled) return;
      paused = true;
      clearTimeout(timer);
      activate(index);
    });

    tile.addEventListener('mouseleave', () => {
      if (!enabled) return;
      setTimeout(() => {
        const stillOver = tiles.some((t) => t.matches(':hover'));
        if (!stillOver) {
          paused = false;
          schedule();
        }
      }, 100);
    });
  });

  // Bascule desktop <-> mobile sans écouter chaque pixel de resize
  const onChange = () => (mq.matches ? enable() : disable());
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else mq.addListener(onChange); // vieux Safari
  onChange();
}
