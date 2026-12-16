import type { APIRoute } from 'astro';
import { site, opleidingen, verhuur, euro, openSessiePrijs, waarborg, leveringPrijs, gratisKm, kmPrijs, addressLine, maxGroep } from '../config/site';

export const GET: APIRoute = () => {
  const o = opleidingen
    .map((x) => `- ${x.naam}: ${x.duur}, max. ${x.groep} deelnemers, ${euro(x.prijs)} per groep ${x.btw === 'incl' ? 'incl.' : 'excl.'} btw. Voor: ${x.voorWie.toLowerCase()}.`)
    .join('\n');
  const v = verhuur
    .map((x) => `- ${x.wat} (${x.detail}): ${euro(x.dag)} per dag, ${euro(x.weekend)} per weekend, ${euro(x.week)} per week, excl. btw.`)
    .join('\n');
  const gebied = site.werkgebied.map((g) => `- ${g.naam}: ${g.deelgemeenten.join(', ')}`).join('\n');

  const tekst = `# ${site.name}

> ${site.description}

${site.name} is een handelsnaam van ${site.owner.name} (${site.owner.role}), ${addressLine}, ondernemingsnummer ${site.company.enterpriseNumber}. Het is een zustermerk van ${site.parentBrand.name}. Contact: ${site.contact.phone}, ${site.contact.email}.

## Opleidingen

Op locatie bij de klant, in groepen van maximaal ${maxGroep}, op Laerdal QCPR-poppen (volwassene, kind, baby) met 1 AED-trainer. Inbegrepen: materiaal, QCPR-race, deelnamebewijs per deelnemer (geen officieel attest), verplaatsing tot ${gratisKm} km vanaf Gingelom (daarboven ${euro(kmPrijs)} per km boven ${gratisKm} km, heen en terug). Geen wettelijke opleiding bedrijfshulpverlener.

${o}
- Open sessie baby- en kinderreanimatie: ${euro(openSessiePrijs)} per persoon incl. btw.

## Verhuur

${v}

Waarborg ${euro(waarborg)} per set. Levering en ophaling samen ${euro(leveringPrijs)} binnen ${gratisKm} km van Gingelom. Verder: ${euro(kmPrijs)} extra per km boven ${gratisKm} km, voor elk van de 4 ritten (heen en terug bij levering en ophaling). Zelf ophalen in Gingelom gratis.

## Werkgebied

${gebied}

## Pagina's

- [Reanimatiecursus met AED](${site.url}/reanimatiecursus)
- [Cursus baby- en kinderreanimatie](${site.url}/babyreanimatie-cursus)
- [Reanimatiepop en AED-trainer huren](${site.url}/reanimatiepop-huren)
- [Hartstilstand: wat moet ik doen?](${site.url}/wat-moet-ik-doen)
- [Werkgebied](${site.url}/werkgebied)
- [Over Dieter](${site.url}/over)
- [Contact](${site.url}/contact)
`;
  return new Response(tekst, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
