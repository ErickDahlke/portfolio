// Private panel data. The password lives only in the PAINEL_SENHA environment variable.
const { ready, redis, same, token, logged } = require('./_base');
// Spaces or line breaks pasted around the password, and accent encoding, should not block the login.
const clean = (s) => (typeof s === 'string' ? s.slice(0, 500).normalize('NFC').trim() : '');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const ok = ready();
  if (!ok.db || !ok.senha) return res.status(503).json({ falta: ok });
  const cookie = (v, age) => res.setHeader('Set-Cookie', `painel=${v}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`);
  try {
    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
      b = b || {};
      if (b.sair) { cookie('', 0); return res.status(200).json({ ok: true }); }
      const [n, , ttl] = await redis([['INCR', 'tentativas'], ['EXPIRE', 'tentativas', 900, 'NX'], ['TTL', 'tentativas']]);
      const min = Math.max(1, Math.ceil(ttl / 60));
      if (n > 10) return res.status(429).json({ erro: `Muitas tentativas. Espere ${min} ${min === 1 ? 'minuto' : 'minutos'}.` });
      const typed = clean(b.senha);
      if (!typed || !same(typed, clean(process.env.PAINEL_SENHA))) return res.status(401).json({ erro: 'Senha incorreta.' });
      await redis([['DEL', 'tentativas']]);
      cookie(token(), 7776000);
      return res.status(200).json({ ok: true });
    }
    if (!logged(req)) return res.status(401).json({ entrar: true });
    const visitas = (await redis([['LRANGE', 'visitas', 0, 499]]))[0].map((x) => (typeof x === 'string' ? JSON.parse(x) : x));
    if (visitas.length) {
      const s = (await redis([['MGET', ...visitas.map((v) => 'tempo:' + v.id)]]))[0];
      visitas.forEach((v, i) => { v.s = s[i] === null ? null : +s[i]; delete v.id; });
    }
    res.status(200).json({ visitas });
  } catch (e) { console.error(e.message); res.status(502).json({ erro: 'O banco de dados não respondeu.' }); }
};
