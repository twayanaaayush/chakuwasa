import IconSprite from './components/IconSprite';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Features from './components/Features';
import Story from './components/Story';
import Process from './components/Process';
import Dosage from './components/Dosage';
import Ingredients from './components/Ingredients';
import Jars from './components/Jars';
import Maker from './components/Maker';
import Heritage from './components/Heritage';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <div className="grain"></div>
      <IconSprite />
      <Nav />
      <Hero />
      <Marquee />
      <Features />
      <Story />
      <Process />
      <Dosage />
      <Ingredients />
      <Jars />
      <Maker />
      <Heritage />
      <Reviews />
      <Newsletter />
      <Footer />
    </>
  );
}
