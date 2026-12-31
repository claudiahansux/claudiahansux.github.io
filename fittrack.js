// Demo del login de FitTrack: el mismo formulario antes y después del rediseño.
// Nada de lo que se escribe se guarda ni se envía.
{
  const demo = document.getElementById('demo');
  const T = {
    es: { hola: 'Bienvenido de nuevo', sub: 'Sigue tu progreso donde lo dejaste.', correo: 'Correo electrónico', clave: 'Contraseña', ejCorreo: 'nombre@correo.com', ejClave: 'Escribe tu contraseña', ver: 'Ver', ocultar: 'Ocultar', entrar: 'Iniciar sesión', entrando: 'Entrando…', generico: 'Se ha producido un error. Inténtalo de nuevo.', malCorreo: 'Ese correo no parece válido: falta la @ o el dominio', malClave: 'Contraseña no válida', faltaClave: 'A la contraseña le falta: ', revisa: n => n.length > 1 ? 'Revisa 2 campos: ' + n.join(' y ') : 'Revisa 1 campo: ' + n[0], reglas: ['Mínimo 8 caracteres', '1 número', '1 carácter especial'], titulo: 'Requisitos de la contraseña', tarde: 'Requisitos (mostrados solo ahora)', saludo: 'Hola, Andrea', meta: 'Meta diaria', pct: '72 %', pasos: '7.240', de: '/ 10.000 pasos', cal: 'Calorías', racha: 'Racha', dias: '12 días', otra: 'Volver a probar' },
    ca: { hola: 'Hola de nou', sub: 'Continua el teu progrés on el vas deixar.', correo: 'Correu electrònic', clave: 'Contrasenya', ejCorreo: 'nom@correu.com', ejClave: 'Escriu la teva contrasenya', ver: 'Veure', ocultar: 'Amagar', entrar: 'Iniciar sessió', entrando: 'Entrant…', generico: 'S’ha produït un error. Torna-ho a provar.', malCorreo: 'Aquest correu no sembla vàlid: falta l’@ o el domini', malClave: 'Contrasenya no vàlida', faltaClave: 'A la contrasenya li falta: ', revisa: n => n.length > 1 ? 'Revisa 2 camps: ' + n.join(' i ') : 'Revisa 1 camp: ' + n[0], reglas: ['Mínim 8 caràcters', '1 número', '1 caràcter especial'], titulo: 'Requisits de la contrasenya', tarde: 'Requisits (mostrats només ara)', saludo: 'Hola, Andrea', meta: 'Meta diària', pct: '72 %', pasos: '7.240', de: '/ 10.000 passos', cal: 'Calories', racha: 'Ratxa', dias: '12 dies', otra: 'Tornar a provar' },
    en: { hola: 'Welcome back', sub: 'Pick up your progress where you left off.', correo: 'Email', clave: 'Password', ejCorreo: 'name@email.com', ejClave: 'Type your password', ver: 'Show', ocultar: 'Hide', entrar: 'Log in', entrando: 'Logging in…', generico: 'An error has occurred. Please try again.', malCorreo: 'That email doesn’t look right: the @ or the domain is missing', malClave: 'Invalid password', faltaClave: 'Your password still needs: ', revisa: n => n.length > 1 ? 'Check 2 fields: ' + n.join(' and ') : 'Check 1 field: ' + n[0], reglas: ['At least 8 characters', '1 number', '1 special character'], titulo: 'Password requirements', tarde: 'Requirements (only shown now)', saludo: 'Hi, Andrea', meta: 'Daily goal', pct: '72%', pasos: '7,240', de: '/ 10,000 steps', cal: 'Calories', racha: 'Streak', dias: '12 days', otra: 'Try again' }
  };
  const s = { version: 'despues', correo: '', clave: '', ver: false, enviado: false, estado: 'form' };
  let espera;

  const crear = (tag, clase, texto) => {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto !== undefined) e.textContent = texto;
    return e;
  };
  const cumple = () => [s.clave.length >= 8, /\d/.test(s.clave), /[^\p{L}\d\s]/u.test(s.clave)];
  const correoBien = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.correo);
  const logo = () => {
    const e = crear('div', 'ft-logo');
    e.innerHTML = '<svg viewBox="0 0 38 62" aria-hidden="true"><path d="M0 7.5 7.5 0 38 30.5 30.5 38zM3.5 34.5 11 27l15.5 15.5L7.5 61.5 0 54l11.5-11.5z"/></svg>';
    return e;
  };
  const cuadroReglas = (t, tarde) => {
    const caja = crear('div', 'reglas' + (tarde ? ' tarde' : ''));
    caja.append(crear('strong', '', tarde ? t.tarde : t.titulo));
    cumple().forEach((ok, i) => caja.append(crear('span', ok ? 'ok' : (tarde || s.clave) ? 'no' : '', t.reglas[i])));
    return caja;
  };

  const pintar = foco => {
    const t = T[document.documentElement.lang] || T.es;
    const nuevo = s.version === 'despues';
    demo.replaceChildren();

    if (s.estado === 'dentro') {
      const meta = crear('div', 'meta');
      const fila = crear('div', 'fila'); fila.append(crear('span', '', t.meta), crear('span', '', t.pct));
      const pasos = crear('p', 'pasos-hoy', t.pasos); pasos.append(crear('small', '', ' ' + t.de));
      meta.append(fila, pasos, crear('i'));
      const datos = crear('div', 'datos');
      for (const [a, b] of [[t.cal, '486'], [t.racha, t.dias]]) { const d = crear('div'); d.append(crear('small', '', a), crear('b', '', b)); datos.append(d); }
      const otra = crear('button', 'entrar otra', t.otra); otra.type = 'button';
      otra.addEventListener('click', () => { Object.assign(s, { correo: '', clave: '', ver: false, enviado: false, estado: 'form' }); pintar('ft-correo'); });
      const h = crear('h3', '', t.saludo); h.tabIndex = -1;
      demo.append(h, meta, datos, otra);
      if (foco) h.focus({ preventScroll: true });
      return;
    }

    const form = crear('form'); form.noValidate = true; form.autocomplete = 'off';
    const malCorreo = s.enviado && !correoBien();
    const malClave = s.enviado && !cumple().every(Boolean);

    if (malCorreo || (malClave && nuevo)) {
      const nombres = [malCorreo && t.correo, malClave && t.clave].filter(Boolean);
      const aviso = crear('p', 'aviso-ft', nuevo ? t.revisa(nombres) : t.generico);
      aviso.setAttribute('role', 'alert');
      form.append(aviso);
    }
    form.append(logo(), crear('h3', '', t.hola), crear('p', 'sub-ft', t.sub));

    const campo = (id, clave, nombre, ejemplo, mal, mensaje) => {
      const caja = crear('div', 'grupo');
      if (nuevo) { const l = crear('label', '', nombre); l.htmlFor = id; caja.append(l); }
      const c = crear('div', 'campo' + (mal ? ' falla' : ''));
      const i = crear('input');
      i.id = id; i.type = 'text'; i.value = s[clave]; i.autocomplete = 'off'; i.spellcheck = false; i.maxLength = 60;
      i.setAttribute('autocapitalize', 'none');
      i.placeholder = nuevo ? ejemplo : nombre;
      if (!nuevo) i.setAttribute('aria-label', nombre);
      if (clave === 'correo') i.inputMode = 'email';
      if (clave === 'clave' && !s.ver) i.classList.add('oculta');
      if (mal && mensaje) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', id + '-error'); }
      i.addEventListener('input', () => {
        s[clave] = i.value;
        if (clave === 'clave') { const r = form.querySelector('.reglas:not(.tarde)'); if (r) r.replaceWith(cuadroReglas(t, false)); }
        // En la versión nueva, el error desaparece en cuanto se corrige
        if (nuevo && s.enviado) {
          const faltan = [!correoBien() && t.correo, !cumple().every(Boolean) && t.clave].filter(Boolean);
          const bien = clave === 'correo' ? correoBien() : cumple().every(Boolean);
          if (bien) { c.classList.remove('falla'); i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); caja.querySelector('em')?.remove(); }
          else if (clave === 'clave') { const m = caja.querySelector('em'); if (m) m.textContent = t.faltaClave + t.reglas.filter((_, n) => !cumple()[n]).map(x => x.toLowerCase()).join(', '); }
          const aviso = form.querySelector('.aviso-ft');
          if (aviso) { if (faltan.length) aviso.textContent = t.revisa(faltan); else aviso.remove(); }
        }
      });
      c.append(i);
      if (clave === 'clave') {
        const v = crear('button', 'ver', s.ver ? t.ocultar : t.ver); v.type = 'button';
        v.addEventListener('click', () => { s.ver = !s.ver; i.classList.toggle('oculta', !s.ver); v.textContent = s.ver ? t.ocultar : t.ver; });
        c.append(v);
      }
      caja.append(c);
      if (mal && mensaje) { const m = crear('em', '', mensaje); m.id = id + '-error'; caja.append(m); }
      return caja;
    };
    form.append(campo('ft-correo', 'correo', t.correo, t.ejCorreo, nuevo && malCorreo, t.malCorreo));
    const tarde = !nuevo && malClave && !malCorreo;
    const falta = t.reglas.filter((_, i) => !cumple()[i]).map(r => r.toLowerCase()).join(', ');
    form.append(campo('ft-clave', 'clave', t.clave, t.ejClave, nuevo ? malClave : tarde, nuevo ? t.faltaClave + falta : t.malClave));
    if (nuevo || tarde) form.append(cuadroReglas(t, tarde));

    const b = crear('button', 'entrar', s.estado === 'entrando' ? t.entrando : t.entrar);
    b.disabled = s.estado === 'entrando';
    form.append(b);
    form.addEventListener('submit', e => {
      e.preventDefault();
      s.enviado = true;
      if (correoBien() && cumple().every(Boolean)) {
        s.estado = 'entrando';
        pintar();
        espera = setTimeout(() => { s.estado = 'dentro'; pintar(true); }, 1100);
      } else pintar(correoBien() ? 'ft-clave' : 'ft-correo');
    });
    demo.append(form);
    if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
  };

  const versiones = document.querySelectorAll('[data-version]');
  versiones.forEach(v => v.addEventListener('click', () => {
    clearTimeout(espera);
    Object.assign(s, { version: v.dataset.version, enviado: false, estado: 'form' });
    versiones.forEach(x => x.setAttribute('aria-pressed', x === v));
    pintar();
  }));
  new MutationObserver(() => pintar()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  pintar();
}
