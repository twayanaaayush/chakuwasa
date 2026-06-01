import { useEffect, useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className="nav">
      <div className="container-page inner">
        <a href="#top" className="logo" onClick={close}>
          <span className="wm">chaku wasa:</span>
          <span className="dv">चाकु वास:</span>
        </a>
        <div className="nav-links">
          <a href="#why">why</a>
          <a href="#story">story</a>
          <a href="#craft">the cook</a>
          <a href="#who">dosage</a>
          <a href="#shop">jars</a>
        </div>
        <div className="nav-r">
          <span className="pr">from Rs. 400</span>
          <a href="#shop" className="btn-cta sm">order a jar</a>
          <button
            className="nav-burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      <div className="nav-mobile">
        <a href="#why" onClick={close}>why chaku wasa:</a>
        <a href="#story" onClick={close}>the story</a>
        <a href="#craft" onClick={close}>the cook</a>
        <a href="#who" onClick={close}>dosage</a>
        <a href="#cabinet" onClick={close}>ingredients</a>
        <a href="#shop" onClick={close}>shop the jars</a>
      </div>
    </nav>
  );
}
