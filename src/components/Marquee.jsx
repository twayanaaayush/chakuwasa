const Track = () => (
  <span>
    sweet medicine <span className="s">◆</span>{' '}
    <span className="dv">चाकु वास:</span> <span className="s">◆</span>{' '}
    six-hour hand pull <span className="s">◆</span> maghe sankranti{' '}
    <span className="s">◆</span> sutkeri masala <span className="s">◆</span>{' '}
    sugarcane · ghee · almond · misri <span className="s">◆</span> newa apothecary{' '}
    <span className="s">◆</span>
  </span>
);

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mqt">
        <Track />
        <Track />
      </div>
    </div>
  );
}
