import { loadFont } from '@remotion/fonts';
import type { CSSProperties, ReactNode } from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

loadFont({ family: 'Montserrat', url: staticFile('montserrat-latin-wght-normal.woff2'), weight: '100 900' });

/* Huisstijl "Eén rood": rode grond, wit reliëf, geen andere kleuren. */
const ROOD = '#d0262c';
const NACHT = '#7e1418';
const WIT = '#ffffff';
const FONT = 'Montserrat, sans-serif';

/* 110 duwen per minuut: één slag duurt 30 × 60 / 110 ≈ 16,36 frames. */
const SLAG = (30 * 60) / 110;
const DUW_START = 100;
const DUW_EIND = DUW_START + 30 * SLAG;

/* Ademhalingscontrole: 10 echte seconden, met kijken, luisteren en voelen. */
const ADEM_START = 100;
const ADEM_EIND = ADEM_START + 10 * 30;

// Optioneel beademen: twee beademingen van ongeveer 1 s (ERC 2025).
const BLAAS = [170, 232];
const DUUR = { intro: 120, s1: 270, s2: 270, s3: ADEM_EIND + 110, s4: Math.ceil(DUW_EIND) + 110, s4b: 340, s5: 360, outro: 180 };
export const totaal = Object.values(DUUR).reduce((a, b) => a + b, 0);

const uit = Easing.bezier(0.16, 1, 0.3, 1);

/** Komt van onder in beeld, vanaf frame `van`. */
function useIn(van: number, duur = 18) {
  const f = useCurrentFrame();
  const p = interpolate(f, [van, van + duur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: uit });
  return { opacity: p, transform: `translateY(${(1 - p) * 40}px)` } satisfies CSSProperties;
}

