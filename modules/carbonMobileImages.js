/**
 * carbonMobileImages - les images mobiles de la section Carbon reprennent
 * l'image desktop correspondante (data-mobile-img-id <-> data-img-id).
 *
 * Remplace l'embed des pages produit (sans les console.log).
 */

export function init() {
  document.querySelectorAll('.carbon_wrap').forEach((root) => {
    const desktop = root.querySelectorAll('.carbon_inner_img_wrap .carbon_img[data-img-id]');
    const byId = new Map(Array.from(desktop).map((img) => [img.getAttribute('data-img-id'), img]));

    root
      .querySelectorAll('.carbon_img_wrap.is-mobile .carbon_img[data-mobile-img-id]')
      .forEach((mobile) => {
        const src = byId.get(mobile.getAttribute('data-mobile-img-id'));
        if (!src) return;
        mobile.src = src.src;
        mobile.srcset = src.srcset || '';
        mobile.sizes = src.sizes || '';
      });
  });
}
