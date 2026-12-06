/* Funções compartilhadas pelas duas páginas */
(function(){
  const L = window.LUVIT;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  window.luvitZap = (texto) => 'https://wa.me/' + L.whatsapp + '?text=' + encodeURIComponent(texto);
  window.luvitPreco = (p) => p == null ? L.precoPendente : p.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
  window.luvitEsc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Entrada suave das seções
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, {threshold: .12}) : null;
  // Faixa tracejada: cada traço surge um depois do outro
  const montaFita = (f) => {
    const n = Math.ceil(f.clientWidth / 56) + 1;
    if (f.children.length === n) return;
    f.innerHTML = Array.from({length: n}, (_, i) => `<i style="--d:${150 + i * 55}ms"></i>`).join('');
  };
  document.querySelectorAll('.fita').forEach(f => { montaFita(f); f.classList.add('revela-fita'); });
  addEventListener('resize', () => document.querySelectorAll('.fita').forEach(montaFita));
  // Cada junção de cores anima de novo sempre que entra na tela
  const ioFita = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting));
  }, {threshold: .6}) : null;
  document.querySelectorAll('.fita').forEach(f => ioFita && !reduz.matches ? ioFita.observe(f) : f.classList.add('vis'));
  // Fotos surgem sempre que entram na tela ao rolar
  const ioFoto = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting));
  }, {threshold: .2}) : null;
  window.luvitFotos = () => document.querySelectorAll('.surge').forEach(el => ioFoto && !reduz.matches ? ioFoto.observe(el) : el.classList.add('vis'));
  // Conteúdo em cascata: cada item de [data-cascata] surge depois do anterior
  window.luvitRevela = () => {
    document.querySelectorAll('[data-cascata]').forEach(box => {
      const sel = box.dataset.cascata || ':scope > *';
      const passo = +(box.dataset.passo || 120), ini = +(box.dataset.inicio || 0);
      box.querySelectorAll(sel).forEach((el, i) => { if (el.classList.contains('revela')) return; el.classList.add('revela'); el.style.setProperty('--d', (ini + i * passo) + 'ms'); });
    });
    document.querySelectorAll('.revela').forEach(el => el.addEventListener('transitionend', function fim(e) { if (e.target !== el || e.propertyName !== 'opacity') return; el.classList.remove('revela', 'vis'); el.style.removeProperty('--d'); el.removeEventListener('transitionend', fim); }));
    luvitFotos();
    document.querySelectorAll('.revela:not(.vis)').forEach(el => io && !reduz.matches ? io.observe(el) : el.classList.add('vis'));
  };
  // Transição entre páginas
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-pagina]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || reduz.matches || 'onpagereveal' in window) return;
    e.preventDefault();
    document.body.classList.add('saindo');
    setTimeout(() => { location.href = a.getAttribute('href'); }, 230);
  });
  addEventListener('pageshow', () => document.body.classList.remove('saindo'));
  // Troca de foto e nome com transição
  window.luvitTroca = (img, textos, novo) => {
    if (reduz.matches) { img.src = novo.foto; img.alt = novo.alt; textos.forEach(([el, t]) => el.textContent = t); return; }
    img.classList.add('sai'); textos.forEach(([el]) => el.classList.add('sai'));
    const pre = new Image(); pre.src = novo.foto;
    setTimeout(() => {
      const fim = () => { img.src = novo.foto; img.alt = novo.alt; textos.forEach(([el, t]) => el.textContent = t);
        requestAnimationFrame(() => { img.classList.remove('sai'); textos.forEach(([el]) => el.classList.remove('sai')); }); };
      pre.complete ? fim() : (pre.onload = pre.onerror = fim);
    }, 220);
  };
  window.ICONE_ZAP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
  document.querySelectorAll('[data-icone-zap]').forEach(el => el.insertAdjacentHTML('afterbegin', window.ICONE_ZAP));
})();
