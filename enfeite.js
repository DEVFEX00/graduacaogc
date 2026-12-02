/* T-103 · Acabamento da LP do Tecnólogo em Gestão Comercial (versão do Pedro). Não mexe em texto nem no script do Pedro.
   1) surgir e subir na rolagem (em sequência dentro de cada grupo);
   2) inclinação 3D com brilho que segue o mouse (só com mouse e sem "menos movimento");
   3) VSL: a capa carrega o vídeo só no clique, para a página abrir leve;
   4) disciplinas entram em sequência quando a pessoa troca de semestre. */
(function () {
  'use strict';
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouse = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 1 · surgir e subir. Grupos: cada item atrasa um pouco em relação ao anterior do mesmo grupo. */
  var grupos = [
    '.vsl-texto > *', '.vsl-moldura',
    '#curso .split > div > *', '#curso .photo-panel',
    '#carreira .section-head > *', '.career-layout .photo-panel', '.career-item', '.profile-band', '.profiles > div',
    '#matriz .section-head > *', '.semester-tab', '.semester-panel', '.journey-bottom',
    '#experiencia .split > div > *', '#experiencia .photo-panel', '.feature',
    '#mestria .split > div > *', '.ai-card',
    '#professores .section-head > *', '.teacher',
    '#fex .photo-panel', '#fex .split > div:last-child > *',
    '#depoimentos .testimonial-layout > div > *', '.testimonial-player',
    '#ingresso h2', '#ingresso .lead', '.step', '.enroll',
    '#faq .faq-layout > div:first-child > *', 'details',
    '.final h2', '.final p', '.final .button'
  ];
  var todos = [];
  grupos.forEach(function (sel) {
    $$(sel).forEach(function (el, i) {
      if (el.classList.contains('rev')) return;
      el.classList.add('rev'); el.style.setProperty('--d', Math.min(i, 6) * 0.08 + 's'); todos.push(el);
    });
  });
  if (calmo || !('IntersectionObserver' in window)) { todos.forEach(function (el) { el.classList.add('visto'); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    todos.forEach(function (el) { io.observe(el); });
  }

  /* 2 · 3D que acompanha o mouse */
  $$('.feature, .step, .profiles > div, .teacher, .fact, .enroll, .ai-card, .photo-panel, .semester-panel').forEach(function (el) { el.classList.add('tilt'); });
  if (mouse && !calmo) {
    $$('.tilt').forEach(function (el) {
      var forca = el.classList.contains('vsl-moldura') || el.classList.contains('semester-panel') ? 4 : 8, pedido = 0, ev = null;
      function aplicar() {
        pedido = 0; var r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - 0.5) * forca).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * forca).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      }
      el.addEventListener('pointermove', function (e) { ev = e; el.classList.add('mexendo'); if (!pedido) pedido = requestAnimationFrame(aplicar); });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('mexendo'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* 3 · VSL: o vídeo só carrega no clique */
  var capa = document.getElementById('vsl-capa'), video = document.getElementById('vsl');
  if (capa && video) {
    capa.addEventListener('click', function () {
      if (!video.src) video.src = video.getAttribute('data-src');
      capa.hidden = true; video.hidden = false; video.focus();
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    });
    /* saiu da tela tocando: pausa (o depoimento das alunas não toca junto com a VSL) */
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (!es[0].isIntersecting && !video.paused) video.pause(); }, { threshold: 0.15 }).observe(video);
    var dep = document.querySelector('.testimonial-player');
    if (dep) { dep.addEventListener('play', function () { if (!video.paused) video.pause(); }); video.addEventListener('play', function () { if (!dep.paused) dep.pause(); }); }
  }

  /* 4 · troca de semestre: as disciplinas entram em sequência */
  var lista = document.getElementById('semester-topics');
  if (lista && !calmo && 'MutationObserver' in window) {
    new MutationObserver(function () {
      $$('li', lista).forEach(function (li, i) { li.classList.add('entra'); li.style.animationDelay = i * 0.04 + 's'; });
    }).observe(lista, { childList: true });
  }
})();
