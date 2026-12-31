// Formulario de "Crear mi web": prepara un correo con las respuestas.
// No hay servidor: nada de lo que se escribe se guarda ni se envía desde la página.
{
  const form = document.getElementById('encargo');
  const aviso = document.getElementById('aviso-web');
  const correo = 'claudiahans12@gmail.com';
  const T = {
    es: { asunto: 'Quiero una página web', hola: 'Hola, Clàudia:', nombre: 'Nombre', para: 'La web es para', usuarios: 'La van a usar', tengo: 'Ya tengo', abrir: `Si no se abre tu correo, copia el mensaje y envíalo a ${correo}.`, copiado: `Mensaje copiado. Envíalo a ${correo}.`, fallo: `No se ha podido copiar. Escríbeme a ${correo}.` },
    ca: { asunto: 'Vull una pàgina web', hola: 'Hola, Clàudia:', nombre: 'Nom', para: 'El web és per a', usuarios: 'El faran servir', tengo: 'Ja tinc', abrir: `Si no s’obre el teu correu, copia el missatge i envia’l a ${correo}.`, copiado: `Missatge copiat. Envia’l a ${correo}.`, fallo: `No s’ha pogut copiar. Escriu-me a ${correo}.` },
    en: { asunto: 'I’d like a website', hola: 'Hi Clàudia,', nombre: 'Name', para: 'The website is for', usuarios: 'Who will use it', tengo: 'I already have', abrir: `If your email doesn’t open, copy the message and send it to ${correo}.`, copiado: `Message copied. Send it to ${correo}.`, fallo: `It couldn’t be copied. Write to me at ${correo}.` }
  };
  const t = () => T[document.documentElement.lang] || T.es;

  const mensaje = () => {
    const nombre = form.nombre.value.trim();
    // El texto visible de cada opción ya está en el idioma elegido
    const marcados = n => [...form.querySelectorAll(`[name=${n}]:checked`)].map(i => i.nextElementSibling.textContent).join(', ');
    const filas = [[t().nombre, nombre], [t().para, marcados('para')], [t().usuarios, form.usuarios.value.trim()], [t().tengo, marcados('tengo')]];
    return {
      asunto: t().asunto + (nombre ? ` (${nombre})` : ''),
      cuerpo: [t().hola, '', form.idea.value.trim(), '', ...filas.filter(f => f[1]).map(f => f.join(': '))].join('\r\n').trim()
    };
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const m = mensaje();
    location.href = `mailto:${correo}?subject=${encodeURIComponent(m.asunto)}&body=${encodeURIComponent(m.cuerpo)}`;
    aviso.textContent = t().abrir;
  });
  document.getElementById('copiar').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(mensaje().cuerpo);
      aviso.textContent = t().copiado;
    } catch {
      aviso.textContent = t().fallo;
    }
  });
}
