const items = [
  { icon: 'ic-drop',     dv: 'चाकु',     nm: 'molasses',    fn: 'the base' },
  { icon: 'ic-jug',      dv: 'दूध',      nm: 'milk',        fn: 'calcium' },
  { icon: 'ic-crystal',  dv: 'मिश्री',   nm: 'rock sugar',  fn: 'cooling' },
  { icon: 'ic-coconut',  dv: 'नरिवल',    nm: 'coconut',     fn: 'fats' },
  { icon: 'ic-seed',     dv: 'मगज',      nm: 'melon seeds', fn: 'protein' },
  { icon: 'ic-almond',   dv: 'बदाम',     nm: 'almonds',     fn: 'vitamin e' },
  { icon: 'ic-cashew',   dv: 'काजु',     nm: 'cashews',     fn: 'magnesium' },
  { icon: 'ic-date',     dv: 'छोहरा',    nm: 'brown dates', fn: 'iron' },
  { icon: 'ic-raisin',   dv: 'किशमिश',   nm: 'raisins',     fn: 'antioxidants' },
  { icon: 'ic-cinnamon', dv: 'दालचिनी',  nm: 'cinnamon',    fn: 'warming' },
  { icon: 'ic-cardamom', dv: 'इलायची',   nm: 'cardamom',    fn: 'aromatic' },
  { icon: 'ic-leaf',     dv: 'वास:',     nm: 'ayur. blend', fn: 'medicinal' },
  { icon: 'ic-blob',     dv: 'गोंद',     nm: 'edible gum',  fn: 'joint & bone' },
  { icon: 'ic-ghee',     dv: 'घ्यू',     nm: 'ghee',        fn: 'the carrier' },
];

export default function Ingredients() {
  return (
    <section id="cabinet" className="section" style={{ paddingTop: 0 }}>
      <div className="container-page">
        <div className="sec-head">
          <span className="eyebrow">
            <svg className="ebnut"><use href="#ic-almond" /></svg>the apothecary
          </span>
          <h2>
            fourteen <span className="accent">core</span> ingredients.
          </h2>
        </div>
        <div className="ings">
          {items.map((it, i) => (
            <div key={i} className="ing">
              <svg className="icglyph"><use href={`#${it.icon}`} /></svg>
              <div className="dv">{it.dv}</div>
              <div className="nm">{it.nm}</div>
              <div className="fn">{it.fn}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
