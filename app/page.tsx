import Image from 'next/image'
import dynamic from 'next/dynamic'

// Chart must be client-only (no SSR) because it uses canvas + window
const LaunchChart = dynamic(() => import('../components/LaunchChart'), { ssr: false })

const metrics = [
  { label: 'Mercado USA (2025)',     value: '$181M',  sub: '+8% CAGR hasta 2030' },
  { label: 'Mercado USA (2030 est.)',value: '$287M',  sub: 'solo USA' },
  { label: 'Mercado Global (2025)',  value: '$270M',  sub: '→ $492M en 2033' },
  { label: 'Overlanders activos USA',value: '12M+',   sub: '+50% desde 2024' },
]

const competitors = [
  {
    name: 'iKamper Skycamp',
    url: 'https://ikamper.com/',
    sub: 'Kickstarter 2017, $2.3M recaudados',
    badge: 'badge-hard', badgeText: 'Hard shell',
    launch: '2017', weight: '74 kg / 163 lb',
    price: '$3,699–$4,499', setup: '~1 min', people: '3–4', origin: 'Corea del Sur',
    highlight: false,
  },
  {
    name: 'GentleTent GT Roof',
    url: 'https://gentletentnorthamerica.com/products/gt-roof',
    sub: '1er inflable del mundo, Outdoor Award 2018',
    badge: 'badge-air', badgeText: 'Inflable',
    launch: '2018', weight: '31 kg / 68 lb',
    price: '$3,281', setup: '10–15 min', people: '2–3', origin: 'Austria',
    highlight: false,
  },
  {
    name: 'Nesty (Reform Life)',
    url: '',
    sub: 'Kickstarter Abr 2018, $30k recaudados',
    badge: 'badge-soft', badgeText: 'Soft shell',
    launch: '2018', weight: '50 kg / 110 lb',
    price: '$2,250', setup: '~5 min', people: '3', origin: 'California, USA',
    highlight: false,
  },
  {
    name: 'Air Cruiser (Wild Land/Cinch)',
    url: 'https://air-cruiser.cinchpopuptents.com/',
    sub: 'Kickstarter Jun 2023, R&D 4 años',
    badge: 'badge-air', badgeText: 'Inflable',
    launch: '2023', weight: '36 kg / 80 lb',
    price: '$2,999 retail / $2,199 KS', setup: '<3 min', people: '2–3', origin: 'UK + China',
    highlight: false,
  },
  {
    name: 'Dometic TRT 140 AIR',
    url: 'https://www.dometic.com/en-us/outdoor/car-camping/rooftop-tents/dometic-trt-140-air-337748',
    sub: 'AIR Frame tech lanzada 2023; Amazon/Walmart',
    badge: 'badge-air', badgeText: 'Inflable',
    launch: '2023', weight: '47.9 kg / 106 lb',
    price: '$2,500 (sale: $1,299)', setup: '~2 min inflado', people: '2', origin: 'Suecia (global)',
    highlight: false,
  },
  {
    name: 'WEEKEND (Groenberg)',
    url: 'https://groenberg.com/',
    sub: 'Kickstarter Nov 2025, ya financiado',
    badge: 'badge-ultra', badgeText: 'Ultra-light',
    launch: '2025–2026', weight: '12–14 kg / 27–30 lb',
    price: '$575–$691 KS / $1,150–$1,381 retail', setup: '~10 min', people: '2', origin: 'Dinamarca/Alemania',
    highlight: false,
  },
  {
    name: 'TU PRODUCTO (inflable RTT)',
    url: '',
    sub: 'Oportunidad: ligereza + precio mid-range',
    badge: 'badge-air', badgeText: 'Inflable',
    launch: '2026–2027', weight: 'Objetivo: <40 kg',
    price: 'Target: $1,500–$2,200', setup: 'Target: <5 min', people: '2–3', origin: '—',
    highlight: true,
  },
]

const gapWarnings = [
  { type: 'warn', text: <><strong>47%</strong> de compradores ven los RTTs como muy caros</> },
  { type: 'warn', text: <><strong>29%</strong> de vehículos no aguantan +75 kg en el techo</> },
  { type: 'warn', text: <><strong>22%</strong> demoran la compra por instalación compleja</> },
  { type: 'ok',   text: <>Inflables: menos de <strong>5 modelos</strong> consolidados en USA</> },
  { type: 'ok',   text: <><strong>45%</strong> prefieren diseños quick-deploy</> },
  { type: 'ok',   text: <>Segmento EV-compatible creciendo <strong>31%</strong></> },
]

const timeline = [
  { dot: 'tl-dot-orange', year: '2017 — iKamper',     text: 'Kickstarter ($2.3M). Video viral de setup de 1 min. Red Dot Award. Fabricado en Corea, diferenciador de calidad.' },
  { dot: 'tl-dot-teal',   year: '2018 — GentleTent',  text: 'Outdoor Industry Award en Friedrichshafen. PR en revistas outdoor. Posicionado como innovación técnica. Precio premium.' },
  { dot: 'tl-dot-amber',  year: '2018 — Nesty',        text: 'Kickstarter + story personal del fundador. Blog "van life". Community-driven. Precio accesible $1,450 KS.' },
  { dot: 'tl-dot-orange', year: '2023 — Air Cruiser',  text: 'Kickstarter Jun 2023. GearJunkie, New Atlas, DesignBoom. Destaque: self-inflating en 3 min. 4 años de R&D como selling point.' },
  { dot: 'tl-dot-amber',  year: '2023 — Dometic TRT',  text: 'Lanzado en Amazon + Walmart. Marca ya conocida (RV/boat). Fácil distribución. Precio agresivo en sales ($1,299).' },
  { dot: 'tl-dot-green',  year: '2025 — Groenberg',    text: 'Kickstarter Nov 2025. Claim: "mundo más liviano". GearJunkie coverage. Precio disruptivo ($575 KS). Targeting EV owners.' },
]

