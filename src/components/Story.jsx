const gloss = [
  { t: 'chaku', dv: 'चाकु', d: 'hardened sugarcane molasses - the substance.' },
  { t: 'wasa:', dv: 'वास:', d: 'medicine, in the Newa tongue - the function.' },
  { t: 'sutkeri', dv: 'सुत्केरी', d: 'the 40-day postpartum period of recovery.' },
  { t: 'sankranti', dv: 'संक्रान्ति', d: 'mid-winter solstice; the day chaku is shared.' },
];

export default function Story() {
  return (
    <section id="story" className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="story">
          <span className="accent-note">p.s. - it almost got forgotten.</span>
          <span className="eyebrow on-dark">biocultural · est. 2020</span>
          <h2>
            born in a<br />
            <span className="dv">pandemic</span> kitchen.
          </h2>
          <p>
            In the farming households of Bhaktapur, <em>chaku wasa:</em> was once a winter staple - eaten after meals, fed to anyone unwell, handed mother to daughter. As Newa life moved toward allopathy, it almost left the kitchen entirely.
          </p>
          <p>
            It began again in December 2020, when Shova Laxmi Gosai cooked a batch for a relative bedridden with Covid-19. A photo, a thank-you on Facebook - and a line of strangers asking for their own. <strong>The recipe is her mother’s. Only now, it is weighed and labelled.</strong>
          </p>
          <div className="gloss">
            {gloss.map((g) => (
              <div key={g.t} className="g">
                <div className="t">{g.t} <span className="dv">{g.dv}</span></div>
                <div className="d">{g.d}</div>
              </div>
            ))}
          </div>
          <div className="sanskrit">सर्वे भवन्तु सुखिनः · सर्वे सन्तु निरामयाः</div>
        </div>
      </div>
    </section>
  );
}
