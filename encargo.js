// Formulario de "Crear mi web": prepara un correo con las respuestas.
// No hay servidor: nada de lo que se escribe se guarda ni se envía desde la página.
{
  const form = document.getElementById('encargo');
  const aviso = document.getElementById('aviso-web');
  const correo = 'claudiahans12@gmail.com';
  const en = () => document.documentElement.lang === 'en';

  const mensaje = () => {
    const nombre = form.nombre.value.trim();
    const marcados = n => [...form.querySelectorAll(`[name=${n}]:checked`)].map(i => en() ? i.dataset.valorEn : i.value).join(', ');
    const filas = en()
      ? [['Name', nombre], ['The website is for', marcados('para')], ['Who will use it', form.usuarios.value.trim()], ['I already have', marcados('tengo')]]
      : [['Nombre', nombre], ['La web es para', marcados('para')], ['La van a usar', form.usuarios.value.trim()], ['Ya tengo', marcados('tengo')]];
    return {
      asunto: (en() ? 'I’d like a website' : 'Quiero una página web') + (nombre ? ` (${nombre})` : ''),
      cuerpo: [en() ? 'Hi Clàudia,' : 'Hola, Clàudia:', '', form.idea.value.trim(), '', ...filas.filter(f => f[1]).map(f => f.join(': '))].join('\r\n').trim()
    };
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const m = mensaje();
    location.href = `mailto:${correo}?subject=${encodeURIComponent(m.asunto)}&body=${encodeURIComponent(m.cuerpo)}`;
    aviso.textContent = en() ? `If your email doesn’t open, copy the message and send it to ${correo}.` : `Si no se abre tu correo, copia el mensaje y envíalo a ${correo}.`;
  });
  document.getElementById('copiar').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(mensaje().cuerpo);
      aviso.textContent = en() ? `Message copied. Send it to ${correo}.` : `Mensaje copiado. Envíalo a ${correo}.`;
    } catch {
      aviso.textContent = en() ? `It couldn’t be copied. Write to me at ${correo}.` : `No se ha podido copiar. Escríbeme a ${correo}.`;
    }
  });
}
