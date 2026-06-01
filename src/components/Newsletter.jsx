export default function Newsletter() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="news">
          <span className="eyebrow"><span className="dot"></span>apothecary letters</span>
          <h2>
            letters from the <span className="accent">newa</span> apothecary.
          </h2>
          <p>
            Once a season - a recipe, a research note from the biocultural archive, and the next batch’s release date. No noise.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input className="input" type="email" placeholder="your email" aria-label="your email" />
            <button className="btn-cta" type="submit" style={{ flex: 'none' }}>
              subscribe
            </button>
          </form>
          <p className="fine">quarterly · unsubscribe in one click.</p>
        </div>
      </div>
    </section>
  );
}
