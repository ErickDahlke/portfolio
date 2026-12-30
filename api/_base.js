// Shared by the visit log and the private panel.
const crypto = require('crypto');
const STUDIES = ['cgk', 'winona', 'zulay', 'hoppy'];
const CHANNELS = ['linkedin', 'email', 'formulario', 'outros'];
const env = process.env;

function ready() {
  return { db: !!((env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL) && (env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN)), senha: !!env.PAINEL_SENHA };
}
async function redis(commands) {
  const r = await fetch((env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL) + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + (env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN), 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map((x) => { if (x.error) throw new Error(x.error); return x.result; });
}
const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));
const token = () => crypto.createHmac('sha256', env.PAINEL_SENHA).update('painel-v1').digest('hex');
function logged(req) {
  if (!env.PAINEL_SENHA) return false;
  const m = /(?:^|;\s*)painel=([a-f0-9]{64})/.exec(req.headers.cookie || '');
  return !!m && same(m[1], token());
}
module.exports = { STUDIES, CHANNELS, ready, redis, same, token, logged };
