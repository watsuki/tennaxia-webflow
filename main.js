/**
 * Tennaxia - point d'entrée des scripts du site Webflow.
 *
 * Chaque module n'est chargé que si son sélecteur est présent sur la page
 * (import dynamique). Un module qui plante n'empêche pas les autres de tourner :
 * l'erreur est loggée en console sous la forme [nomDuModule].
 *
 * Ajouter un module :
 *   1. créer modules/monModule.js qui exporte une fonction init()
 *   2. l'ajouter dans la liste MODULES ci-dessous avec son sélecteur
 */

const MODULES = [
  // --- Toutes les pages (Nav, Footer) ---
  {
    name: 'navScroll',
    selector: '.nav_wrap',
    load: () => import('./modules/navScroll.js'),
  },
  {
    name: 'navDropdowns',
    selector: '.nav_dropdown',
    load: () => import('./modules/navDropdowns.js'),
  },
  {
    name: 'announcementBar',
    selector: '#announcementBar',
    load: () => import('./modules/announcementBar.js'),
  },
  {
    name: 'footerSlider',
    selector: '.footer_swiper',
    load: () => import('./modules/footerSlider.js'),
  },

  // --- Sections ---
  {
    name: 'tabsRotation',
    // Section Data Flow (Home, Ortec) et section Carbon (pages produit)
    selector: '.data_wrap, .carbon_wrap',
    load: () => import('./modules/tabsRotation.js'),
  },
  {
    name: 'carbonMobileImages',
    selector: '.carbon_img_wrap.is-mobile',
    load: () => import('./modules/carbonMobileImages.js'),
  },
  {
    name: 'heroBars',
    // Hero Home et hero Partenariat Ortec
    selector: '.home-hero_bg_wrap, .partner-hero_bg_wrap',
    load: () => import('./modules/heroBars.js'),
  },
  {
    name: 'heroMobileSwiper',
    selector: '.home-hero_mobile_swiper',
    load: () => import('./modules/heroMobileSwiper.js'),
  },
  {
    name: 'platformMobileSwiper',
    selector: '.platform_mobile_layout',
    load: () => import('./modules/platformMobileSwiper.js'),
  },
  {
    name: 'customerMosaic',
    selector: '.customer_list_wrap',
    load: () => import('./modules/customerMosaic.js'),
  },
  {
    name: 'heroWhy',
    selector: '.why-hero_wrap .hero-why_svg',
    load: () => import('./modules/heroWhy.js'),
  },
  {
    name: 'pixelReveal',
    // Sections Earth et Quote (Why Tennaxia)
    selector: '.earth_wrap, .quote_wrap',
    load: () => import('./modules/pixelReveal.js'),
  },
  {
    name: 'clickDrag',
    // Why Tennaxia + études de cas
    selector: '#clickanddrag, [data-click-drag]',
    load: () => import('./modules/clickDrag.js'),
  },
];

async function boot() {
  const active = MODULES.filter((mod) => document.querySelector(mod.selector));

  // Téléchargement en parallèle, initialisation dans l'ordre de la liste
  const loaded = await Promise.all(
    active.map((mod) =>
      mod.load().catch((err) => {
        console.error(`[${mod.name}]`, err);
        return null;
      })
    )
  );

  loaded.forEach((m, i) => {
    if (!m) return;
    try {
      m.init();
    } catch (err) {
      console.error(`[${active[i].name}]`, err);
    }
  });
}

// Le script est injecté en module (différé) : le DOM peut déjà être prêt.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
