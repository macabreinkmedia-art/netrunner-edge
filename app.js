{
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Portada: la foto carga primero y el video la reemplaza cuando está listo
  if (!quieto) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: true, src: matchMedia('(max-width:900px)').matches ? 'img/hero-movil.mp4' : 'img/hero.mp4' });
    v.setAttribute('aria-hidden', 'true'); v.style.opacity = 0; v.style.transition = 'opacity .6s';
    v.oncanplay = () => { v.style.opacity = 1; v.play().catch(() => v.remove()); };
    document.querySelector('.fondo').append(v);
  }

  // Trabajos: cada reel corre solo mientras se ve
  const mira = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) return v.pause();
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  }), { threshold: .35 });
  if (!quieto) document.querySelectorAll('.obras video').forEach(v => mira.observe(v));

  // Demo
  const tabla = f => '<dl>' + f.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('') + '</dl>';
  const demos = [
    ['Arma mi calendario', '<h3>Tu semana de contenido</h3>' + tabla([['Lunes', 'Carrusel: 3 cortes que duran más de dos semanas'], ['Martes', 'Historias: hay espacio hoy, con sticker de preguntas'], ['Jueves', 'Reel: antes y después de un degradado'], ['Viernes', 'Publicación: combo corte y barba']])],
    ['Hazme el carrusel', '<h3>Carrusel listo para publicar</h3><div class="laminas"><p>3 cortes que duran más</p><p>El degradado bajo</p><p>¿Cuál te haces?</p></div><p class="nota">Sale en imágenes, con tus colores y tu letra.</p>'],
    ['Arma mi oferta', '<h3>Oferta para el martes</h3>' + tabla([['Promesa', 'Corte y barba, listo antes de volver al trabajo'], ['Precio', '$11 en vez de $13 por separado'], ['Límite', '8 espacios, solo martes'], ['La cuenta', '8 combos dejan $88 en un día flojo']])],
    ['Me dice que está caro. ¿Qué le respondo?', '<h3>Respuesta para enviar</h3><p class="globo">Está un poco caro 😕</p><p class="globo yo">Te entiendo. Incluye corte, barba y lavado, y sales listo en una sola visita. ¿Te aparto el martes a las 3?</p><p class="nota">Tú la lees, la cambias si quieres y la envías.</p>'],
  ];
  const lista = document.querySelector('.frases'), salida = document.getElementById('salida');
  lista.innerHTML = demos.map(([t], i) => `<button role="tab" id="f${i}" aria-controls="salida">${t}</button>`).join('');
  const bs = [...lista.children];
  const ver = i => {
    bs.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    salida.setAttribute('aria-labelledby', 'f' + i); salida.innerHTML = demos[i][1];
    if (!quieto) [...salida.querySelectorAll('dl div,.laminas p,.globo')].forEach((e, k) => e.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: k * 90, fill: 'backwards', easing: 'ease-out' }));
  };
  bs.forEach((b, i) => {
    b.onclick = () => ver(i);
    b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + bs.length) % bs.length; ver(n); bs[n].focus(); } };
  });
  ver(0);
}
