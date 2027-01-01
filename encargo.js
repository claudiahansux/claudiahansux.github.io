// Formularios de "Crear mi web" y de Contacto: preparan un mensaje con las respuestas y lo copian.
// No hay servidor: nada de lo que se escribe se guarda ni se envía desde la página.
{
  const form = document.querySelector('#encargo, #consulta');
  const aviso = document.getElementById('aviso-web');
  const enlace = document.getElementById('ir-linkedin');
  const correo = document.getElementById('ir-correo');
  const T = {
    es: { asunto: 'Un proyecto nuevo', servicios: 'Me interesa', hola: 'Hola, Clàudia:', nombre: 'Nombre', para: 'La web es para', usuarios: 'La van a usar', tengo: 'Ya tengo', copiado: 'Mensaje copiado. Envíamelo por correo, que ya se abre escrito, o pégalo en LinkedIn.', fallo: 'No se ha podido copiar. Envíamelo por correo, que ya se abre escrito, o escríbeme por LinkedIn.' },
    ca: { asunto: 'Un projecte nou', servicios: 'M’interessa', hola: 'Hola, Clàudia:', nombre: 'Nom', para: 'El web és per a', usuarios: 'El faran servir', tengo: 'Ja tinc', copiado: 'Missatge copiat. Envia-me’l per correu, que ja s’obre escrit, o enganxa’l a LinkedIn.', fallo: 'No s’ha pogut copiar. Envia-me’l per correu, que ja s’obre escrit, o escriu-me per LinkedIn.' },
    en: { asunto: 'A new project', servicios: 'I’m interested in', hola: 'Hi Clàudia,', nombre: 'Name', para: 'The website is for', usuarios: 'Who will use it', tengo: 'I already have', copiado: 'Message copied. Send it by email, which opens already written, or paste it into LinkedIn.', fallo: 'It couldn’t be copied. Send it by email, which opens already written, or write to me on LinkedIn.' }
  };
  const t = () => T[document.documentElement.lang] || T.es;

  const mensaje = () => {
    // El texto visible de cada opción ya está en el idioma elegido
    const marcados = n => [...form.querySelectorAll(`[name=${n}]:checked`)].map(i => i.nextElementSibling.textContent).join(', ');
    const filas = [[t().nombre, form.nombre.value.trim()], [t().servicios, marcados('servicios')], [t().para, marcados('para')], [t().usuarios, form.usuarios?.value.trim()], [t().tengo, marcados('tengo')]];
    return [t().hola, '', form.idea.value.trim(), '', ...filas.filter(f => f[1]).map(f => f.join(': '))].join('\n').trim();
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(mensaje());
      aviso.textContent = t().copiado;
    } catch {
      aviso.textContent = t().fallo;
    }
    correo.href = `${correo.href.split('?')[0]}?subject=${encodeURIComponent(t().asunto)}&body=${encodeURIComponent(mensaje())}`;
    correo.hidden = enlace.hidden = false;
  });
}