export default function Home() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="logo-wrap">
          <Image
            src="/logo.png"
            alt="Cmax Air"
            width={72}
            height={72}
            style={{ objectFit: 'contain', mixBlendMode: 'multiply', filter: 'drop-shadow(0 2px 6px rgba(255,87,34,.18))' }}
            priority
          />
          <span className="logo-name">Cmax Air</span>
        </div>
        <h1>
          Dashboard Comparativo del Mercado{' '}
          <span className="hl">RTT (Rooftop Tents)</span> en USA
        </h1>
        <p>
          Análisis de <span className="hl">6 competidores clave</span> — inflables, mercado y estrategias de lanzamiento
        </p>
      </header>

      <main className="wrap">

        {/* MÉTRICAS */}
        <div className="metric-grid">
          {metrics.map((m) => (
            <div key={m.label} className="mcard">
              <div className="mlabel">{m.label}</div>
              <div className="mvalue">{m.value}</div>
              <div className="msub">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* TABLA COMPARATIVA */}
        <div className="card">
          <div className="stitle">Comparativa detallada de competidores</div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Marca / Producto</th>
                  <th>Tipo</th>
                  <th>Lanzamiento</th>
                  <th>Peso</th>
                  <th>Precio retail</th>
                  <th>Setup</th>
                  <th>Personas</th>
                  <th>Origen</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr key={c.name} className={c.highlight ? 'highlight-row' : ''}>
                    <td>
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                          <strong>{c.name}</strong>
                        </a>
                      ) : (
                        <strong>{c.name}</strong>
                      )}
                      {c.highlight && <span className="tag-you">tú</span>}
                      <br />
                      <span style={{ fontSize: 11, color: c.highlight ? '#0F6E56' : '#6b7280' }}>
                        {c.sub}
                      </span>
                    </td>
                    <td><span className={`badge ${c.badge}`}>{c.badgeText}</span></td>
                    <td>{c.launch}</td>
                    <td>{c.weight}</td>
                    <td>{c.price}</td>
                    <td>{c.setup}</td>
                    <td>{c.people}</td>
                    <td>{c.origin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 8, textAlign: 'right' }}>
            ← deslizá para ver toda la tabla
          </p>
        </div>

        {/* DOS COLUMNAS */}
        <div className="two-col">
          <div className="card" style={{ marginBottom: 0 }}>
            <div className="stitle">Revenue estimado iKamper USA</div>
            <div className="rev-num">$3.8M</div>
            <div className="rev-sub">Fuente: LeadIQ / ZoomInfo. Revenue global est.: ~$9.7M</div>
            <div className="rev-body">
              iKamper recaudó $2.3M en Kickstarter 2017 (récord mundial en tents). Hoy tiene 115k
              seguidores en Instagram, ganó Red Dot Award 2018. Acaba de lanzar Skycamp 4.0 en
              abril 2026 + collab con Rivian.
            </div>
          </div>
          <div className="card" style={{ marginBottom: 0 }}>
            <div className="stitle">El gap de mercado a atacar</div>
            {gapWarnings.map((g, i) => (
              <div key={i} className={`gap-item ${g.type === 'warn' ? 'gap-warn' : 'gap-ok'}`}>
                {g.text}
              </div>
            ))}
          </div>
        </div>

        {/* TIMELINE */}
        <div className="card">
          <div className="stitle">Timeline: cómo se lanzaron los grandes</div>
          <div className="tl-grid">
            {timeline.map((t) => (
              <div key={t.year} className="tl-item">
                <div className={`tl-dot ${t.dot}`} />
                <div>
                  <div className="tl-year">{t.year}</div>
                  <div className="tl-text">{t.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GRÁFICO */}
        <div className="card">
          <div className="stitle">Calendario recomendado de lanzamiento — USA 2026/2027</div>
          <LaunchChart />
          <div className="legend">
            {[
              { color: '#4DB8C4', label: 'Pre-launch / brand building' },
              { color: '#FF5722', label: 'Kickstarter / crowdfunding' },
              { color: '#FF845C', label: 'Campaña activa / eventos' },
              { color: '#2A9BA6', label: 'Ventas / retail push' },
            ].map((l) => (
              <span key={l.label} className="legend-item">
                <span className="legend-dot" style={{ background: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="footer">
          <div className="footer-inner">
            <Image
              src="/logo.png"
              alt="Cmax Air Logo"
              width={52}
              height={52}
              className="footer-logo"
              style={{ objectFit: 'contain', mixBlendMode: 'multiply' }}
            />
            <div className="footer-text">
              <p>Análisis preparado para</p>
              <strong>Cmax Air</strong>
            </div>
          </div>
        </div>

      </main>
    </>
  )
}
