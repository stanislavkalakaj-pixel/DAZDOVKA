import { useState, useMemo } from "react";
import { Printer, RotateCcw, Check } from "lucide-react";

const LOGO_SRC =
  "data:image/png;base64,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";

const C = {
  green: "#09403F",
  blue: "#003FB0",
  lightBlue: "#0AB3F6",
  lime: "#C7D424",
  black: "#000000",
  white: "#FFFFFF",
};

const NADRZE = [
  { cislo: "214310410", nazov: "AQUAstay nádrž 10.000 L", cena: 2790 },
  { cislo: "214310510", nazov: "AQUAstay nádrž 12.000 L", cena: 2990 },
  { cislo: "S066", nazov: "NÁDRŽ 4300 L", cena: 1390 },
  { cislo: "S067", nazov: "NÁDRŽ 6000 L", cena: 1690 },
  { cislo: "S068", nazov: "NÁDRŽ 9500 L", cena: 2990 },
  { cislo: "1061614", nazov: "DAZDOVA NADRZ FLAT 3000 L", cena: 990 },
  { cislo: "1061613", nazov: "DAZDOVA NADRZ FLAT 5000 L", cena: 1390 },
];

const BALIKY_TEMPLATE = [
  {
    id: "dom_premium",
    nazov: "DOM PREMIUM",
    badge: null,
    polozky: [
      { cislo: "503150210", nazov: "AQUAPROOF BASIC", mnozstvo: 1, jedn: "ks", cena: 2033 },
      { cislo: "278101400", nazov: "AQUAWAY VSAK", mnozstvo: 3, jedn: "ks", cena: 250 },
      { cislo: "EKO-003", nazov: "DROP FILTER", mnozstvo: 1, jedn: "ks", cena: 69 },
      { cislo: "", nazov: "PITNÁ VODA HADICA", mnozstvo: 10, jedn: "m", cena: 1 },
      { cislo: "1002130064", nazov: "spätná klapka 1″", mnozstvo: 1, jedn: "ks", cena: 12 },
      { cislo: "1002130904", nazov: "sací kôš 1″", mnozstvo: 1, jedn: "ks", cena: 13 },
      { cislo: "IVAFB933PR", nazov: "Samočistiaci filter IVAR.SFGAR", mnozstvo: 1, jedn: "ks", cena: 199 },
    ],
  },
  {
    id: "zahrada_comfort",
    nazov: "ZÁHRADA COMFORT",
    badge: "BESTSELLER",
    polozky: [
      { cislo: "S001", nazov: "Záhradný komplet DAB SADY", mnozstvo: 1, jedn: "ks", cena: 590 },
      { cislo: "278101400", nazov: "AQUAWAY VSAK", mnozstvo: 3, jedn: "ks", cena: 250 },
      { cislo: "EKO-003", nazov: "DROP FILTER", mnozstvo: 1, jedn: "ks", cena: 69 },
    ],
  },
  {
    id: "zahrada_start",
    nazov: "ZÁHRADA START",
    badge: null,
    polozky: [
      { cislo: "S001", nazov: "Záhradný komplet DAB SADY", mnozstvo: 1, jedn: "ks", cena: 590 },
      { cislo: "278101400", nazov: "AQUAWAY SINGLE VSAK", mnozstvo: 1, jedn: "ks", cena: 250 },
      { cislo: "EKO-003", nazov: "DROP FILTER", mnozstvo: 1, jedn: "ks", cena: 69 },
    ],
  },
];

const DOPLNKY = [
  { cislo: "S059", nazov: "HLADINOMER DAZDOVEJ VODY", cena: 122, poznamka: null },
  { cislo: "IVAFB933PR", nazov: "SAMOČISTIACI FILTER AUTOMATICKÝ IVAR.SFGPR", cena: 227, poznamka: "IBA PREMIUM" },
  { cislo: "101.097.20", nazov: "BEZPECNOSTNY FILTER (GEL WATER SENTINEL)", cena: 299, poznamka: "IBA PREMIUM" },
  { cislo: "S062", nazov: "POJAZD 12,5 T", cena: 259, poznamka: null },
  { cislo: "S063", nazov: "POJAZD 40 T", cena: 359, poznamka: null },
  { cislo: "SERV005", nazov: "PREDĹŽENIE ZÁRUKY NÁDRŽE NA 5 ROKOV", cena: 243.09, poznamka: null },
  { cislo: "SERV006", nazov: "PREDĹŽENIE ZÁRUKY NÁDRŽE NA 5 ROKOV DO 30 DNÍ", cena: 161.79, poznamka: null },
];

