{
  const calma = matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.querySelector('.nav');
  const petalos = [...document.querySelectorAll('.petalos')];

  // Idioma: el español está en el HTML, el inglés en los atributos data-en y el catalán en data-ca
  const servicios = document.querySelector('.servicios');
  const textos = [...document.querySelectorAll('[data-en]')].map(el => ({ el, es: el.innerHTML, en: el.dataset.en, ca: el.dataset.ca }));
  const etiquetas = [...document.querySelectorAll('[data-en-aria-label]')].map(el => ({ el, es: el.getAttribute('aria-label'), en: el.dataset.enAriaLabel, ca: el.dataset.caAriaLabel }));
  const imagenes = [...document.querySelectorAll('[data-en-alt]')].map(el => ({ el, es: el.alt, en: el.dataset.enAlt, ca: el.dataset.caAlt }));
  const botonesIdioma = [...document.querySelectorAll('[data-idioma]')];
  let idioma = 'es';

  // Separa los servicios en palabras para que se escriban una tras otra, como a mano
  const separarServicios = () => {
    if (!servicios) return;
    let inicio = 0;
    servicios.replaceChildren(...servicios.textContent.split(' ').flatMap(texto => {
      const s = document.createElement('span');
      const dura = 40 + texto.length * 18; // las palabras largas tardan más en escribirse
      s.style.setProperty('--dura', dura + 'ms');
      s.style.setProperty('--inicio', inicio + 'ms');
      inicio += dura + 25;
      s.textContent = texto;
      return [s, ' '];
    }));
  };
  const ponerIdioma = nuevo => {
    idioma = nuevo;
    document.documentElement.lang = nuevo;
    for (const t of textos) t.el.innerHTML = t[nuevo] ?? t.es;
    for (const t of etiquetas) t.el.setAttribute('aria-label', t[nuevo] ?? t.es);
    for (const t of imagenes) t.el.alt = t[nuevo] ?? t.es;
    for (const b of botonesIdioma) b.setAttribute('aria-pressed', b.dataset.idioma === nuevo);
    separarServicios();
  };
  // Primera visita: catalán si es el idioma principal del dispositivo; si no, español. Después manda lo que elija la persona
  let guardado = /^ca\b/i.test(navigator.language || '') ? 'ca' : 'es';
  try { guardado = localStorage.getItem('idioma') || guardado; } catch { /* sin almacenamiento */ }
  ponerIdioma(['ca', 'en'].includes(guardado) ? guardado : 'es');
  for (const b of botonesIdioma) b.addEventListener('click', () => {
    ponerIdioma(b.dataset.idioma);
    try { localStorage.setItem('idioma', idioma); } catch { /* sin almacenamiento */ }
  });

  // Menú hamburguesa en móvil
  const hamburguesa = document.querySelector('.hamburguesa');
  const menu = document.getElementById('menu');
  const abrirMenu = si => {
    hamburguesa.setAttribute('aria-expanded', si);
    menu.classList.toggle('abierto', si);
  };
  hamburguesa.addEventListener('click', () => abrirMenu(hamburguesa.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) abrirMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); hamburguesa.focus(); }
  });

  // Los bloques aparecen al entrar en pantalla
  const grupos = ['.hero-texto > *', '.rejilla > li', '.proposito h2, .principios li', '.contacto:not(.pagina) h2, .contacto:not(.pagina) .botones'];
  for (const g of grupos) {
    document.querySelectorAll(g).forEach((el, i) => {
      el.classList.add('revelar');
      el.style.setProperty('--i', g === '.rejilla > li' && document.querySelector('.rejilla-grande') ? i % 2 : i);
    });
  }
  document.querySelectorAll('[data-r]').forEach(el => el.classList.add('revelar'));
  servicios?.classList.add('revelar');
  const vista = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visto');
      vista.unobserve(e.target);
      // Se limpian las clases para no retrasar los estados hover
      setTimeout(() => e.target.classList.remove('revelar', 'visto'), 1600);
    }
  }, { threshold: 0.1 });
  document.querySelectorAll('.revelar').forEach(el => { if (el !== servicios) vista.observe(el); });
  // La escritura espera a que la lista se vea casi entera
  if (servicios) new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { servicios.classList.add('visto'); o.disconnect(); }
  }, { threshold: 0.6 }).observe(servicios);

  // Filtros de proyectos: el filtro activo queda en la dirección (proyectos.html#web)
  const botonesFiltro = [...document.querySelectorAll('[data-filtro]')];
  if (botonesFiltro.length) {
    const proyectos = [...document.querySelectorAll('[data-tipo]')];
    const recuento = document.getElementById('recuento');
    const filtrar = tipo => {
      let n = 0;
      for (const li of proyectos) {
        const ver = tipo === 'todos' || li.dataset.tipo.split(' ').includes(tipo);
        li.hidden = !ver;
        li.classList.remove('revelar', 'visto', 'entra');
        if (!ver) continue;
        void li.offsetWidth; // reinicia la animación de entrada
        li.style.setProperty('--i', n++);
        li.classList.add('entra');
      }
      for (const b of botonesFiltro) b.setAttribute('aria-pressed', b.dataset.filtro === tipo);
      recuento.textContent = `${n} ` + { es: ['proyecto', 'proyectos'], ca: ['projecte', 'projectes'], en: ['project', 'projects'] }[idioma][n === 1 ? 0 : 1];
    };
    const desdeDireccion = () => botonesFiltro.find(b => b.dataset.filtro === location.hash.slice(1))?.dataset.filtro;
    for (const b of botonesFiltro) b.addEventListener('click', () => {
      filtrar(b.dataset.filtro);
      try { history.replaceState(null, '', b.dataset.filtro === 'todos' ? location.pathname + location.search : '#' + b.dataset.filtro); } catch { /* la vista previa puede no permitirlo */ }
    });
    addEventListener('hashchange', () => { const f = desdeDireccion(); if (f) filtrar(f); });
    if (desdeDireccion()) filtrar(desdeDireccion());
  }

  // Las flores giran un poco con el scroll
  let pendiente = false;
  const alScroll = () => {
    pendiente = false;
    nav.classList.toggle('flotando', scrollY > 30);
    if (calma.matches || document.documentElement.classList.contains('calma')) return;
    for (const p of petalos) {
      const r = p.ownerSVGElement.getBoundingClientRect();
      const d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      const giro = p.closest('.hero') ? scrollY / innerHeight * 14 : Math.max(-1, Math.min(1, d)) * 12;
      p.style.setProperty('--giro', giro.toFixed(2) + 'deg');
    }
  };
  addEventListener('scroll', () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); }
  }, { passive: true });
  alScroll();

  // El botón del correo abre el gestor de correo y además copia la dirección
  const aviso = document.getElementById('aviso');
  let reloj;
  document.getElementById('correo')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('claudiahans12@gmail.com');
      aviso.textContent = { es: 'Correo copiado.', ca: 'Correu copiat.', en: 'Email copied.' }[idioma];
      clearTimeout(reloj);
      reloj = setTimeout(() => { aviso.textContent = ''; }, 3000);
    } catch { /* sin permiso para copiar: el enlace sigue funcionando */ }
  });
}
