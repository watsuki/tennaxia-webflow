/**
 * navDropdowns - ferme les dropdowns de la nav au clic sur l'overlay
 * (.nav_dropdown_overlay, fond plein écran dans la liste) et avec la touche Échap.
 *
 * Remplace le script de fermeture des dropdowns de l'embed de la Nav.
 * Corrections :
 *   - Webflow met .w--open sur le toggle et la liste, pas sur .nav_dropdown :
 *     l'ancien test pour Échap ne trouvait jamais de dropdown ouvert ;
 *   - la fermeture passe par l'événement Webflow « w-close » : l'état interne
 *     de Webflow reste cohérent (un clic suffit pour rouvrir).
 */

export function init() {
  const dropdowns = Array.from(document.querySelectorAll('.nav_dropdown'));
  if (dropdowns.length === 0) return;

  const isOpen = (dropdown) =>
    !!dropdown.querySelector('.w-dropdown-toggle.w--open, .w-dropdown-list.w--open');

  const close = (dropdown) => {
    dropdown.dispatchEvent(new CustomEvent('w-close'));
    // Filet de sécurité si Webflow n'a pas réagi
    if (isOpen(dropdown)) {
      dropdown
        .querySelectorAll('.w--open')
        .forEach((el) => el.classList.remove('w--open'));
      dropdown.classList.remove('w--open');
    }
  };

  dropdowns.forEach((dropdown) => {
    const overlay = dropdown.querySelector('.nav_dropdown_overlay');
    if (!overlay) return;
    overlay.style.cursor = 'pointer';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close(dropdown);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    dropdowns.filter(isOpen).forEach(close);
  });
}
