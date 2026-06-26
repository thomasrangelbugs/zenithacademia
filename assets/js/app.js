
(function(){
  const root = document.documentElement;
  const body = document.body;
  if(!root || !body) return;

  let track = document.querySelector('.scroll-progress-wrap');
  if(!track){
    track = document.createElement('div');
    const bar = document.createElement('div');
    track.className = 'scroll-progress-wrap';
    track.setAttribute('aria-hidden', 'true');
    bar.className = 'scroll-progress-bar';
    track.appendChild(bar);
    body.appendChild(track);
  }

  let rafId = null;
  function updateProgress(){
    rafId = null;
    const maxScroll = root.scrollHeight - window.innerHeight;
    const ratio = maxScroll <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
    root.style.setProperty('--scroll-progress', ratio.toFixed(4));

    if(ratio >= 0.995) track.classList.add('is-complete');
    else track.classList.remove('is-complete');
  }

  function requestUpdate(){
    if(rafId === null) rafId = window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  window.addEventListener('load', requestUpdate);
  document.addEventListener('DOMContentLoaded', requestUpdate);
  requestUpdate();
})();

(function(){
  const toggle = document.querySelector('#navToggle');
  const menu = document.querySelector('#navLinks');
  if(!toggle || !menu) return;
  // A11y
  toggle.setAttribute('aria-controls', menu.id || 'navLinks');
  toggle.setAttribute('aria-expanded', 'false');

  function setExpanded(isOpen){
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
  function closeMenu(){
    if(menu.classList.contains('open')){
      menu.classList.remove('open');
      setExpanded(false);
    }
  }

  toggle.addEventListener('click', (e)=>{
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    setExpanded(isOpen);
  });
  menu.addEventListener('click', (e)=>{ if(e.target && e.target.tagName === 'A'){ closeMenu(); } });
  document.addEventListener('click', (e)=>{ if(menu.classList.contains('open') && !menu.contains(e.target) && e.target !== toggle){ closeMenu(); } });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape'){ closeMenu(); } });

  // Se o usuário redimensionar para desktop, fecha o menu mobile
  window.addEventListener('resize', ()=>{ if(window.innerWidth > 980) closeMenu(); }, { passive: true });
})();

// ===== Link ativo na navegação (sem inline style) =====
(function(){
  const nav = document.getElementById('navLinks');
  if(!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href]'));
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  links.forEach((a)=>{
    const href = (a.getAttribute('href') || '').trim();
    if(!href) return;
    if(href.startsWith('#')) return;
    if(/^(https?:)?\/\//i.test(href)) return;
    if(href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const file = href.split('/').pop().toLowerCase();
    if(file === current){
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();

// ===== Botão flutuante WhatsApp (conversão + mobile) =====
(function(){
  try{
    if(document.querySelector('.fab-wa')) return;

    const url = 'https://wa.me/5551990164661';
    const fab = document.createElement('a');
    fab.className = 'fab-wa';
    fab.href = url;
    fab.target = '_blank';
    fab.rel = 'noopener';
    fab.setAttribute('aria-label', 'Falar no WhatsApp');
    fab.innerHTML = '<strong>WhatsApp</strong><span>Falar agora</span>';

    document.body.appendChild(fab);

    function onScroll(){
      if(window.scrollY > 180) fab.classList.add('show');
      else fab.classList.remove('show');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  } catch(e){
    console.error('WhatsApp FAB error:', e);
  }
})();

// ===== Lightbox da galeria =====
(function () {
  const galleryImgs = Array.from(document.querySelectorAll('.gallery img'));
  if (!galleryImgs.length) return;

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const btnPrev = lb.querySelector('.lb-prev');
  const btnNext = lb.querySelector('.lb-next');
  const btnClose = lb.querySelector('.lb-close');

  let idx = 0;

  function openAt(i){
    idx = (i + galleryImgs.length) % galleryImgs.length;
    lbImg.src = galleryImgs[idx].getAttribute('src');
    lbImg.alt = galleryImgs[idx].getAttribute('alt') || 'Imagem ampliada';
    lb.classList.add('open');
    document.documentElement.classList.add('lb-lock');
    document.body.classList.add('lb-lock');
    lb.setAttribute('aria-hidden', 'false');
  }
  function close(){
    lb.classList.remove('open');
    document.documentElement.classList.remove('lb-lock');
    document.body.classList.remove('lb-lock');
    lb.setAttribute('aria-hidden', 'true');
  }
  function next(){ openAt(idx + 1); }
  function prev(){ openAt(idx - 1); }

  // Clique nas miniaturas
  galleryImgs.forEach((img, i) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openAt(i));
  });

  // Controles
  btnClose.addEventListener('click', close);
  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);

  // Fecha ao clicar no fundo (não nos botões ou imagem)
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  // Teclado
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  });
})();

// ===== Scroll reveal + header motion (Zenith upgrade) =====
(function(){
  function initZenithMotion(){
    try{
      var selectors = [
        'section',
        '.hero',
        '.promo-card',
        '.card',
        '.card-verde',
        '.caixa-verde',
        '.box-verde',
        '.mmc-card'
      ];

      var candidates = Array.prototype.slice.call(
        document.querySelectorAll(selectors.join(','))
      );

      // limpa estados antigos
      candidates.forEach(function(el){ el.classList.remove('reveal','reveal-visible'); });

      if(candidates.length && 'IntersectionObserver' in window){
        candidates.forEach(function(el){ el.classList.add('reveal'); });

        var observer = new IntersectionObserver(function(entries){ 
          entries.forEach(function(entry){ 
            if(entry.isIntersecting){
              entry.target.classList.add('reveal-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });

        candidates.forEach(function(el){ observer.observe(el); });

        // Fallback: garante tudo visível se algo travar
        setTimeout(function(){
          document.querySelectorAll('.reveal').forEach(function(el){ 
            if(!el.classList.contains('reveal-visible')){
              el.classList.add('reveal-visible');
            }
          });
        }, 2000);
      } else {
        // Navegador sem IntersectionObserver: mostra tudo
        candidates.forEach(function(el){
          el.classList.add('reveal-visible');
        });
      }

      var body = document.body;
      function onScroll(){
        if(window.scrollY > 16){
          body.classList.add('is-scrolled');
        } else {
          body.classList.remove('is-scrolled');
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    } catch(e){
      console.error('Zenith motion script error:', e);
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initZenithMotion);
  } else {
    initZenithMotion();
  }

  window.addEventListener('pageshow', function(e){
    if(e.persisted) initZenithMotion();
  });

  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'visible'){
      setTimeout(initZenithMotion, 150);
    }
  });

})();
