/**
 * Maakt een wit uitgespaarde versie van het logo voor op de rode grond:
 * rood wordt wit, wit wordt transparant, de oranje ogen blijven oranje.
 * Bron: brand/logo-origineel.jpg. Draaien met `node scripts/logo-wit.mjs`.
 */
import sharp from 'sharp';

async function knockout(input, uit, breedte) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const oranje = r > 190 && g - b > 45 && g > 70;
    if (oranje) {
      // Ogen: houden, maar de gloed iets dekkender.
      data[i + 3] = 255;
      continue;
    }
    // Hoe "rood" (niet wit) is deze pixel? Wit heeft g≈255, logorood g≈40.
    const a = Math.max(0, Math.min(1, (245 - Math.min(g, b)) / (245 - 45)));
    data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; data[i + 3] = Math.round(a * 255);
  }
  await sharp(data, { raw: info }).trim().resize({ width: breedte }).png().toFile(uit);
}

const lockup = await sharp('brand/logo-origineel.jpg').trim({ background: '#ffffff', threshold: 30 }).png().toBuffer();
await knockout(lockup, 'src/assets/logo-wit.png', 1400);
const kop = await sharp('brand/logo-origineel.jpg').extract({ left: 690, top: 420, width: 620, height: 390 }).png().toBuffer();
await knockout(kop, 'src/assets/kat-wit.png', 500);
console.log('klaar');
