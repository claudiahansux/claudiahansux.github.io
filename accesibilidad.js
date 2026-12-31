// Botón de accesibilidad: apariencia, tamaño del texto y animaciones.
// Lo elegido se guarda solo en el navegador de la persona. El estado inicial lo pone el script de la cabecera.
{
  const raiz = document.documentElement;
  const caja = document.querySelector('.acceso');
  const boton = caja.querySelector('.acceso-boton');
  const panel = caja.querySelector('.acceso-panel');
  const calma = panel.querySelector('[name=calma]');
  const oscuro = matchMedia('(prefers-color-scheme: dark)');
  const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const guardar = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
  const elegido = n => panel.querySelector(`[name=${n}]:checked`).value;
  const marcar = (n, v) => { const i = panel.querySelector(`[name=${n}][value="${v}"]`); if (i) i.checked = true; };

  const aplicar = () => {
    const tema = elegido('tema');
    raiz.dataset.tema = tema === 'oscuro' || (tema === 'auto' && oscuro.matches) ? 'oscuro' : 'claro';
    const texto = elegido('texto');
    if (texto === 'normal') delete raiz.dataset.texto; else raiz.dataset.texto = texto;
    raiz.classList.toggle('calma', calma.checked);
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(raiz).getPropertyValue('--fondo').trim();
  };
  marcar('tema', leer('tema') || 'auto');
  marcar('texto', leer('texto') || 'normal');
  calma.checked = leer('calma') === 'si';
  aplicar();

  panel.addEventListener('change', () => {
    guardar('tema', elegido('tema') === 'auto' ? null : elegido('tema'));
    guardar('texto', elegido('texto') === 'normal' ? null : elegido('texto'));
    guardar('calma', calma.checked ? 'si' : null);
    aplicar();
  });
  oscuro.addEventListener('change', aplicar);
  panel.querySelector('.restablecer').addEventListener('click', () => {
    marcar('tema', 'auto'); marcar('texto', 'normal'); calma.checked = false;
    ['tema', 'texto', 'calma'].forEach(k => guardar(k, null));
    aplicar();
  });

  const abrir = si => { panel.hidden = !si; boton.setAttribute('aria-expanded', si); };
  boton.addEventListener('click', () => {
    abrir(panel.hidden);
    if (!panel.hidden) panel.querySelector('[name=tema]:checked').focus({ preventScroll: true });
  });
  document.addEventListener('click', e => { if (!caja.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { abrir(false); boton.focus(); } });
}
