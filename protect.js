/* Discourages saving and copying: right-click, drag, select, copy and the usual shortcuts. */
(() => {
  const stop = e => e.preventDefault();
  for (const t of ['contextmenu', 'dragstart', 'copy', 'cut', 'selectstart']) {
    document.addEventListener(t, stop, {capture: true});
  }
  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['s', 'c', 'x', 'u', 'p', 'a'].includes(k)) e.preventDefault();
  }, {capture: true});
})();
