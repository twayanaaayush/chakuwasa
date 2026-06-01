const reviews = [
  {
    quote: '“My grandmother makes the same recipe - exactly the same. Finally something to send abroad.”',
    handle: '@sumana.shrestha',
    where: 'kathmandu',
  },
  {
    quote: '“I prescribe this to new mothers. Eaten as medicine, not dessert.”',
    handle: '@dr.ranjana_wellness',
    where: 'ayurveda',
  },
  {
    quote: '“A spoon before bed when the weather turns. My winter ritual now.”',
    handle: '@_aalu_in_kathmandu',
    where: 'bhaktapur',
  },
];

export default function Reviews() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"></span>community · @chakuwasa</span>
          <h2>
            same recipe. <span className="accent">same</span> as grandma’s.
          </h2>
        </div>
        <div className="reviews">
          {reviews.map((r) => (
            <div key={r.handle} className="review">
              <span className="stars">★★★★★</span>
              <div className="q">{r.quote}</div>
              <div className="who-row">
                <span className="av"></span>
                <div>
                  <div className="nm">{r.handle}</div>
                  <div className="h">{r.where}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="press">
          <span className="pl">featured in</span>
          <span className="pn">Nepali Times</span>
          <span className="pn">The Kathmandu Post</span>
          <span className="pn">Roadhouse Café</span>
        </div>
      </div>
    </section>
  );
}
