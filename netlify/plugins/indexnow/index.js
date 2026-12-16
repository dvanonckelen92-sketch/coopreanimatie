// Meldt nieuwe en gewijzigde pagina's aan IndexNow (Bing, Yandex, Seznam, Naver)
// na elke geslaagde productiedeploy. Google doet niet mee; die leest de sitemap.
//
// Werkt zonder instellingen:
// - de sleutel is het bestand <32 hex>.txt in de publish-map (uit public/),
// - de URL's komen uit sitemap-index.xml of sitemap.xml,
// - een hash per pagina wordt in de Netlify-cache bewaard, zodat enkel pagina's
//   die sinds de vorige geslaagde melding veranderd zijn opnieuw gemeld worden.
//   Mislukt de melding, dan blijft de oude stand staan en probeert de volgende
//   deploy opnieuw.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STATE = '.indexnow-state.json';

function findKey(dir) {
  for (const f of readdirSync(dir)) {
    const m = f.match(/^([a-f0-9]{8,128})\.txt$/i);
    if (m && readFileSync(join(dir, f), 'utf8').trim() === m[1]) return m[1];
  }
  return null;
}

function readSitemapUrls(dir) {
  const locs = (file) =>
    [...readFileSync(join(dir, file), 'utf8').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  const index = ['sitemap-index.xml', 'sitemap.xml'].find((f) => existsSync(join(dir, f)));
  if (!index) return [];
  const entries = locs(index);
  if (!/<sitemapindex/.test(readFileSync(join(dir, index), 'utf8'))) return entries;
  return entries.flatMap((u) => {
    const file = new URL(u).pathname.replace(/^\//, '');
    return existsSync(join(dir, file)) ? locs(file) : [];
  });
}

function htmlFileFor(dir, url) {
  const p = decodeURIComponent(new URL(url).pathname).replace(/^\/|\/$/g, '');
  const candidates = p ? [`${p}.html`, `${p}/index.html`] : ['index.html'];
  return candidates.map((c) => join(dir, c)).find(existsSync);
}

export const onSuccess = async ({ constants, utils }) => {
  if (process.env.CONTEXT !== 'production') {
    console.log(`IndexNow: overgeslagen (context ${process.env.CONTEXT}).`);
    return;
  }
  const dir = constants.PUBLISH_DIR;
  const key = findKey(dir);
  if (!key) return console.log('IndexNow: geen sleutelbestand <sleutel>.txt gevonden, overgeslagen.');

  const urls = readSitemapUrls(dir);
  if (!urls.length) return console.log('IndexNow: geen sitemap gevonden, overgeslagen.');
  const host = new URL(urls[0]).host;

  const hashes = {};
  for (const u of urls) {
    const file = htmlFileFor(dir, u);
    if (file) hashes[u] = createHash('sha256').update(readFileSync(file)).digest('hex');
  }

  await utils.cache.restore(STATE);
  const previous = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
  const changed = urls.filter((u) => !hashes[u] || hashes[u] !== previous[u]);
  if (!changed.length) return console.log('IndexNow: geen gewijzigde pagina’s.');

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: changed }),
    });
    if (res.status !== 200 && res.status !== 202) {
      console.log(`IndexNow: melding geweigerd (HTTP ${res.status}) ${await res.text()}`.trim());
      return;
    }
    writeFileSync(STATE, JSON.stringify(hashes));
    await utils.cache.save(STATE);
    console.log(`IndexNow: ${changed.length} URL('s) gemeld voor ${host} (HTTP ${res.status}).`);
  } catch (e) {
    console.log(`IndexNow: melding mislukt: ${e.message}`);
  }
};