const DPH = 0.23;
const cenaBalika = (b) => b.polozky.reduce((s, p) => s + (p.mnozstvo || 0) * p.cena, 0);
const fmt = (n) => new Intl.NumberFormat("sk-SK", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(n);

export default function PonukaApp() {
  const initNadrze = Object.fromEntries(NADRZE.map((n) => [n.cislo, 0]));
  const initBaliky = Object.fromEntries(BALIKY_TEMPLATE.map((b) => [b.id, 0]));
  const initDoplnky = Object.fromEntries(DOPLNKY.map((d) => [d.cislo, 0]));

  const [qtyNadrze, setQtyNadrze] = useState(initNadrze);
  const [qtyBaliky, setQtyBaliky] = useState(initBaliky);
  const [qtyDoplnky, setQtyDoplnky] = useState(initDoplnky);
  const [baliky, setBaliky] = useState(() => BALIKY_TEMPLATE.map((b) => ({ ...b, polozky: b.polozky.map((p) => ({ ...p })) })));
  const [zakaznik, setZakaznik] = useState({ meno: "", adresa: "", datum: new Date().toISOString().slice(0, 10) });

  const setQ = (setter) => (key, val) => {
    const num = Math.max(0, Number(val) || 0);
    setter((s) => ({ ...s, [key]: num }));
  };

  const setPolozkaMnozstvo = (balikId, polozkaIndex, val) => {
    const num = Math.max(0, Number(val) || 0);
    setBaliky((prev) =>
      prev.map((b) =>
        b.id !== balikId ? b : { ...b, polozky: b.polozky.map((p, i) => (i === polozkaIndex ? { ...p, mnozstvo: num } : p)) }
      )
    );
  };

  const resetBalik = (balikId) => {
    setBaliky((prev) =>
      prev.map((b) => {
        if (b.id !== balikId) return b;
        const template = BALIKY_TEMPLATE.find((t) => t.id === balikId);
        return { ...b, polozky: template.polozky.map((p) => ({ ...p })) };
      })
    );
  };

  const sumarNadrze = useMemo(() => NADRZE.reduce((s, n) => s + (qtyNadrze[n.cislo] || 0) * n.cena, 0), [qtyNadrze]);
  const sumarBaliky = useMemo(() => baliky.reduce((s, b) => s + (qtyBaliky[b.id] || 0) * cenaBalika(b), 0), [qtyBaliky, baliky]);
  const sumarDoplnky = useMemo(() => DOPLNKY.reduce((s, d) => s + (qtyDoplnky[d.cislo] || 0) * d.cena, 0), [qtyDoplnky]);
  const spoluBezDPH = sumarNadrze + sumarBaliky + sumarDoplnky;
  const dphSuma = spoluBezDPH * DPH;
  const spoluSDPH = spoluBezDPH + dphSuma;
  const celkovyPocet =
    Object.values(qtyNadrze).reduce((a, b) => a + b, 0) +
    Object.values(qtyBaliky).reduce((a, b) => a + b, 0) +
    Object.values(qtyDoplnky).reduce((a, b) => a + b, 0);

  const reset = () => {
    setQtyNadrze(initNadrze);
    setQtyBaliky(initBaliky);
    setQtyDoplnky(initDoplnky);
    setBaliky(BALIKY_TEMPLATE.map((b) => ({ ...b, polozky: b.polozky.map((p) => ({ ...p })) })));
  };

  const vybraneNadrze = NADRZE.filter((n) => qtyNadrze[n.cislo] > 0);
  const vybraneBaliky = baliky.filter((b) => qtyBaliky[b.id] > 0);
  const vybraneDoplnky = DOPLNKY.filter((d) => qtyDoplnky[d.cislo] > 0);

  return (
    <div className="min-h-screen" style={{ background: "#f4f6f5", color: C.green, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white !important; }
        }
        .print-only { display: none; }
      `}</style>

      <header className="no-print" style={{ background: C.green, color: C.white }}>
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-5">
              <img src={LOGO_SRC} alt="SADY.eco" style={{ height: 64, width: "auto" }} />
              <div style={{ borderLeft: `2px solid ${C.lime}`, paddingLeft: 20 }}>
                <h1 className="text-xl font-bold tracking-tight">Kalkulátor ponuky</h1>
                <p className="text-sm mt-0.5" style={{ color: C.lime }}>Dažďová voda · vyplňte iba žlto-zelené polia</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={reset} className="flex items-center gap-2 px-4 py-2 rounded-lg transition text-sm"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: C.white }}>
                <RotateCcw className="w-4 h-4" /> Vynulovať
              </button>
              <button onClick={() => window.print()} disabled={celkovyPocet === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg transition text-sm font-semibold shadow-sm disabled:opacity-40"
                style={{ background: C.lime, color: C.green }}>
                <Printer className="w-4 h-4" /> Tlač / PDF ponuky
              </button>
            </div>
          </div>
        </div>
        <div style={{ height: 4, background: `linear-gradient(90deg, ${C.blue} 0%, ${C.lightBlue} 50%, ${C.lime} 100%)` }} />
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <section className="no-print bg-white rounded-2xl p-6 shadow-sm" style={{ border: "1px solid #e0e4e3" }}>
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.green }}>Údaje zákazníka</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FieldInput label="Meno / firma" value={zakaznik.meno} onChange={(v) => setZakaznik({ ...zakaznik, meno: v })} placeholder="Ján Novák" />
            <FieldInput label="Adresa" value={zakaznik.adresa} onChange={(v) => setZakaznik({ ...zakaznik, adresa: v })} placeholder="Hlavná 1, Bratislava" />
            <FieldInput label="Dátum" type="date" value={zakaznik.datum} onChange={(v) => setZakaznik({ ...zakaznik, datum: v })} />
          </div>
        </section>

        <Section cislo="01" nadpis="Nádrže" podnadpis="Vyberte jednu nádrž zadaním množstva do žltého poľa" sumar={sumarNadrze}>
          <ItemTable>
            <thead>
              <tr>
                <Th>Číslo</Th>
                <Th className="w-full">Názov</Th>
                <Th className="text-center">Množstvo</Th>
                <Th className="text-center">Jedn.</Th>
                <Th className="text-right">Cena / ks</Th>
                <Th className="text-right">Sumár</Th>
              </tr>
            </thead>
            <tbody>
              {NADRZE.map((n) => {
                const q = qtyNadrze[n.cislo] || 0;
                return (
                  <tr key={n.cislo} style={q > 0 ? { background: "rgba(199,212,36,0.12)" } : {}}>
                    <Td className="font-mono text-xs" style={{ color: "#6b7572" }}>{n.cislo}</Td>
                    <Td className="font-medium">{n.nazov}</Td>
                    <Td className="text-center"><QtyInput value={q} onChange={(v) => setQ(setQtyNadrze)(n.cislo, v)} /></Td>
                    <Td className="text-center" style={{ color: "#6b7572" }}>ks</Td>
                    <Td className="text-right tabular-nums">{fmt(n.cena)}</Td>
                    <Td className="text-right tabular-nums font-semibold">{q > 0 ? fmt(q * n.cena) : "—"}</Td>
                  </tr>
                );
              })}
            </tbody>
          </ItemTable>
        </Section>

        <Section cislo="02" nadpis="Balíky"
          podnadpis="Vyberte balík zadaním množstva. Množstvá jednotlivých položiek v balíku môžete upraviť — cena sa prepočíta automaticky."
          sumar={sumarBaliky}>
          <div className="space-y-4">
            {baliky.map((b) => {
              const q = qtyBaliky[b.id] || 0;
              const cena = cenaBalika(b);
              const isActive = q > 0;
              return (
                <div key={b.id} className="relative rounded-xl transition overflow-hidden"
                  style={{
                    border: isActive ? `2px solid ${C.green}` : "1px solid #e0e4e3",
                    background: isActive ? "rgba(199,212,36,0.06)" : C.white,
                    boxShadow: isActive ? "0 4px 12px rgba(9,64,63,0.08)" : "none",
                  }}>
                  <div className="flex items-center justify-between gap-4 flex-wrap p-4"
                    style={{ borderBottom: "1px solid #e0e4e3", background: isActive ? "rgba(9,64,63,0.03)" : "#fafbfa" }}>
                    <div className="flex items-center gap-3">
                      {isActive && (
                        <div style={{ background: C.green, color: C.white, borderRadius: "50%", padding: 4 }}>
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-base" style={{ color: C.green }}>{b.nazov}</h3>
                          {b.badge && (
                            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider rounded"
                              style={{ background: C.lime, color: C.green }}>{b.badge}</span>
                          )}
                        </div>
                        <p className="text-xs mt-0.5" style={{ color: "#6b7572" }}>{b.polozky.length} položiek · cena balíka {fmt(cena)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => resetBalik(b.id)} className="text-xs underline"
                        style={{ color: "#6b7572" }} title="Vrátiť položky do pôvodných množstiev">Obnoviť množstvá</button>
                      <div>
                        <label className="block text-[10px] mb-1 text-right font-semibold tracking-wider uppercase" style={{ color: C.green }}>Počet balíkov</label>
                        <QtyInput value={q} onChange={(v) => setQ(setQtyBaliky)(b.id, v)} />
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] tracking-wider uppercase" style={{ color: "#6b7572" }}>Spolu za balík</div>
                        <div className="text-xl font-bold tabular-nums" style={{ color: C.green }}>{q > 0 ? fmt(q * cena) : fmt(cena)}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <ItemTable>
                      <thead>
                        <tr>
                          <Th>Číslo</Th>
                          <Th className="w-full">Položka</Th>
                          <Th className="text-center">Množstvo</Th>
                          <Th className="text-center">Jedn.</Th>
                          <Th className="text-right">Cena / ks</Th>
                          <Th className="text-right">Spolu</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {b.polozky.map((p, i) => (
                          <tr key={i}>
                            <Td className="font-mono text-xs" style={{ color: "#6b7572" }}>{p.cislo || "—"}</Td>
                            <Td>{p.nazov}</Td>
                            <Td className="text-center"><QtyInput value={p.mnozstvo} onChange={(v) => setPolozkaMnozstvo(b.id, i, v)} small /></Td>
                            <Td className="text-center" style={{ color: "#6b7572" }}>{p.jedn}</Td>
                            <Td className="text-right tabular-nums">{fmt(p.cena)}</Td>
                            <Td className="text-right tabular-nums font-semibold">{fmt(p.mnozstvo * p.cena)}</Td>
                          </tr>
                        ))}
                      </tbody>
                    </ItemTable>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section cislo="03" nadpis="Doplnky" podnadpis="Voliteľné doplnkové položky k hlavnému riešeniu" sumar={sumarDoplnky}>
          <ItemTable>
            <thead>
              <tr>
                <Th>Číslo</Th>
                <Th className="w-full">Názov</Th>
                <Th className="text-center">Množstvo</Th>
                <Th className="text-right">Cena / ks</Th>
                <Th className="text-right">Sumár</Th>
              </tr>
            </thead>
            <tbody>
              {DOPLNKY.map((d) => {
                const q = qtyDoplnky[d.cislo] || 0;
                return (
                  <tr key={d.cislo} style={q > 0 ? { background: "rgba(199,212,36,0.12)" } : {}}>
                    <Td className="font-mono text-xs" style={{ color: "#6b7572" }}>{d.cislo}</Td>
                    <Td>
                      <div className="font-medium">{d.nazov}</div>
                      {d.poznamka && (
                        <span className="inline-block mt-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded"
                          style={{ background: C.lightBlue, color: C.white }}>{d.poznamka}</span>
                      )}
                    </Td>
                    <Td className="text-center"><QtyInput value={q} onChange={(v) => setQ(setQtyDoplnky)(d.cislo, v)} /></Td>
                    <Td className="text-right tabular-nums">{fmt(d.cena)}</Td>
                    <Td className="text-right tabular-nums font-semibold">{q > 0 ? fmt(q * d.cena) : "—"}</Td>
                  </tr>
                );
              })}
            </tbody>
          </ItemTable>
        </Section>

        <section className="rounded-2xl p-8 shadow-lg" style={{ background: C.green, color: C.white }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.lime }}>Celkový sumár</h2>
            <div style={{ height: 3, width: 60, background: C.lime }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3 text-sm">
              <Row label="Nádrž (bez DPH)" value={fmt(sumarNadrze)} />
              <Row label="Balíky (bez DPH)" value={fmt(sumarBaliky)} />
              <Row label="Doplnky (bez DPH)" value={fmt(sumarDoplnky)} />
              <div className="h-px my-2" style={{ background: "rgba(255,255,255,0.2)" }} />
              <Row label="Spolu bez DPH" value={fmt(spoluBezDPH)} bold />
              <Row label="DPH 23 %" value={fmt(dphSuma)} />
            </div>
            <div className="flex flex-col justify-center items-end rounded-xl p-6"
              style={{ background: "rgba(255,255,255,0.08)", border: `1px solid ${C.lime}` }}>
              <div className="text-xs tracking-widest uppercase mb-2" style={{ color: C.lime }}>Spolu s DPH</div>
              <div className="text-4xl md:text-5xl font-bold tabular-nums tracking-tight">{fmt(spoluSDPH)}</div>
              <div className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                {celkovyPocet === 0 ? "Zatiaľ nič nevybrané" : `${celkovyPocet} položiek vo výbere`}
              </div>
            </div>
          </div>
        </section>

        <div className="print-only">
          <PrintPonuka zakaznik={zakaznik} vybraneNadrze={vybraneNadrze} qtyNadrze={qtyNadrze}
            vybraneBaliky={vybraneBaliky} qtyBaliky={qtyBaliky} vybraneDoplnky={vybraneDoplnky} qtyDoplnky={qtyDoplnky}
            sumarNadrze={sumarNadrze} sumarBaliky={sumarBaliky} sumarDoplnky={sumarDoplnky}
            spoluBezDPH={spoluBezDPH} dphSuma={dphSuma} spoluSDPH={spoluSDPH} />
        </div>

        <footer className="no-print text-center text-xs py-6" style={{ color: "#6b7572" }}>
          SADY.eco · Ceny sú v EUR · DPH 23 %
        </footer>
      </main>
    </div>
  );
}

function Section({ cislo, nadpis, podnadpis, sumar, children }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e0e4e3" }}>
      <div className="flex items-center justify-between gap-4 p-6" style={{ borderBottom: "1px solid #e0e4e3" }}>
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg tabular-nums"
            style={{ background: C.green, color: C.lime }}>{cislo}</div>
          <div>
            <h2 className="text-lg font-bold" style={{ color: C.green }}>{nadpis}</h2>
            <p className="text-xs mt-0.5" style={{ color: "#6b7572" }}>{podnadpis}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] tracking-widest uppercase" style={{ color: "#6b7572" }}>Medzisúčet</div>
          <div className="text-xl font-bold tabular-nums" style={{ color: C.green }}>{fmt(sumar)}</div>
        </div>
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

function ItemTable({ children }) {
  return <div className="overflow-x-auto"><table className="w-full text-sm">{children}</table></div>;
}

function Th({ children, className = "" }) {
  return <th className={`px-3 py-2 text-left text-[10px] font-semibold tracking-wider uppercase ${className}`}
    style={{ color: "#6b7572", borderBottom: "1px solid #e0e4e3" }}>{children}</th>;
}

function Td({ children, className = "", style = {} }) {
  return <td className={`px-3 py-3 ${className}`} style={{ borderBottom: "1px solid #f0f2f1", ...style }}>{children}</td>;
}

function QtyInput({ value, onChange, small = false }) {
  return (
    <input type="number" min="0" value={value === 0 ? "" : value} onChange={(e) => onChange(e.target.value)} placeholder="0"
      className={`${small ? "w-16" : "w-20"} px-2 py-1.5 text-center rounded-md font-semibold tabular-nums transition focus:outline-none`}
      style={{ background: C.lime, border: `2px solid ${C.green}`, color: C.green }} />
  );
}

function FieldInput({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-xs mb-1" style={{ color: "#6b7572" }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg focus:outline-none"
        style={{ background: "rgba(199,212,36,0.15)", border: `2px solid ${C.lime}`, color: C.green }} />
    </div>
  );
}

function Row({ label, value, bold = false }) {
  return (
    <div className="flex justify-between items-baseline">
      <span style={{ color: bold ? C.white : "rgba(255,255,255,0.8)", fontWeight: bold ? 600 : 400 }}>{label}</span>
      <span className={`tabular-nums ${bold ? "font-bold text-lg" : ""}`} style={{ color: C.white }}>{value}</span>
    </div>
  );
}

function PrintPonuka({ zakaznik, vybraneNadrze, qtyNadrze, vybraneBaliky, qtyBaliky, vybraneDoplnky, qtyDoplnky, sumarNadrze, sumarBaliky, sumarDoplnky, spoluBezDPH, dphSuma, spoluSDPH }) {
  const PrintSection = ({ title, children }) => (
    <div style={{ marginTop: 18 }}>
      <div style={{ background: C.green, color: C.white, padding: "8px 12px", fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{title}</div>
      {children}
    </div>
  );
  const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: 11, marginTop: 4 };
  const thStyle = { borderBottom: `2px solid ${C.green}`, padding: "6px 8px", textAlign: "left", fontWeight: 600, background: "#f0f2f1", color: C.green };
  const tdStyle = { borderBottom: "1px solid #e0e4e3", padding: "6px 8px" };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", padding: 24, color: C.green }}>
      <div style={{ borderBottom: `4px solid ${C.lime}`, paddingBottom: 16, marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: C.green, margin: 0 }}>CENOVÁ PONUKA</h1>
          <p style={{ fontSize: 12, color: "#6b7572", marginTop: 4 }}>Dažďová voda</p>
        </div>
        <img src={LOGO_SRC} alt="SADY.eco" style={{ height: 48 }} />
      </div>
      <table style={{ width: "100%", fontSize: 11, marginBottom: 8 }}>
        <tbody>
          <tr>
            <td style={{ color: "#6b7572", padding: "2px 0", width: 100 }}>Zákazník:</td>
            <td style={{ fontWeight: 600 }}>{zakaznik.meno || "—"}</td>
            <td style={{ color: "#6b7572", padding: "2px 0", width: 80 }}>Dátum:</td>
            <td style={{ fontWeight: 600 }}>{zakaznik.datum}</td>
          </tr>
          <tr>
            <td style={{ color: "#6b7572", padding: "2px 0" }}>Adresa:</td>
            <td style={{ fontWeight: 600 }} colSpan={3}>{zakaznik.adresa || "—"}</td>
          </tr>
        </tbody>
      </table>

      {vybraneNadrze.length > 0 && (
        <PrintSection title="1. Vybraná nádrž">
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Číslo</th><th style={thStyle}>Názov</th>
                <th style={{ ...thStyle, textAlign: "center" }}>Mn.</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Cena/ks</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Spolu</th>
              </tr>
            </thead>
            <tbody>
              {vybraneNadrze.map((n) => (
                <tr key={n.cislo}>
                  <td style={{ ...tdStyle, fontFamily: "monospace", fontSize: 10 }}>{n.cislo}</td>
                  <td style={tdStyle}>{n.nazov}</td>
                  <td style={{ ...tdStyle, textAlign: "center" }}>{qtyNadrze[n.cislo]} ks</td>
                  <td style={{ ...tdStyle, textAlign: "right" }}>{fmt(n.cena)}</td>
                  <td style={{ ...tdStyle, textAlign: "right", fontWeight: 600 }}>{fmt(qtyNadrze[n.cislo] * n.cena)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={4} style={{ ...tdStyle, textAlign: "right", fontWeight: 700, background: "rgba(199,212,36,0.15)" }}>Medzisúčet</td>
                <td style={{ ...tdStyle, textAlign: "right", fontWeight: 700, background: "rgba(199,212,36,0.15)" }}>{fmt(sumarNadrze)}</td>
              </tr>
            </tbody>
          </table>
        </PrintSection>
      )}

      {vybraneBaliky.length > 0 && (
        <PrintSection title="2. Vybraný balík">
          {vybraneBaliky.map((b) => (
            <div key={b.id} style={{ marginBottom: 12 }}>
              <div style={{ background: "rgba(199,212,36,0.15)", padding: "6px 10px", fontSize: 11, fontWeight: 700, display: "flex", justifyContent: "space-between", color: C.green }}>
                <span>{b.nazov} × {qtyBaliky[b.id]}</span>
                <span>{fmt(qtyBaliky[b.id] * cenaBalika(b))}</span>
              </div>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Číslo</th><th style={thStyle}>Názov položky</th>
                    <th style={{ ...thStyle, textAlign: "center" }}>Mn.</th>
                    <th style={{ ...thStyle, textAlign: "center" }}>Jedn.</th>
                    <th style={{ ...thStyle, textAlign: "right" }}>Cena/ks</th>
                    <th style={{ ...thStyle, textAlign: "right" }}>Spolu</th>
                  </tr>
                </thead>
                <tbody>
                  {b.polozky.filter((p) => p.mnozstvo > 0).map((p, i) => (
                    <tr key={i}>
                      <td style={{ ...tdStyle, fontFamily: "monospace", fontSize: 10 }}>{p.cislo || "—"}</td>
                      <td style={tdStyle}>{p.nazov}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{p.mnozstvo}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{p.jedn}</td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>{fmt(p.cena)}</td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>{fmt(p.mnozstvo * p.cena)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <div style={{ background: "rgba(199,212,36,0.15)", padding: "6px 10px", fontSize: 11, fontWeight: 700, display: "flex", justifyContent: "space-between", borderTop: `2px solid ${C.green}`, color: C.green }}>
            <span>Medzisúčet – balíky</span><span>{fmt(sumarBaliky)}</span>
          </div>
        </PrintSection>
      )}

      {vybraneDoplnky.length > 0 && (
        <PrintSection title="3. Doplnkové položky">
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Číslo</th><th style={thStyle}>Názov</th>
                <th style={{ ...thStyle, textAlign: "center" }}>Mn.</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Cena/ks</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Spolu</th>
              </tr>
            </thead>
            <tbody>
              {vybraneDoplnky.map((d) => (
                <tr key={d.cislo}>
                  <td style={{ ...tdStyle, fontFamily: "monospace", fontSize: 10 }}>{d.cislo}</td>
                  <td style={tdStyle}>{d.nazov}</td>
                  <td style={{ ...tdStyle, textAlign: "center" }}>{qtyDoplnky[d.cislo]} ks</td>
                  <td style={{ ...tdStyle, textAlign: "right" }}>{fmt(d.cena)}</td>
                  <td style={{ ...tdStyle, textAlign: "right", fontWeight: 600 }}>{fmt(qtyDoplnky[d.cislo] * d.cena)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={4} style={{ ...tdStyle, textAlign: "right", fontWeight: 700, background: "rgba(199,212,36,0.15)" }}>Medzisúčet</td>
                <td style={{ ...tdStyle, textAlign: "right", fontWeight: 700, background: "rgba(199,212,36,0.15)" }}>{fmt(sumarDoplnky)}</td>
              </tr>
            </tbody>
          </table>
        </PrintSection>
      )}

      <div style={{ marginTop: 24, border: `2px solid ${C.green}`, padding: 16 }}>
        <table style={{ width: "100%", fontSize: 12 }}>
          <tbody>
            <tr><td style={{ padding: "4px 0", color: "#6b7572" }}>Nádrž (bez DPH)</td><td style={{ padding: "4px 0", textAlign: "right" }}>{fmt(sumarNadrze)}</td></tr>
            <tr><td style={{ padding: "4px 0", color: "#6b7572" }}>Balík (bez DPH)</td><td style={{ padding: "4px 0", textAlign: "right" }}>{fmt(sumarBaliky)}</td></tr>
            <tr><td style={{ padding: "4px 0", color: "#6b7572" }}>Doplnky (bez DPH)</td><td style={{ padding: "4px 0", textAlign: "right" }}>{fmt(sumarDoplnky)}</td></tr>
            <tr style={{ borderTop: "1px solid #cbd5e1" }}>
              <td style={{ padding: "6px 0", fontWeight: 600 }}>SPOLU BEZ DPH</td>
              <td style={{ padding: "6px 0", textAlign: "right", fontWeight: 600 }}>{fmt(spoluBezDPH)}</td>
            </tr>
            <tr><td style={{ padding: "4px 0", color: "#6b7572" }}>DPH 23 %</td><td style={{ padding: "4px 0", textAlign: "right" }}>{fmt(dphSuma)}</td></tr>
            <tr style={{ borderTop: `3px solid ${C.lime}` }}>
              <td style={{ padding: "10px 0", fontWeight: 800, fontSize: 16, color: C.green }}>SPOLU S DPH</td>
              <td style={{ padding: "10px 0", textAlign: "right", fontWeight: 800, fontSize: 18, color: C.green }}>{fmt(spoluSDPH)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 32, fontSize: 9, color: "#94a3b8", textAlign: "center" }}>
        SADY.eco · Ceny sú informatívne · Platnosť ponuky 30 dní
      </div>
    </div>
  );
}
