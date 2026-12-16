/**
 * Maakt alle logo-afgeleiden uit brand/logo-origineel.jpg:
 * - src/assets/logo-lockup.png: het volledige logo, witruimte weggeknipt
 * - src/assets/cat-mark.png: enkel de kattenkop, voor in de header
 * - public/favicon-*.png en og-image.png
 *
 * Opnieuw draaien met `npm run logo` als het logo verandert.
 */
import sharp from 'sharp';

const bron = 'brand/logo-origineel.jpg';
const meta = await sharp(bron).metadata();
console.log('bron', meta.width, meta.height);

// Volledig logo, wit weggeknipt (drempel want het is een jpg).
const lockup = await sharp(bron).trim({ background: '#ffffff', threshold: 30 }).png().toBuffer();
await sharp(lockup).resize({ width: 1200 }).png().toFile('src/assets/logo-lockup.png');

// Kattenkop: verhoudingen relatief aan het bronbeeld (2000x1500).
const sx = meta.width / 2000, sy = meta.height / 1500;
const kop = { left: Math.round(690 * sx), top: Math.round(420 * sy), width: Math.round(620 * sx), height: Math.round(390 * sy) };
const kopRuw = await sharp(bron).extract(kop).png().toBuffer();
const kat = await sharp(kopRuw).trim({ background: '#ffffff', threshold: 30 }).png().toBuffer();
await sharp(kat).resize({ width: 400 }).png().toFile('src/assets/cat-mark.png');

async function vierkant(grootte, padding, uit) {
  const binnen = Math.round(grootte * (1 - padding * 2));
  const kern = await sharp(kat).resize({ width: binnen, height: binnen, fit: 'contain', background: '#ffffff' }).png().toBuffer();
  await sharp({ create: { width: grootte, height: grootte, channels: 4, background: '#ffffff' } })
    .composite([{ input: kern, gravity: 'center' }]).png().toFile(uit);
}
await vierkant(32, 0.02, 'public/favicon-32.png');
await vierkant(96, 0.04, 'public/favicon-96.png');
await vierkant(180, 0.1, 'public/favicon-180.png');
await vierkant(512, 0.06, 'public/favicon-512.png');
await vierkant(512, 0.18, 'public/favicon-maskable-512.png');

const ogLogo = await sharp(lockup).resize({ width: 820, height: 470, fit: 'inside' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#ffffff' } })
  .composite([{ input: ogLogo, gravity: 'center' }]).png().toFile('public/og-image.png');
console.log('klaar');
