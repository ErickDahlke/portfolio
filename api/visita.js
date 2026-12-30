// Records an opening of a case study: when, which study, which channel, rough place, device, time open.
// No IP address, no name, no cookie, no visitor identifier.
const { STUDIES, CHANNELS, ready, redis, logged } = require('./_base');
const BOT = /bot|crawl|spider|preview|headless|lighthouse|facebookexternalhit|slurp|monitor|curl|python/i;
const dec = (v) => { try { return decodeURIComponent(v || '').slice(0, 60); } catch (e) { return ''; } };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  const h = req.headers, site = h['sec-fetch-site'];
  if ((site && site !== 'same-origin') || BOT.test(h['user-agent'] || '') || !ready().db || logged(req)) return res.status(204).end();
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || !/^[a-z0-9]{8,20}$/.test(b.id || '')) return res.status(400).end();
  try {
    if (b.s !== undefined) {
      const s = Math.min(7200, Math.max(0, Math.round(+b.s) || 0));
      await redis([['SET', 'tempo:' + b.id, s, 'EX', 15552000]]);
    } else {
      if (!STUDIES.includes(b.e)) return res.status(400).end();
      const v = {
        id: b.id, t: Date.now(), e: b.e, c: CHANNELS.includes(b.c) ? b.c : 'outros',
        p: dec(h['x-vercel-ip-country']).slice(0, 2), r: dec(h['x-vercel-ip-country-region']).slice(0, 3),
        l: dec(h['x-vercel-ip-city']), z: dec(h['x-vercel-ip-timezone']),
        d: /ipad|tablet/i.test(h['user-agent'] || '') ? 'tablet' : /mobi|iphone|android/i.test(h['user-agent'] || '') ? 'celular' : 'computador',
      };
      await redis([['LPUSH', 'visitas', JSON.stringify(v)], ['LTRIM', 'visitas', 0, 999]]);
    }
  } catch (e) { console.error(e.message); }
  res.status(204).end();
};
