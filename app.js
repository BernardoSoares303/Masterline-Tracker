// Interface: lista por região, dashboard e controles.
const WIKI = 'https://fischipedia.org/wiki/';
const $ = id => document.getElementById(id);
const todas = REGIOES.flatMap(r => r.varas);
const abertas = new Set();
const tem = ([nome]) => !!estado.h[nome];

function el(tag, texto, classe) {
  const e = document.createElement(tag);
  if (texto != null) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function linkWiki(nome) {
  const a = el('a', nome);
  a.href = WIKI + encodeURIComponent(nome.split(':')[0].replace(/ /g, '_'));
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function botao(texto, acao) {
  const b = el('button', texto);
  b.type = 'button';
  b.onclick = acao;
  return b;
}

function marcar(varas, valor) {
  for (const [nome] of varas) estado.h[nome] = editadas[nome] = valor;
  salvar();
  atualizar();
}

function resumo() {
  const n = todas.filter(tem).length;
  const pct = n / todas.length * 100;
  $('rt').textContent = `${n} de ${todas.length} (${pct.toFixed(1).replace('.', ',')}%), faltam ${todas.length - n}`;
  $('rp').max = todas.length;
  $('rp').value = n;
  $('bp').value = estado.b;
  $('ring').style.setProperty('--p', pct);
  $('ring').dataset.t = Math.floor(pct) + '%';
}

function lista() {
  const busca = $('q').value.toLowerCase(), filtro = $('f').value;
  $('l').textContent = '';
  for (const { nome: regiao, varas } of REGIOES) {
    const visiveis = varas.filter(v => (regiao + v[0]).toLowerCase().includes(busca)
      && (filtro === 'all' || (filtro === 'ok') === tem(v)));
    if (!visiveis.length) continue;

    const d = el('details'), titulo = el('summary');
    const feitas = varas.filter(tem).length;
    titulo.textContent = `${regiao} (${feitas}/${varas.length})`;
    titulo.style.setProperty('--g', feitas / varas.length * 100 + '%');
    d.open = !!busca || abertas.has(regiao);
    d.ontoggle = () => d.open ? abertas.add(regiao) : abertas.delete(regiao);

    const acoes = el('div', null, 'acts');
    acoes.append(botao('✓ Marcar todas', () => marcar(varas, true)),
                 botao('✕ Desmarcar todas', () => marcar(varas, false)));

    const grade = el('div', null, 'rods');
    for (const vara of visiveis) {
      const item = el('label', null, 'r'), caixa = el('input'), texto = el('span');
      caixa.type = 'checkbox';
      caixa.checked = tem(vara);
      caixa.onchange = () => marcar([vara], caixa.checked);
      texto.append(linkWiki(vara[0]), el('small', vara[1]));
      item.append(caixa, texto);
      grade.append(item);
    }
    d.append(titulo, acoes, grade);
    $('l').append(d);
  }
}

function dashboard() {
  const caixa = $('dash');
  if (caixa.hidden) return;
  caixa.textContent = '';

  const completas = REGIOES.filter(r => r.varas.every(tem)).length;
  const n = todas.filter(tem).length;
  const numeros = el('div', null, 'kpis');
  for (const [valor, rotulo] of [[n, 'Encontradas'], [todas.length - n, 'Faltando'],
      [`${completas}/${REGIOES.length}`, 'Regiões completas'], [estado.b + '%', 'Bestiary']]) {
    const c = el('section');
    c.append(el('strong', valor), el('small', rotulo));
    numeros.append(c);
  }

  const perto = el('section');
  perto.append(el('b', 'Regiões mais perto de completar'));
  REGIOES.map(r => ({ ...r, falta: r.varas.filter(v => !tem(v)).length }))
    .filter(r => r.falta).sort((a, b) => a.falta - b.falta).slice(0, 5)
    .forEach(r => {
      const barra = el('progress');
      barra.max = r.varas.length;
      barra.value = r.varas.length - r.falta;
      perto.append(el('p', `${r.nome} · faltam ${r.falta}`), barra);
    });

  const colunas = el('div', null, 'cols');
  for (const [titulo, obtida] of [['❌ Não encontradas', false], ['✅ Encontradas', true]]) {
    const secao = el('section'), ul = el('ul');
    for (const regiao of REGIOES) {
      for (const vara of regiao.varas.filter(v => tem(v) === obtida)) {
        const li = el('li'), info = el('div');
        info.append(linkWiki(vara[0]), el('small', `${regiao.nome} · ${vara[1]}`));
        li.append(info, botao(obtida ? '↩' : '✓', () => marcar([vara], !obtida)));
        ul.append(li);
      }
    }
    secao.append(el('b', `${titulo} (${ul.children.length})`), ul);
    colunas.append(secao);
  }
  caixa.append(numeros, perto, colunas);
}

function atualizar() {
  $('b').value = estado.b;
  resumo();
  lista();
  dashboard();
}

$('q').oninput = lista;
$('f').onchange = lista;
$('b').oninput = e => {
  bestiaryEditado = true;
  estado.b = Math.min(100, Math.max(0, +e.target.value || 0));
  salvar();
  resumo();
  dashboard();
};
$('v').onclick = () => {
  const abrir = $('dash').hidden;
  $('dash').hidden = !abrir;
  $('l').hidden = abrir;
  document.querySelector('.bar').style.display = abrir ? 'none' : '';
  $('v').textContent = abrir ? '📋 Voltar à lista' : '📊 Abrir dashboard';
  $('v').setAttribute('aria-pressed', abrir);
  dashboard();
};
let confirmar = false;
$('z').onclick = () => {
  confirmar = !confirmar;
  $('z').textContent = confirmar ? 'Clique de novo para confirmar' : 'Zerar progresso';
  if (confirmar) return;
  marcar(todas, false);
  estado.b = 0;
  bestiaryEditado = true;
  salvar();
  atualizar();
};

atualizar();
carregarDaConta(atualizar);
