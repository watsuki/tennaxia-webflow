/**
 * customerMosaic - effet mosaïque au survol de la grille de logos clients.
 *
 * Remplace l'embed des sections customer_wrap (Home, pages produit).
 * Délégation d'événements sur la liste : fonctionne aussi avec les logos
 * ajoutés par Finsweet CMS Load, sans MutationObserver.
 *
 * Le script « is-nav » (déplacement d'un logo en mobile) n'est pas repris :
 * plus aucun élément .customer_list_item.is-nav sur le site.
 */

const COLORS = { center: '#F0E8DD', adjacent: '#F5F1EA', distant: '#F8F6F3' };
const COLUMNS = 5;

export function init() {
  document.querySelectorAll('.customer_list_wrap').forEach((list) => {
    if (list.dataset.tnxInit) return;
    list.dataset.tnxInit = '1';

    const items = () => Array.from(list.querySelectorAll('.customer_list_item'));
    const reset = () => items().forEach((el) => (el.style.backgroundColor = ''));

    list.addEventListener('mouseover', (e) => {
      const current = e.target.closest('.customer_list_item');
      if (!current || !list.contains(current)) return;

      const all = items();
      const index = all.indexOf(current);
      const row = Math.floor(index / COLUMNS);
      const col = index % COLUMNS;

      all.forEach((el, i) => {
        el.style.transition = 'background-color 0.3s ease';
        const d = Math.abs(row - Math.floor(i / COLUMNS)) + Math.abs(col - (i % COLUMNS));
        el.style.backgroundColor =
          d === 0 ? COLORS.center : d === 1 ? COLORS.adjacent : d === 2 ? COLORS.distant : '';
      });
    });

    list.addEventListener('mouseleave', reset);
  });
}