/** Scène die in- en uitvaagt. */
const Scene = ({ duur, children }: { duur: number; children: ReactNode }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 10, duur - 10, duur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

/** De hartslaglijn van de site, met een lichtpuls die voortdurend meeloopt. */
const Hartslag = ({ y = 930, snel = false }: { y?: number; snel?: boolean }) => {
  const f = useCurrentFrame();
  const d = 'M0 70 H810 l22 -10 l20 10 h34 l18 -62 l24 104 l20 -72 l14 30 h50 H1920';
  const lengte = 2400;
  const teken = interpolate(f, [0, 40], [lengte, 0], { extrapolateRight: 'clamp', easing: uit });
  const periode = snel ? SLAG : 66;
  const puls = lengte + 200 - ((f % periode) / periode) * (lengte + 200);
  return (
    <svg width={1920} height={140} viewBox="0 0 1920 140" style={{ position: 'absolute', left: 0, top: y }}>
      <path d={d} fill="none" stroke={WIT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={lengte} strokeDashoffset={teken} />
      <path d={d} fill="none" stroke={WIT} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={0.5} strokeDasharray={`200 ${lengte}`} strokeDashoffset={puls} />
    </svg>
  );
};

const lijn = { fill: 'none', stroke: WIT, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const Icoon = ({ children }: { children: ReactNode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 14, mass: 0.8 } });
  return (
    <svg viewBox="0 0 200 200" width={460} height={460} style={{ transform: `scale(${0.6 + 0.4 * s})`, opacity: s }}>
      {children}
    </svg>
  );
};

/** Iemand aanspreken: hoofd en schouders met geluidsgolven die uitdijen. */
const Herken = () => {
  const f = useCurrentFrame();
  const golf = (fase: number) => 0.25 + 0.75 * ((Math.sin((f / 30) * Math.PI * 2 + fase) + 1) / 2);
  const schud = Math.sin(f / 5) * interpolate(f, [70, 82, 120, 132], [0, 2.5, 2.5, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Icoon>
      <g {...lijn} transform={`translate(${schud} 0)`}>
        <circle cx="100" cy="78" r="30" />
        <path d="M44 172c6-38 28-58 56-58s50 20 56 58" />
      </g>
      <g {...lijn}>
        <path d="M150 52c8 8 12 18 12 28" opacity={golf(0)} />
        <path d="M162 36c12 12 18 28 18 44" opacity={golf(-1.2)} />
        <path d="M50 52c-8 8-12 18-12 28" opacity={golf(0)} />
        <path d="M38 36c-12 12-18 28-18 44" opacity={golf(-1.2)} />
      </g>
    </Icoon>
  );
};

/** Gsm op luidspreker. */
const Bel = () => {
  const f = useCurrentFrame();
  const golf = (fase: number) => 0.2 + 0.8 * ((Math.sin((f / 20) * Math.PI * 2 + fase) + 1) / 2);
  return (
    <Icoon>
      <rect x="58" y="22" width="84" height="156" rx="18" {...lijn} />
      <path d="M88 160h24" {...lijn} />
      <text x="100" y="108" textAnchor="middle" fill={WIT} fontSize="40" fontWeight={900} fontFamily={FONT}>112</text>
      <path d="M156 70c8 8 12 18 12 30s-4 22-12 30" {...lijn} opacity={golf(0)} />
      <path d="M170 56c12 12 18 28 18 44s-6 32-18 44" {...lijn} opacity={golf(-1.2)} />
    </Icoon>
  );
};

/** Diepte van één duw: 0 boven, 1 onderaan (5 tot 6 cm). */
function duwDiepte(f: number) {
  if (f < DUW_START || f >= DUW_EIND) return 0;
  const p = ((f - DUW_START) % SLAG) / SLAG;
  return Math.sin(Math.PI * p);
}

const Druk = () => {
  const f = useCurrentFrame();
  const d = duwDiepte(f);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
      {/* Zijaanzicht: iemand op de grond, gestrekte armen duwen midden op de borst. */}
      <svg viewBox="0 -70 300 290" width={420} height={406}>
        <g {...lijn}>
          <path d="M10 196H290" />
          <circle cx="44" cy="160" r="20" />
          <path d={`M70 146 Q110 140 130 ${144 + d * 14} H170 Q220 140 262 150 L272 178 H70 Z`} />
          <g transform={`translate(0 ${d * 14})`}>
            <circle cx="150" cy="-42" r="20" />
            <path d="M120 8 Q150 -10 180 8" />
            <path d="M138 0V124M162 0V124" />
            <rect x="126" y="124" width="48" height="16" rx="8" />
          </g>
        </g>
      </svg>
      {/* Dieptemeter: de zone van 5 tot 6 cm. */}
      <svg width={150} height={420} viewBox="0 0 150 420" style={{ overflow: "visible" }}>
        <rect x="20" y="10" width="30" height="400" rx="15" fill="none" stroke={WIT} strokeWidth={5} />
        <rect x="20" y={10 + 400 * (5 / 7)} width="30" height={400 * (1 / 7)} fill={WIT} opacity={0.35} />
        <circle cx="35" cy={10 + 15 + d * 400 * (5.5 / 7)} r="18" fill={WIT} />
        <text x="60" y={10 + 400 * (5.5 / 7) + 11} fill={WIT} fontFamily={FONT} fontWeight={900} fontSize={26}>5–6 cm</text>
      </svg>
    </div>
  );
};

/** Zijaanzicht: helper met het oor boven de mond, blik naar de borstkas. */
const Adem = () => {
  const f = useCurrentFrame();
  const bezig = f >= ADEM_START && f < ADEM_EIND;
  const blik = bezig ? 0.45 + 0.55 * ((Math.sin(f / 8) + 1) / 2) : 0.25;
  return (
    <Icoon>
      <g {...lijn}>
        <path d="M14 176H186" />
        <circle cx="46" cy="150" r="20" />
        <path d="M68 140c20-12 70-14 104 0v24H68z" />
        {/* Hoofd van de helper, oor net boven de mond. */}
        <circle cx="52" cy="98" r="22" />
        <path d="M74 106l66 26" strokeDasharray="4 12" opacity={blik} />
      </g>
    </Icoon>
  );
};

const AdemKlok = () => {
  const f = useCurrentFrame();
  const na = useIn(ADEM_EIND + 4);
  const rij = [useIn(ADEM_START - 20), useIn(ADEM_START - 10), useIn(ADEM_START)];
  const sec = Math.min(10, Math.max(0, Math.floor((f - ADEM_START) / 30) + 1));
  const klaar = f >= ADEM_EIND;
  const items = [
    ['Kijk', 'beweegt de borstkas?'],
    ['Luister', 'hoor je ademhaling?'],
    ['Voel', 'lucht tegen je oor?'],
  ];
  return (
    <div style={{ marginTop: 36 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map(([w, v], i) => (
            <div key={w} style={{ ...rij[i], fontSize: 38, lineHeight: 1.15, whiteSpace: 'nowrap' }}>
              <span style={{ fontWeight: 900, textTransform: 'uppercase' }}>{w}</span> <span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
        {f >= ADEM_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', opacity: klaar ? 0.6 : 1 }}>
            <span style={{ fontSize: 150, fontWeight: 900, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{sec}</span>
            <span style={{ fontSize: 32, fontWeight: 900, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>max. 10 seconden</span>
          </div>
        )}
      </div>
      {klaar && (
        <div style={{ ...na, fontSize: 44, fontWeight: 900, marginTop: 24, lineHeight: 1.2 }}>
          Niet normaal of twijfel? Begin te duwen.
        </div>
      )}
    </div>
  );
};

/** Zijaanzicht: helper beademt, de borstkas komt omhoog en zakt weer. */
function borstOp(f: number) {
  return Math.max(...BLAAS.map((b) => interpolate(f, [b, b + 30, b + 34, b + 54], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
}

const Beadem = () => {
  const f = useCurrentFrame();
  const r = borstOp(f) * 12;
  const blaast = BLAAS.some((b) => f >= b && f < b + 30);
  const onder = useIn(60);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Icoon>
        <g {...lijn}>
          <path d="M14 176H186" />
          <circle cx="46" cy="150" r="20" />
          <path d={`M68 140c20-${12 + r} 70-${14 + r} 104 0v24H68z`} />
          {/* Hoofd van de helper, mond op de mond. */}
          <circle cx="70" cy="106" r="20" />
          <path d="M58 124l-6 8" strokeDasharray="3 6" opacity={blaast ? 1 : 0} />
          <path d={`M124 ${112 - r}v-22m-9 9l9-9l9 9`} opacity={r / 12} />
        </g>
      </Icoon>
      <div style={{ ...onder, fontSize: 30, fontWeight: 700, marginTop: 8, textAlign: 'center' }}>Met een pocketmasker hoeft<br />de neus niet dicht.</div>
    </div>
  );
};

const Aed = () => {
  const f = useCurrentFrame();
  const flits = f > 200 && f < 230 ? interpolate(f, [200, 206, 230], [0, 1, 0]) : 0;
  return (
    <Icoon>
      <g {...lijn}>
        <rect x="34" y="44" width="132" height="116" rx="22" />
        <path d="M78 44V30h44v14" />
      </g>
      <path d="M104 70l-22 36h22l-6 32 26-42h-22l8-26z" {...lijn} fill={flits > 0 ? WIT : 'none'} fillOpacity={flits} />
    </Icoon>
  );
};

/** Opbouw van een stap: icoon links, tekst rechts. */
const Stap = ({ nr, label: tekstLabel, titel, icoon, regels, extra }: { nr: number; label?: string; titel: string; icoon: ReactNode; regels: { tekst: string; van: number; nadruk?: boolean }[]; extra?: ReactNode }) => {
  const label = useIn(6);
  const kop = useIn(12, 22);
  return (
    <AbsoluteFill style={{ backgroundColor: ROOD, color: WIT, fontFamily: FONT }}>
      <div style={{ position: 'absolute', left: 80, top: 150, width: 660, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icoon}
      </div>
      <div style={{ position: 'absolute', left: 780, top: 140, width: 1020 }}>
        <div style={{ ...label, fontSize: 34, fontWeight: 900, letterSpacing: 2, textTransform: 'uppercase' }}>{tekstLabel ?? `Stap ${nr} van 5`}</div>
        <div style={{ ...kop, fontSize: 132, fontWeight: 900, lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16 }}>{titel}</div>
        <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {regels.map((r) => <Regel key={r.tekst} {...r} />)}
        </div>
        {extra}
      </div>
      <Hartslag snel={nr === 4} />
    </AbsoluteFill>
  );
};

const Regel = ({ tekst, van, nadruk }: { tekst: string; van: number; nadruk?: boolean }) => {
  const stijl = useIn(van);
  return (
    <div style={{ ...stijl, fontSize: nadruk ? 50 : 44, fontWeight: nadruk ? 900 : 600, lineHeight: 1.2, borderLeft: `8px solid ${WIT}`, paddingLeft: 28 }}>
      {tekst}
    </div>
  );
};

const Teller = () => {
  const f = useCurrentFrame();
  const na = useIn(Math.ceil(DUW_EIND) + 4);
  if (f < DUW_START) return null;
  const tel = Math.min(30, Math.floor((f - DUW_START) / SLAG) + 1);
  const klaar = f >= DUW_EIND;
  return (
    <div style={{ marginTop: 40 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, opacity: klaar ? 0.6 : 1 }}>
        <span style={{ fontSize: 150, fontWeight: 900, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{tel}</span>
        <span style={{ fontSize: 44, fontWeight: 900, textTransform: 'uppercase' }}>/ 30</span>
      </div>
      {klaar && (
        <div style={{ ...na, fontSize: 44, fontWeight: 700, marginTop: 16, lineHeight: 1.25 }}>
          Beademen geleerd? Geef 2 beademingen.
          <br />
          Zo niet: blijf gewoon duwen.
        </div>
      )}
    </div>
  );
};

const Intro = () => {
  const a = useIn(8, 22);
  const b = useIn(40, 22);
  return (
    <AbsoluteFill style={{ backgroundColor: ROOD, color: WIT, fontFamily: FONT, justifyContent: 'center', paddingLeft: 160 }}>
      <div style={{ ...a, fontSize: 170, fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92 }}>Iemand valt neer.</div>
      <div style={{ ...b, fontSize: 90, fontWeight: 900, textTransform: 'uppercase', marginTop: 30 }}>Wat doe je?</div>
      <Hartslag />
    </AbsoluteFill>
  );
};

const Outro = () => {
  const a = useIn(6, 22);
  const b = useIn(36);
  const c = useIn(60);
  return (
    <AbsoluteFill style={{ backgroundColor: NACHT, color: WIT, fontFamily: FONT, justifyContent: 'center', paddingLeft: 160 }}>
      <div style={{ ...a, fontSize: 190, fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9 }}>Durf te<br />duwen.</div>
      <div style={{ ...b, fontSize: 46, fontWeight: 600, marginTop: 40, maxWidth: 1100 }}>Stop pas als de hulpdiensten het overnemen of de persoon weer normaal ademt.</div>
      <Img src={staticFile('logo-wit.png')} style={{ ...c, position: 'absolute', right: 160, bottom: 140, width: 360 }} />
    </AbsoluteFill>
  );
};

export const Reanimatie = () => (
  <AbsoluteFill style={{ backgroundColor: ROOD }}>
    <Series>
      <Series.Sequence durationInFrames={DUUR.intro}>
        <Scene duur={DUUR.intro}><Intro /></Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s1}>
        <Scene duur={DUUR.s1}>
          <Stap nr={1} titel="Reageert hij?" icoon={<Herken />} regels={[
            { tekst: 'Is het veilig? Kijk eerst rond.', van: 30 },
            { tekst: 'Spreek luid aan en schud zacht aan de schouders.', van: 70 },
            { tekst: 'Geen reactie? Bel meteen 112.', van: 140, nadruk: true },
          ]} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s2}>
        <Scene duur={DUUR.s2}>
          <Stap nr={2} titel="Bel 112" icoon={<Bel />} regels={[
            { tekst: 'Zet je gsm op luidspreker naast je.', van: 30 },
            { tekst: 'De centralist begeleidt je verder.', van: 90 },
            { tekst: 'Stuur iemand om een AED.', van: 160, nadruk: true },
          ]} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s3}>
        <Scene duur={DUUR.s3}>
          <Stap nr={3} titel="Ademt hij?" icoon={<Adem />} regels={[
            { tekst: 'Kantel het hoofd achterover, til de kin op.', van: 24 },
            { tekst: 'Oor boven de mond, ogen op de borstkas.', van: 60 },
          ]} extra={<AdemKlok />} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s4}>
        <Scene duur={DUUR.s4}>
          <Stap nr={4} titel="Duw" icoon={<Druk />} regels={[
            { tekst: 'Midden op de borst, armen gestrekt.', van: 24 },
            { tekst: '5 tot 6 cm diep, 100 tot 120 per minuut.', van: 54 },
          ]} extra={<Teller />} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s4b}>
        <Scene duur={DUUR.s4b}>
          <Stap nr={0} label="Optioneel · niemand is verplicht" titel="Beademen?" icoon={<Beadem />} regels={[
            { tekst: 'Kantel het hoofd, til de kin op.', van: 24 },
            { tekst: 'Knijp de neus dicht, sluit je mond goed af.', van: 70 },
            { tekst: 'Blaas 1 seconde, tot de borst omhoogkomt.', van: 140 },
            { tekst: '2 keer, samen max. 10 seconden. Dan weer 30 keer duwen.', van: 210 },
            { tekst: 'Liever niet? Blijf gewoon duwen.', van: 270, nadruk: true },
          ]} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.s5}>
        <Scene duur={DUUR.s5}>
          <Stap nr={5} titel="AED" icoon={<Aed />} regels={[
            { tekst: 'Zet hem aan en doe wat hij zegt.', van: 30 },
            { tekst: 'Kleef de elektroden op de blote borst.', van: 90 },
            { tekst: 'Raak de persoon niet aan tijdens analyse en schok.', van: 160, nadruk: true },
            { tekst: 'Daarna meteen weer duwen.', van: 240 },
          ]} />
        </Scene>
      </Series.Sequence>
      <Series.Sequence durationInFrames={DUUR.outro}>
        <Scene duur={DUUR.outro}><Outro /></Scene>
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);
