// Salvamento: sempre no navegador e, dentro do Claude, também na conta.
const CHAVE = 'masterline';
let estado = { h: {}, b: 0 };          // h = varas obtidas, b = % do Bestiary
try { estado = JSON.parse(localStorage.getItem(CHAVE)) || estado; } catch (e) {}

let nuvem = null, enviando = false, pendente = false, bestiaryEditado = false;
const editadas = {};
const aviso = texto => { document.getElementById('st').textContent = texto; };

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
  enviar();
}

async function enviar() {
  if (!nuvem) return;
  pendente = true;
  if (enviando) return;
  enviando = true;
  try {
    while (pendente) {
      pendente = false;
      aviso('Salvando…');
      await nuvem.set({ h: { ...estado.h }, b: estado.b });
    }
    aviso('✓ Salvo na sua conta');
  } catch (e) { aviso('Não salvou na conta; salvo neste navegador'); }
  enviando = false;
}

async function carregarDaConta(atualizarTela) {
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const doc = db.doc(`data/users/${await user.id()}/masterline`);
    const snap = await doc.get();
    nuvem = doc;
    if (snap.exists) {
      const salvo = snap.data();
      estado = { h: { ...salvo.h, ...editadas }, b: bestiaryEditado ? estado.b : salvo.b || 0 };
      atualizarTela();
      aviso('✓ Progresso carregado da sua conta');
    }
    if (bestiaryEditado || Object.keys(editadas).length || (!snap.exists && !snap.metadata.fromCache)) enviar();
  } catch (e) {} // fora do Claude (ex.: GitHub Pages) fica só no navegador
}
