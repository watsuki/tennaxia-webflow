/**
 * clickDrag - défilement horizontal à la souris (cliquer-glisser) en desktop.
 *
 * Remplace l'embed copié dans Why Tennaxia et les études de cas.
 * Corrige : l'ancien script plantait sur les pages sans #clickanddrag.
 * Cible #clickanddrag, ou tout élément avec l'attribut data-click-drag.
 */

const DESKTOP_QUERY = '(min-width: 769px)';

export function init() {
  document
    .querySelectorAll('#clickanddrag, [data-click-drag]')
    .forEach(setup);
}

function setup(ele) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  let pos = { top: 0, left: 0, x: 0, y: 0 };

  const onMove = (e) => {
    ele.scrollTop = pos.top - (e.clientY - pos.y);
    ele.scrollLeft = pos.left - (e.clientX - pos.x);
  };

  const onUp = () => {
    ele.style.cursor = 'grab';
    ele.style.removeProperty('user-select');
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  };

  const onDown = (e) => {
    if (!mq.matches) return;
    ele.style.cursor = 'grabbing';
    ele.style.userSelect = 'none';
    pos = { left: ele.scrollLeft, top: ele.scrollTop, x: e.clientX, y: e.clientY };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  ele.addEventListener('mousedown', onDown);

  const apply = () => {
    if (mq.matches) {
      ele.style.cursor = 'grab';
      ele.style.overflowX = 'hidden'; // barre de défilement masquée, on glisse à la souris
    } else {
      ele.style.cursor = '';
      ele.style.overflowX = ''; // mobile : défilement tactile natif
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', apply);
  else mq.addListener(apply);
  apply();
}
