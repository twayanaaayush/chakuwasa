const features = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="#1A1A1A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2v16M2 10h16" />
      </svg>
    ),
    title: '32+ ayurvedic herbs',
    body: (
      <>Battisaa, Lawangari, Gond, Ajwain and more - each chosen by Newa <em>vaidya</em> tradition for a specific function.</>
    ),
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="#1A1A1A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 17s-6-3.8-8-7.5C.7 6.5 2.3 4 5 4c1.9 0 3.3 1.4 5 3 1.7-1.6 3.1-3 5-3 2.7 0 4.3 2.5 3 5.5C16 13.2 10 17 10 17z" />
      </svg>
    ),
    title: 'postpartum recovery',
    body: 'Iron, protein, galactagogues and warming herbs to help the body rebuild slowly after childbirth.',
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="#1A1A1A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 10h16M2 5h16M2 15h16" />
      </svg>
    ),
    title: 'no refined sugar',
    body: 'Whole-cane jaggery only. Naturally lower glycemic load. Eaten as medicine, not as dessert.',
  },
  {
    ember: true,
    icon: (
      <svg width="20" height="20" fill="none" stroke="#C14A2B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3h10l-1 5a4 4 0 0 1-8 0L5 3zM3 18h14M7 18c0-2.5 1-3.5 3-3.5s3 1 3 3.5" />
      </svg>
    ),
    title: 'five hours in copper',
    body: (
      <>Slow-cooked in a <span className="dv">सिज फोसि:</span> <em>sija foasi:</em> - the same vessel Shova Laxmi’s mother used.</>
    ),
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="#1A1A1A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="7" />
        <path d="M10 6v4l2.5 2" />
      </svg>
    ),
    title: 'a daily winter ward',
    body: 'For centuries, eaten when the weather turns - to ease cold, cough and indigestion. A spoonful at the first chill.',
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="#1A1A1A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="7" cy="7" r="2.5" />
        <circle cx="14" cy="13" r="2.5" />
        <path d="M3 17a4 4 0 0 1 8 0" />
      </svg>
    ),
    title: 'not just for mothers',
    body: (
      <>Newa <em>vaidya</em> agree - children, adults and the elderly can all take it, in moderation. Warmth in a spoon.</>
    ),
  },
];

export default function Features() {
  return (
    <section id="why" className="section">
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"></span>why chaku wasa:</span>
          <h2>
            a spoon of warmth,<br />
            <span className="accent">weighed</span> by hand.
          </h2>
        </div>
        <div className="features">
          {features.map((f, i) => (
            <div key={i} className="feat">
              <div className={`icon${f.ember ? ' ember' : ''}`}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
