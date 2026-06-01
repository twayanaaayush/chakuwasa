const jars = [
  {
    code: 'CW-250 · 250g',
    name: 'try jar',
    desc: 'A two-week introduction to the daily ritual.',
    price: '400',
    placeholder: '250g jar',
    cta: 'sm',
  },
  {
    code: 'CW-500 · 500g',
    name: 'half-kilo jar',
    desc: 'Six weeks for one adult - or a forty-day course for a new mother.',
    price: '700',
    placeholder: '500g jar',
    featured: true,
    badge: 'most loved',
    cta: 'signal',
  },
  {
    code: 'CW-1000 · 1000g',
    name: 'family jar',
    desc: (<>For households &amp; the full <em>sutkeri</em> course.</>),
    price: '1,350',
    placeholder: '1000g jar',
    cta: 'sm',
  },
];

export default function Jars() {
  return (
    <section id="shop" className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"></span>the jars</span>
          <h2>
            three jars. <span className="accent">one</span> hand.
          </h2>
          <p className="sec-lead">
            Every batch is cooked in Bhaktapur by Shova Laxmi Gosai. The jar is the only thing that changes - same recipe, same five-hour pot.
          </p>
        </div>
        <div className="jars">
          {jars.map((j) => (
            <a
              key={j.code}
              href="https://instagram.com/chakuwasa"
              target="_blank"
              rel="noopener noreferrer"
              className={`plan${j.featured ? ' featured' : ''}`}
            >
              {j.badge && <span className="badge">{j.badge}</span>}
              <div className="img-slot">{j.placeholder}</div>
              <div className="code">{j.code}</div>
              <div className="nm">{j.name}</div>
              <div className="ds">{j.desc}</div>
              <div className="price">
                {j.price}
                <span> Rs.</span>
              </div>
              <div className="go">
                <span
                  className={`btn-cta ${j.cta}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  order →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
