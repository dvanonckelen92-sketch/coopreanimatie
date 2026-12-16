import type { APIRoute } from 'astro';
import { site, opleidingen, verhuur, verhuurWekenVooraf, euro, metBtw, uurtarief, openSessiePrijs, waarborg, leveringPrijs, gratisKm, kmPrijs, addressLine, maxGroep } from '../config/site';

export const GET: APIRoute = () => {
  const o = opleidingen
    .map((x) => `- ${x.naam}: ${x.duur}, max. ${x.groep} deelnemers, ${euro(x.prijs)} per groep excl. btw (${euro(metBtw(x.prijs))} incl. btw). Inhoud: ${x.inhoud}. Voor: ${x.voorWie.toLowerCase()}.`)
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

Prijs: één uurtarief van ${euro(uurtarief)} excl. btw (${euro(metBtw(uurtarief))} incl. btw) voor een groep tot ${maxGroep}, dus de prijs hangt alleen af van het aantal uren. Bedrijven betalen excl. btw, clubs en particulieren incl. btw. In elke formule komen volwassene, kind (peuter) en baby aan bod, met AED. De cursus baby- en kinderreanimatie legt de nadruk op baby's en peuters.

${o}
- Open sessie baby- en kinderreanimatie: ${euro(openSessiePrijs)} per persoon incl. btw. Per persoon is nooit goedkoper dan een plaats in een eigen groep.

## Verhuur

Verhuur op aanvraag: minstens ${verhuurWekenVooraf} weken vooraf aanvragen. Geen verhuur op korte termijn.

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
