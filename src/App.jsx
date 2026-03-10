import { useRef, useMemo } from 'react';
import Navbar from './components/navbar/navbar.jsx';
import Hero from './components/hero/hero.jsx';
import Description from './components/description/description.jsx';
import Gallery from './components/gallery/gallery.jsx';
import { Skiper48 } from './components/favlist/favlist';
import Lines from './components/lines/lines.jsx';
import ConnectMe from './components/connect/ConnectMe.jsx';
import './App.css';

function App() {
  const heroRef = useRef(null);
  const galleryRef = useRef(null);
  const favlistRef = useRef(null);
  const linesRef = useRef(null);
  const connectRef = useRef(null);

  const sectionRefs = useMemo(
    () => ({
      hero: heroRef,
      gallery: galleryRef,
      favlist: favlistRef,
      lines: linesRef,
      connect: connectRef,
    }),
    [heroRef, galleryRef, favlistRef, linesRef, connectRef]
  );

  return (
    <>
      <Navbar active="hero" sectionRefs={sectionRefs} />
      <section id="hero" ref={heroRef}>
        <Hero />
      </section>
      <section id="description">
        <Description />
      </section>
      <section id="gallery" ref={galleryRef}>
        <Gallery />
      </section>
      <section id="favlist" ref={favlistRef}>
        <Skiper48 />
      </section>
      <section id="lines" ref={linesRef}>
        <Lines />
      </section>
      <section id="connect" ref={connectRef}>
        <ConnectMe />
      </section>
    </>
  );
}

export default App;