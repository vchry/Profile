import { useState, useRef, useEffect } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery'; // adjust path
import './navbar.css';

const ALL_LINKS = ['hero', 'gallery', 'favlist', 'lines', 'connect'];

const LABELS = {
  hero: 'Home',
  gallery: 'Gallery',
  favlist: 'Favorites',
  lines: 'Lines',
  connect: 'Contact',
};

export default function Navbar({ active = 'hero', sectionRefs }) {
  const isMobile = useMediaQuery('(max-width: 600px)');

  // Filter out 'lines' on mobile
  const links = isMobile ? ALL_LINKS.filter(l => l !== 'lines') : ALL_LINKS;

  const [activeItem, setActiveItem] = useState(active);
  const [pillStyle, setPillStyle] = useState({});
  const [frameStyle, setFrameStyle] = useState({});
  const navRef = useRef(null);
  const itemRefs = useRef({});

  // If activeItem becomes invalid (e.g., 'lines' on mobile), reset to first link
  useEffect(() => {
    if (!links.includes(activeItem)) {
      setActiveItem(links[0]);
    }
  }, [links, activeItem]);

  // Update pill and frame when activeItem or links change
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const navRect = navEl.getBoundingClientRect();

    const activeEl = itemRefs.current[activeItem];
    if (activeEl) {
      const r = activeEl.getBoundingClientRect();
      setPillStyle({ left: r.left - navRect.left, width: r.width });
    }

    const inactiveEls = links
      .filter(l => l !== activeItem)
      .map(l => itemRefs.current[l])
      .filter(Boolean);

    if (inactiveEls.length) {
      const rects = inactiveEls.map(el => el.getBoundingClientRect());
      const left = Math.min(...rects.map(r => r.left)) - navRect.left;
      const right = Math.max(...rects.map(r => r.right)) - navRect.left;
      setFrameStyle({ left, width: right - left });
    }
  }, [activeItem, links]);

  // IntersectionObserver for scroll highlighting
  useEffect(() => {
    if (!sectionRefs) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          // Only update if the id is in the current links array
          if (links.includes(id)) setActiveItem(id);
        }
      },
      {
        threshold: [0.2, 0.5, 0.8],
        rootMargin: '0px',
      }
    );

    // Observe sections that are currently in links
    links.forEach(id => {
      const ref = sectionRefs[id];
      if (ref?.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [sectionRefs, links]);

  const handleClick = link => {
    setActiveItem(link);
    sectionRefs?.[link]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const transition =
    'left 0.38s cubic-bezier(0.34,1.2,0.64,1), width 0.38s cubic-bezier(0.34,1.2,0.64,1)';

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar-frame" style={{ ...frameStyle, transition }} />
      <div className="navbar-pill" style={{ ...pillStyle, transition }} />
      {links.map(link => (
        <button
          key={link}
          ref={el => (itemRefs.current[link] = el)}
          className={`navbar-link ${activeItem === link ? 'is-active' : ''}`}
          onClick={() => handleClick(link)}
        >
          {LABELS[link]}
        </button>
      ))}
    </nav>
  );
}