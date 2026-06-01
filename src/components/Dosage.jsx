const cards = [
  {
    tag: 'mode 01 · daily immunity',
    title: 'a daily ward against cold & cough',
    body: 'A spoonful before bed; a spoonful at the first sign of a chill. Eaten when the weather turns.',
    dots: [true, false, false],
    label: '5–10g · once a day',
  },
  {
    tag: 'mode 02 · sutkeri',
    title: 'restoration for new mothers',
    body: 'Fed warm, with milk, to help the body rebuild slowly. For many families, the first food after birth.',
    dots: [true, true, true],
    label: '2× daily · 40-day course',
  },
  {
    tag: 'mode 03 · everyone',
    title: 'energy & warmth, for everyone',
    body: 'Children, adults and the elderly can all take it in moderation. A spoon with morning tea.',
    dots: [true, false, false],
    label: '5g · once a day',
  },
];

export default function Dosage() {
  return (
    <section id="who" className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"></span>dosage · who it’s for</span>
          <h2>
            read it like a <span className="accent">label.</span>
          </h2>
          <p className="sec-lead">
            Not only for new mothers. Pick who it’s for - the dose changes, the recipe doesn’t.
          </p>
        </div>
        <div className="who">
          {cards.map((c) => (
            <div key={c.tag} className="who-card">
              <span className="tag">{c.tag}</span>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
              <div className="dose">
                <span className="spoons">
                  {c.dots.map((on, i) => (
                    <span key={i} className={`sp${on ? ' on' : ''}`}></span>
                  ))}
                </span>
                <span className="lbl">{c.label}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="caption" style={{ marginTop: 18 }}>
          note - consult your physician for postpartum dietary plans. not medical advice.
        </p>
      </div>
    </section>
  );
}
