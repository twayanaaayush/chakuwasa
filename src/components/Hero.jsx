const nuts = [
  { id: 'ic-almond',   cls: 'accent', style: { top: '6%',  left: '30%', width: 34, height: 34, '--r': '-12deg', '--dur': '9s',    '--d': '0s'   } },
  { id: 'ic-cardamom', cls: 'soft',   style: { top: '2%',  left: '50%', width: 30, height: 30, '--r': '14deg',  '--dur': '11s',   '--d': '.6s'  } },
  { id: 'ic-cinnamon', cls: '',       style: { top: '20%', left: '60%', width: 46, height: 46, '--r': '8deg',   '--dur': '10s',   '--d': '1.2s' } },
  { id: 'ic-seed',     cls: 'soft',   style: { top: '54%', left: '55%', width: 30, height: 30, '--r': '-8deg',  '--dur': '8.5s',  '--d': '.3s'  } },
  { id: 'ic-leaf',     cls: 'accent', style: { top: '74%', left: '46%', width: 30, height: 30, '--r': '10deg',  '--dur': '9.5s',  '--d': '1.5s' } },
  { id: 'ic-cashew',   cls: '',       style: { top: '84%', left: '64%', width: 40, height: 40, '--r': '-6deg',  '--dur': '12s',   '--d': '.9s'  } },
  { id: 'ic-date',     cls: 'soft',   style: { top: '40%', right: '2%', width: 34, height: 34, '--r': '16deg',  '--dur': '10.5s', '--d': '.2s'  } },
  { id: 'ic-coconut',  cls: 'soft',   style: { top: '86%', right: '5%', width: 36, height: 36, '--r': '-14deg', '--dur': '11.5s', '--d': '1.1s' } },
];

export default function Hero() {
  return (
    <header className="hero container-page" id="top">
      <div className="hero-nuts" aria-hidden="true">
        {nuts.map((n, i) => (
          <svg key={i} className={`nut ${n.cls}`} style={n.style}>
            <use href={`#${n.id}`} />
          </svg>
        ))}
      </div>
      <div className="hero-wrap">
        <div>
          <span className="eyebrow"><span className="dot"></span>bhaktapur · newa tradition · 32+ herbs</span>
          <h1 className="hero-h">
            sweet enough<br />to crave.<br />
            <span className="accent">strong</span> enough<br />
            to <span className="accent">heal.</span>
          </h1>
          <p className="hero-sub">
            <span className="dv">चाकु वास:</span> - “medicine containing chaku.” Jaggery, ghee and 32 Ayurvedic herbs, pulled by hand over five hours in a copper pot.
          </p>
          <div className="hero-row">
            <a href="#shop" className="btn-cta signal">order a jar <span>→</span></a>
            <a href="#craft" className="btn-link">or watch it cook →</a>
          </div>
          <div className="hero-chips">
            <span className="chip">no refined sugar</span>
            <span className="chip">5-hour copper cook</span>
            <span className="chip">made in bhaktapur</span>
          </div>
        </div>
        <div className="hero-media">
          <span className="handtag" style={{ top: '-14px', right: '6px' }}>one spoon, before bed ↓</span>
          <div className="jar-card">
            <div className="img-slot">hero jar photo</div>
          </div>
          <div className="price-bubble">
            <span className="a">700</span>
            <span className="l">Rs · 500g</span>
          </div>
        </div>
      </div>
    </header>
  );
}
