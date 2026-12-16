/**
 * Centrale configuratie van Coop Reanimatie. Prijzen, contact en werkgebied
 * staan alleen hier, zodat elke pagina, de structured data en llms.txt
 * hetzelfde zeggen.
 *
 * Zoek op TE BEVESTIGEN voor wat nog nagekeken moet worden voor livegang.
 */

export const site = {
  name: 'Coop Reanimatie',
  /**
   * Coop Reanimatie is een handelsnaam binnen de eenmanszaak die ook Coop
   * Consult draagt. Zelfde ondernemingsnummer, aparte merknaam.
   */
  legalName: 'Coop Reanimatie',
  parentBrand: { name: 'Coop Consult', url: 'https://coopconsult.be' },
  /** TE BEVESTIGEN: domeinnaam. Ook aanpassen in astro.config.mjs en robots.txt. */
  url: 'https://coopreanimatie.be',
  tagline: 'Verhuur en opleidingen',
  description:
    'Reanimatie en AED leren in kleine groepen, of Laerdal QCPR-poppen en een AED-trainer huren. Vanuit Gingelom voor Sint-Truiden, Heers en omstreken.',

  owner: {
    name: 'Dieter Vanonckelen',
    role: 'Hoger redder, duiker-redder en duikerhulpverlener',
  },

  contact: {
    /** TE BEVESTIGEN: eigen adres op het nieuwe domein, bv. info@coopreanimatie.be. */
    email: 'dieter@coopconsult.be',
    phone: '+32 496 70 37 19',
    phoneHref: '+32496703719',
  },

  address: {
    street: 'Smidstraat 8',
    postalCode: '3891',
    city: 'Gingelom',
    country: 'BE',
  },

  company: {
    enterpriseNumber: '1041.239.669',
    vatNumber: null as string | null,
  },

  /** Inhoudelijke wijzigingsdatum, met de hand bijhouden. */
  contentUpdated: '2026-12-16',

  /**
   * Het werkgebied. Deelgemeenten volgens de officiële lijsten op
   * vlaanderen.be (gemeente Gingelom, stad Sint-Truiden, gemeente Heers).
   */
  werkgebied: [
    {
      naam: 'Gingelom',
      deelgemeenten: [
        'Boekhout', 'Borlo', 'Buvingen', 'Jeuk', 'Kortijs', 'Mielen-boven-Aalst',
        'Montenaken', 'Muizen', 'Niel-bij-Sint-Truiden', 'Vorsen',
      ],
    },
    {
      naam: 'Sint-Truiden',
      deelgemeenten: [
        'Aalst', 'Brustem', 'Duras', 'Engelmanshoven', 'Gelinden', 'Gorsem',
        'Groot-Gelmen', 'Halmaal', 'Kerkom-bij-Sint-Truiden', 'Ordingen',
        'Runkelen', 'Velm', 'Wilderen', 'Zepperen',
      ],
    },
    {
      naam: 'Heers',
      deelgemeenten: [
        'Batsheers', 'Gutschoven', 'Heks', 'Horpmaal', 'Klein-Gelmen',
        'Mechelen-Bovelingen', 'Mettekoven', 'Opheers', 'Rukkelingen-Loon',
        'Vechmaal', 'Veulen',
      ],
    },
  ],
} as const;

export const nav = [
  { label: 'Opleidingen', href: '/reanimatiecursus' },
  { label: 'Baby & kind', href: '/babyreanimatie-cursus' },
  { label: 'Huren', href: '/reanimatiepop-huren' },
  { label: 'Wat moet ik doen?', href: '/wat-moet-ik-doen' },
  { label: 'Over mij', href: '/over' },
] as const;

export const addressLine = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;
export const legalIdentity = `${site.owner.name}, handelend onder de handelsnaam ${site.legalName}`;

const fmt = new Intl.NumberFormat('nl-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const euro = (n: number) => (Number.isInteger(n) ? `€${n}` : `€${fmt.format(n)}`);
export const metBtw = (n: number) => Math.round(n * 1.21 * 100) / 100;

/**
 * Opleidingen. Groepsprijzen voor bedrijven excl. btw, voor clubs en
 * particulieren incl. btw (zij recupereren geen btw). Bron: businessplan
 * december 2026.
 */
export const opleidingen = [
  {
    id: 'basis',
    naam: 'Reanimatie en AED basis',
    duur: '3 uur',
    uren: 3,
    groep: 6,
    voorWie: 'Kleine bedrijven, teams, vriendengroepen',
    prijs: 345,
    btw: 'excl' as const,
    href: '/reanimatiecursus',
  },
  {
    id: 'baby-kind',
    naam: 'Baby- en kinderreanimatie',
    duur: '3 uur',
    uren: 3,
    groep: 6,
    voorWie: 'Ouders, grootouders, onthaalouders, jeugdclubs',
    prijs: 240,
    btw: 'excl' as const,
    href: '/babyreanimatie-cursus',
  },
  {
    id: 'club',
    naam: 'Clubsessie',
    duur: '2,5 uur',
    uren: 2.5,
    groep: 6,
    voorWie: 'Sportclubs, jeugdbewegingen, verenigingen',
    prijs: 295,
    btw: 'incl' as const,
    href: '/reanimatiecursus',
  },
  {
    id: 'opfrissing',
    naam: 'Opfrissing reanimatie en AED',
    duur: '2 uur',
    uren: 2,
    groep: 6,
    voorWie: 'Wie eerder een cursus volgde',
    prijs: 245,
    btw: 'excl' as const,
    href: '/reanimatiecursus',
  },
];

/** Open sessie baby- en kinderreanimatie, per persoon, incl. btw. */
export const openSessiePrijs = 49;
export const maxGroep = 6;
export const gratisKm = 25;
export const kmPrijs = 0.4;

/** Verhuur, alle bedragen excl. btw. */
export const verhuur = [
  { wat: 'Familieset', detail: 'Volwassen, kind- en baby-QCPR-pop, 1 AED-trainer en een tablet met de QCPR-app', dag: 65, weekend: 95, week: 165 },
  { wat: 'Losse QCPR-pop', detail: 'Volwassene, kind of baby', dag: 15, weekend: 25, week: 45 },
  { wat: 'Losse AED-trainer', detail: 'Oefentoestel zonder echte schok', dag: 15, weekend: 25, week: 45 },
];
export const waarborg = 200;
export const leveringPrijs = 35;
export const reinigingBoete = 25;

/**
 * Verplaatsing boven de gratis straal: kmPrijs per km boven gratisKm, voor
 * elke rit. Een cursus is 2 ritten (heen en terug), een verhuur met levering
 * en ophaling 4 ritten. Afstand gemeten vanaf Gingelom.
 */
export const ritten = { cursus: 2, verhuur: 4 } as const;
export const voorbeeldKm = 40;
export const kmToeslag = (afstand: number, aantalRitten: number) =>
  Math.round(Math.max(0, afstand - gratisKm) * aantalRitten * kmPrijs * 100) / 100;
