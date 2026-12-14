'use strict';
/* ============================================================
   CONFIGURAÇÃO DE ANALYTICS
   Para ativar o Google Analytics 4, cole o ID de medição
   (formato G-XXXXXXXXXX) entre as aspas abaixo e publique.
   Enquanto estiver vazio, nenhum script externo é carregado,
   nenhum cookie é criado e nenhuma chamada de rede é feita;
   os eventos apenas ficam registrados em window.dataLayer.
   ============================================================ */
const GA4_MEASUREMENT_ID = '';

window.dataLayer = window.dataLayer || [];
function track(eventName, params) {
  const payload = Object.assign({ event: eventName }, params || {});
  window.dataLayer.push(payload);
  if (GA4_MEASUREMENT_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params || {});
  }
}
if (GA4_MEASUREMENT_ID) {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_MEASUREMENT_ID);
  document.head.appendChild(script);
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);
}

/* Número de WhatsApp publicado no site (fonte única no JS;
   os hrefs do HTML já trazem o mesmo número para funcionar sem JS). */
const phone = 'https://wa.me/553493016633';
const defaultMessage = 'Olá, Clever! Tenho interesse em ser representante do Consórcio Gazin. Gostaria de conhecer o credenciamento.';

/* Aprimoramento progressivo: garante href/target/rel e mede o clique. */
document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
  if (!a.getAttribute('href')) {
    a.href = phone + '?text=' + encodeURIComponent(defaultMessage);
  }
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.addEventListener('click', function () {
    track('clique_whatsapp', { posicao: a.dataset.posicao || 'sem-posicao' });
  });
});
document.querySelectorAll('[data-track]').forEach(function (a) {
  a.addEventListener('click', function () {
    track(a.dataset.track, { posicao: 'materiais' });
  });
});

/* Carrossel de segmentos (cards já renderizados no HTML). */
if (window.Splide) {
  const carousel = new Splide('.splide', {
    type: 'slide', perPage: 3, perMove: 1, gap: 22, arrows: false,
    pagination: false, rewind: true, trimSpace: true,
    breakpoints: { 1024: { perPage: 2, gap: 18 }, 640: { perPage: 1, gap: 16, padding: { right: '12%' } } },
    i18n: {
      prev: 'Segmento anterior', next: 'Próximo segmento', first: 'Primeiro segmento',
      last: 'Último segmento', slideLabel: '%s de %s', select: 'Selecionar segmento %s',
      slide: 'segmento', carousel: 'carrossel', slideX: 'Ir para o segmento %s'
    }
  }).mount();
  const prev = document.querySelector('.prev');
  const next = document.querySelector('.next');
  if (prev) prev.addEventListener('click', function () { carousel.go('<'); });
  if (next) next.addEventListener('click', function () { carousel.go('>'); });
}

/* Menu mobile. */
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
if (menu && nav) {
  const closeMenu = function () {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menu');
  };
  menu.addEventListener('click', function () {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
}

/* Formulário: monta a mensagem e abre o WhatsApp (nada é armazenado). */
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = 'Olá, Clever! Meu nome é ' + String(data.get('name') || '').trim() +
      ', sou de ' + String(data.get('city') || '').trim() + '/' + data.get('state') +
      '. Tenho interesse em ser representante do Consórcio Gazin e gostaria de saber mais sobre o credenciamento.';
    track('envio_formulario', { posicao: 'contato', estado: String(data.get('state') || '') });
    window.location.href = phone + '?text=' + encodeURIComponent(text);
  });
}
