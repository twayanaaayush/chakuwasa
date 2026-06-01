const steps = [
  {
    n: '01',
    title: 'chaku & milk',
    body: 'Sugarcane chaku is broken down with milk and ghee - the medium that carries the herbs.',
    tline: 'the base',
  },
  {
    n: '02',
    title: 'the copper',
    body: (
      <>Moved to the <em>sija foasi:</em> - the vessel that gives the recipe its name and its character.</>
    ),
    tline: 'the vessel',
  },
  {
    n: '03',
    title: 'slow cook',
    body: 'Stirred patiently over a low flame as it deepens to a fudge-like consistency.',
    tline: '5 hours',
  },
  {
    n: '04',
    title: 'herbal infusion',
    body: 'The thirty-two herbs are folded in - weighed only by hand and memory.',
    tline: '32+ herbs',
  },
];

export default function Process() {
  return (
    <section id="craft" className="section">
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"></span>the cook</span>
          <h2>
            five hours in a <span className="accent">sija foasi:</span>
          </h2>
          <p className="sec-lead">
            Folded with milk, ghee and the full ingredient list, then cooked slowly until a fudge-like consistency settles in. “Not easy,” says Shova. “It requires experience.”
          </p>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div key={s.n} className="step">
              <div className="sn">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
              <div className="tline">{s.tline}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
