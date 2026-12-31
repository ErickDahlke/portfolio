// Private workspace: clients, tasks and settings. Everything here requires the panel login.
const { ready, redis, logged } = require('./_base');
const ETAPAS = ['prospectar', 'preparando', 'enviada', 'conversa', 'proposta', 'fechou', 'naodeu'];
const SITS = ['fazer', 'fazendo', 'ajustar', 'aprovar', 'feito'];
const MOEDAS = ['US$', 'R$', '€', '£'];
const ID = /^[a-z0-9-]{8,40}$/;
const DIA = 86400000;
const txt = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n) : '');
const data = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : '');
const um = (v, lista, pad) => (lista.includes(v) ? v : pad);
const num = (v, max) => { const n = Math.round(Number(v) * 100) / 100; return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0; };
const hora = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 && n < 4102444800000 ? Math.floor(n) : 0; };
const ler = (x) => (typeof x === 'string' ? JSON.parse(x) : x);

function cliente(c) {
  return {
    id: c.id, nome: txt(c.nome, 120), site: txt(c.site, 200), nicho: txt(c.nicho, 60), contato: txt(c.contato, 120), cargo: txt(c.cargo, 80),
    email: txt(c.email, 160), tel: txt(c.tel, 40), servico: txt(c.servico, 120), tipo: txt(c.tipo, 40), origem: txt(c.origem, 60),
    valor: num(c.valor, 1e8), moeda: um(c.moeda, MOEDAS, 'US$'), prioridade: um(c.prioridade, ['Alta', 'Normal'], 'Normal'),
    etapa: um(c.etapa, ETAPAS, 'prospectar'), passo: txt(c.passo, 160), quando: data(c.quando), notas: txt(c.notas, 4000), motivo: txt(c.motivo, 200),
    plano: data(c.plano), fechadoEm: data(c.fechadoEm), criado: hora(c.criado) || Date.now(), apagado: hora(c.apagado),
    hist: (Array.isArray(c.hist) ? c.hist : []).slice(-80).map((h) => ({ d: hora(h && h.d), t: txt(h && h.t, 500), k: txt(h && h.k, 12) })).filter((h) => h.d && h.t),
  };
}
function tarefa(t) {
  return {
    id: t.id, nome: txt(t.nome, 200), cliente: ID.test(t.cliente || '') ? t.cliente : '', job: txt(t.job, 120), prazo: data(t.prazo),
    prioridade: um(t.prioridade, ['Alta', 'Normal'], 'Normal'), sit: um(t.sit, SITS, 'fazer'), notas: txt(t.notas, 4000),
    feitoEm: data(t.feitoEm), criado: hora(t.criado) || Date.now(), apagado: hora(t.apagado),
  };
}
function config(c) {
  return {
    metaSemana: Math.min(200, Math.max(1, Math.round(Number(c.metaSemana)) || 10)),
    mensagens: (Array.isArray(c.mensagens) ? c.mensagens : []).slice(0, 30).map((m) => ({ nome: txt(m && m.nome, 80), texto: txt(m && m.texto, 4000) })).filter((m) => m.nome || m.texto),
  };
}
const TIPOS = { clientes: ['central:clientes', cliente], tarefas: ['central:tarefas', tarefa] };
// HGETALL over REST comes back as [field, value, field, value].
const lista = (r) => (Array.isArray(r) ? r.filter((x, i) => i % 2) : Object.values(r || {})).map(ler);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const ok = ready();
  if (!ok.db || !ok.senha) return res.status(503).json({ erro: 'A central ainda não está ligada ao banco.' });
  if (!logged(req)) return res.status(401).json({ entrar: true });
  try {
    if (req.method === 'GET') {
      const [c, t, g] = await redis([['HGETALL', 'central:clientes'], ['HGETALL', 'central:tarefas'], ['GET', 'central:config']]);
      return res.status(200).json({ clientes: lista(c), tarefas: lista(t), config: g ? ler(g) : null });
    }
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Não permitido.' });
    if (!/^application\/json/i.test(req.headers['content-type'] || '')) return res.status(415).json({ erro: 'Formato inválido.' });
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
    if (!b || typeof b !== 'object') return res.status(400).json({ erro: 'Nada para salvar.' });

    const grava = [], saida = { clientes: [], tarefas: [] };
    for (const tipo of ['clientes', 'tarefas']) {
      const itens = Array.isArray(b[tipo]) ? b[tipo] : [];
      if (!itens.length) continue;
      if (itens.length > 500) return res.status(413).json({ erro: 'No máximo 500 por vez.' });
      const [chave, limpa] = TIPOS[tipo];
      if (itens.some((x) => !x || !ID.test(x.id || ''))) return res.status(400).json({ erro: 'Item inválido.' });
      if (new Set(itens.map((x) => x.id)).size !== itens.length) return res.status(400).json({ erro: 'Item repetido.' });
      const antes = (await redis([['HMGET', chave, ...itens.map((x) => x.id)]]))[0];
      const args = [];
      for (let i = 0; i < itens.length; i++) {
        const velho = antes[i] ? ler(antes[i]) : null;
        // Someone (or another tab) saved this item first: do not overwrite it.
        if ((velho ? velho.v : 0) !== (Number(itens[i].v) || 0)) return res.status(409).json({ erro: 'Isto mudou em outra aba. Atualizei para você.' });
        const novo = limpa(itens[i]);
        if (!novo.nome) return res.status(400).json({ erro: 'Falta o nome.' });
        novo.v = (velho ? velho.v : 0) + 1; novo.mud = Date.now();
        saida[tipo].push(novo); args.push(novo.id, JSON.stringify(novo));
      }
      grava.push(['HSET', chave, ...args]);
    }
    if (b.config && typeof b.config === 'object') { saida.config = config(b.config); grava.push(['SET', 'central:config', JSON.stringify(saida.config)]); }
    if (!grava.length) return res.status(400).json({ erro: 'Nada para salvar.' });

    // First save of the day keeps a copy of how everything was, for 14 days. It also empties trash older than 30 days.
    const dia = new Date().toISOString().slice(0, 10);
    const [vez] = await redis([['SET', 'central:copia:vez:' + dia, '1', 'NX', 'EX', 172800]]);
    if (vez) {
      const [c, t, g] = await redis([['HGETALL', 'central:clientes'], ['HGETALL', 'central:tarefas'], ['GET', 'central:config']]);
      const tudo = { clientes: lista(c), tarefas: lista(t), config: g ? ler(g) : null };
      const cmds = tudo.clientes.length || tudo.tarefas.length ? [['SET', 'central:copia:' + dia, JSON.stringify(tudo), 'EX', 1209600]] : [];
      for (const tipo of ['clientes', 'tarefas']) {
        const mexidos = new Set(saida[tipo].map((x) => x.id));
        const velhos = tudo[tipo].filter((x) => x.apagado && Date.now() - x.apagado > 30 * DIA && !mexidos.has(x.id)).map((x) => x.id);
        if (velhos.length) cmds.push(['HDEL', TIPOS[tipo][0], ...velhos]);
      }
      if (cmds.length) await redis(cmds);
    }
    await redis(grava);
    res.status(200).json(saida);
  } catch (e) { console.error(e.message); res.status(502).json({ erro: 'O banco de dados não respondeu. Nada foi salvo.' }); }
};
