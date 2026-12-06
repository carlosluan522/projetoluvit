{
  const L = window.LUVIT, $ = (s) => document.querySelector(s), esc = luvitEsc;
  const qtd = Object.fromEntries(L.sabores.map(s => [s.id, 0]));
  let tentou = false;

  $('#lista').innerHTML = L.sabores.map(s => `
    <li class="item" data-id="${esc(s.id)}">
      <img class="surge" src="${esc(s.foto)}" alt="" width="64" height="52" loading="lazy">
      <div><b>${esc(s.nome)}</b>${s.natural ? '<span class="natural">100% natural</span>' : ''}${s.peso ? `<span class="peso">${esc(s.peso)} · unidade</span>` : ''}<small>${esc(s.preco == null ? luvitPreco(null) : luvitPreco(s.preco))}</small></div>
      <div class="qtd">
        <button type="button" data-d="-1" aria-label="Diminuir ${esc(s.nome)}" disabled>−</button>
        <output aria-label="Quantidade de ${esc(s.nome)}">0</output>
        <button type="button" data-d="1" aria-label="Aumentar ${esc(s.nome)}">+</button>
      </div>
    </li>`).join('');
  $('#embs').innerHTML = L.embalagens.map((e, i) => `
    <label class="emb surge" style="--d:${i * 90}ms"><input type="radio" name="embalagem" value="${i}"><span>
      <img src="${esc(e.foto)}" alt="" loading="lazy">${esc(e.nome)}${e.acrescimoPorTrufa ? `<b class="extra">+ ${esc(luvitPreco(e.acrescimoPorTrufa))}/trufa</b>` : e.preco ? `<b class="extra">+ ${esc(luvitPreco(e.preco))}</b>` : '<b class="extra gratis">Sem custo adicional</b>'}<small>Capacidade: ${esc(e.capacidade)}</small>${e.trufasExatas ? `<em class="trava" data-trava="${i}"></em>` : ''}</span></label>`).join('');
  $('#pix-chave').textContent = L.pix.chaveTexto;
  $('#pix-tit').textContent = L.pix.titular;
  $('#pix-inst').textContent = L.pix.instituicao;

  $('#lista').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const li = b.closest('li'), id = li.dataset.id;
    if (+b.dataset.d > 0 && limite() && total() >= limite()) return;
    qtd[id] = Math.max(0, Math.min(999, qtd[id] + +b.dataset.d));
    const out = li.querySelector('output');
    out.textContent = qtd[id];
    out.classList.remove('pula'); void out.offsetWidth; out.classList.add('pula');
    li.querySelector('[data-d="-1"]').disabled = qtd[id] === 0;
    li.classList.toggle('tem', qtd[id] > 0);
    atualiza();
  });

  // Máscara de telefone
  const tel = $('#tel');
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '').slice(0, 11);
    let f = d;
    if (d.length > 2) f = `(${d.slice(0, 2)}) ` + (d.length > 10 ? d.slice(2, 7) + '-' + d.slice(7) : d.length > 6 ? d.slice(2, 6) + '-' + d.slice(6) : d.slice(2));
    else if (d.length) f = '(' + d;
    tel.value = f;
  });

  const entrega = () => document.querySelector('input[name=entrega]:checked')?.value || 'Retirada via aplicativo';
  const porNos = () => entrega() === 'Enviado por nós';
  const embalagem = () => { const r = document.querySelector('input[name=embalagem]:checked'); return r ? L.embalagens[+r.value] : null; };
  const total = () => Object.values(qtd).reduce((a, b) => a + b, 0);
  const pendente = () => L.sabores.some(s => qtd[s.id] > 0 && s.preco == null);
  const valor = () => L.sabores.reduce((a, s) => a + qtd[s.id] * (s.preco || 0), 0);
  const valorTexto = () => luvitPreco(valor()) + (pendente() ? ' + sabores a confirmar' : '');
  const extraUn = () => embalagem()?.acrescimoPorTrufa || 0;
  const fixo = () => embalagem()?.preco || 0;
  const limite = () => embalagem()?.trufasExatas || 0;
  const extra = () => total() * extraUn() + fixo();
  const temExtra = () => extraUn() > 0 || fixo() > 0;
  const extraTexto = () => extraUn() ? `+ ${luvitPreco(total() * extraUn())} (${total()} × ${luvitPreco(extraUn())})` : `+ ${luvitPreco(fixo())}`;
  const totalGeral = () => valor() + extra();
  const totalTexto = () => luvitPreco(totalGeral()) + (pendente() ? ' + sabores a confirmar' : '');
  const val = (id) => $('#' + id).value.trim();
  const endereco = () => {
    if (!porNos()) return '';
    let t = [val('rua'), val('numero')].filter(Boolean).join(', ');
    if (val('bairro')) t += (t ? ' - ' : '') + val('bairro');
    if (val('comp')) t += ', ' + val('comp');
    if (val('ref')) t += ' (Referência: ' + val('ref') + ')';
    return t;
  };
  const escolhidos = () => L.sabores.filter(s => qtd[s.id] > 0).map(s => `${qtd[s.id]} × ${s.nome}`);

  function mensagem() {
    const sep = '────────────────────';
    const L1 = [
      'Olá, *LUVIT*! Gostaria de fazer uma encomenda.', sep,
      '*DADOS DO CLIENTE*', '*Nome:* ' + val('nome'), '*Telefone:* ' + val('tel'), sep,
      '*SABORES E QUANTIDADES*', ...escolhidos().map(x => '• ' + x), '*Total de trufas:* ' + total(), sep,
      '*EMBALAGEM*', embalagem()?.nome || '', sep,
      '*VALORES*', 'Valor das trufas: ' + valorTexto()];
    if (temExtra()) L1.push('Acréscimo da embalagem: ' + extraTexto());
    L1.push('*Total: ' + totalTexto() + '*', sep, '*OPÇÃO DE ENVIO*', '*Envio:* ' + entrega());
    if (porNos()) L1.push('*Endereço:* ' + endereco(), '*Valor da entrega:* a confirmar e acrescentar ao pedido');
    L1.push(sep, 'Aguardo a confirmação do valor e da disponibilidade.');
    return L1.join('\n');
  }


  function atualiza() {
    $('#total').textContent = total();
    // Trava das embalagens com quantidade exata (Caixinha: 5 trufas)
    L.embalagens.forEach((e, i) => {
      if (!e.trufasExatas) return;
      const inp = document.querySelector(`input[name=embalagem][value="${i}"]`), tv = document.querySelector(`[data-trava="${i}"]`);
      const t = total(), n = e.trufasExatas, bloqueada = t !== n;
      inp.disabled = bloqueada; inp.closest('.emb').classList.toggle('bloqueada', bloqueada);
      if (bloqueada && inp.checked) inp.checked = false;
      const falta = n - t;
      tv.textContent = !bloqueada ? `Disponível: ${n} trufas` : falta > 0 ? `Faltam ${falta} ${falta === 1 ? 'trufa' : 'trufas'}` : `Só com ${n} trufas. Tire ${-falta}.`;
      tv.classList.toggle('ok', t === n);
    });
    const lim = limite();
    document.querySelectorAll('#lista [data-d="1"]').forEach(b => b.disabled = !!lim && total() >= lim);
    $('#limite').textContent = lim ? `${embalagem().nome}: escolha exatamente ${lim} trufas (${total()} de ${lim}).` : '';
    $('#limite').classList.toggle('on', !!lim);
    $('#limite').classList.toggle('ok', !!lim && total() === lim);
    $('#valor').textContent = total() ? '· ' + totalTexto() : '';
    const vazio = (t) => `<span class="vazio">${t}</span>`;
    const itens = escolhidos();
    const linhas = [
      ['Sabores', itens.length ? '<ul>' + itens.map(i => `<li>${esc(i)}</li>`).join('') + '</ul>' : vazio('Nenhum sabor ainda')],
      ['Total de trufas', String(total())],
      ['Valor das trufas', total() ? esc(valorTexto()) : vazio('R$ 0,00')],
      ['Embalagem', embalagem() ? esc(embalagem().nome) : vazio('Não escolhida')],
      ...(temExtra() ? [['Acréscimo da embalagem', esc(extraTexto())]] : []),
      ['Total', total() ? `<strong class="tot">${esc(totalTexto())}</strong>` : vazio('R$ 0,00')],
      ['Nome', val('nome') ? esc(val('nome')) : vazio('—')],
      ['Telefone', val('tel') ? esc(val('tel')) : vazio('—')],
      ['Envio', entrega()]
    ];
    if (porNos()) linhas.push(['Endereço', endereco() ? esc(endereco()) : vazio('Preencha o endereço')], ['Valor da entrega', vazio('A confirmar pelo WhatsApp')]);
    $('#resumo').innerHTML = linhas.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('');
    const env = $('#enviar');
    if (valida(false, false)) env.href = luvitZap(mensagem()); else env.removeAttribute('href');
    if (tentou) valida(false);
  }

  function valida(foca, mostrar = true) {
    const erros = [];
    const marca = (el, ruim) => { if (mostrar) el.classList.toggle('invalido', ruim); if (ruim) erros.push(el); };
    const faltaLimite = limite() && total() !== limite();
    if (mostrar) $('#p-sabores .erro-msg').textContent = faltaLimite ? `A ${embalagem().nome} leva exatamente ${limite()} trufas. Você escolheu ${total()}.` : 'Adicione pelo menos uma trufa.';
    marca($('#p-sabores'), total() < 1 || faltaLimite);
    marca($('#p-emb'), !embalagem());
    marca($('#nome').closest('.campo'), val('nome').length < 2);
    const dig = val('tel').replace(/\D/g, '');
    marca($('#tel').closest('.campo'), dig.length < 10 || dig.length > 11);
    document.querySelectorAll('[data-entrega]').forEach(i => marca(i.closest('.campo'), porNos() && !i.value.trim()));
    if (!mostrar) return erros.length === 0;
    const av = $('#aviso');
    av.textContent = erros.length ? 'Falta pouco! Confira os campos destacados.' : '';
    av.classList.toggle('on', erros.length > 0);
    if (foca && erros.length) {
      erros[0].scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'});
      const alvo = erros[0].querySelector('input:not([type=radio]), button[data-d="1"], input');
      alvo && setTimeout(() => alvo.focus({preventScroll: true}), 350);
    }
    return erros.length === 0;
  }

  document.addEventListener('change', (e) => {
    if (e.target.name === 'entrega') {
      const sim = porNos();
      $('#endereco').classList.toggle('aberto', sim);
      document.querySelectorAll('[data-entrega]').forEach(i => i.required = sim);
      document.querySelectorAll('#endereco input').forEach(i => i.tabIndex = sim ? 0 : -1);
    }
    atualiza();
  });
  $('#embs').addEventListener('click', (e) => {
    const lab = e.target.closest('.emb.bloqueada'); if (!lab) return;
    e.preventDefault();
    const tv = lab.querySelector('.trava'); tv.classList.remove('pisca'); void tv.offsetWidth; tv.classList.add('pisca');
  });
  $('#form').addEventListener('input', atualiza);
  $('#form').addEventListener('submit', (e) => e.preventDefault());
  document.querySelectorAll('#endereco input').forEach(i => i.tabIndex = -1);

  $('#enviar').addEventListener('click', (e) => {
    tentou = true;
    atualiza();
    if (!valida(true)) { e.preventDefault(); e.stopPropagation(); return; }
  });

  $('#enviar').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !$('#enviar').hasAttribute('href')) { e.preventDefault(); $('#enviar').click(); } });

  const copiado = $('#copiado'), btnCopiar = $('#copiar');
  btnCopiar.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(L.pix.chave); ok = true; } catch (_) {
      const t = document.createElement('textarea'); t.value = L.pix.chave; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      t.remove();
    }
    copiado.textContent = ok ? 'Chave copiada' : 'Não deu para copiar. Chave: ' + L.pix.chave;
    copiado.classList.add('on'); btnCopiar.classList.toggle('ok', ok);
    clearTimeout(btnCopiar._t);
    btnCopiar._t = setTimeout(() => { copiado.classList.remove('on'); btnCopiar.classList.remove('ok'); }, 2600);
  });

  atualiza();
  luvitRevela();
}
