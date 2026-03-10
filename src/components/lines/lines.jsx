import { useEffect, useRef } from "react";
import "./lines.css";

const ITEMS = [
  "code",
  "design",
  "game",
  "build",
  "train",
  "focus",
  "discipline",
  "mindset",
  "create",
  "optimize",
  "compete",
  "evolve",
];

export default function Lines() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const itemsRef = useRef([]);

  const calculatePositions = () => {
    const items = itemsRef.current;
    if (!items.length) return;

    const isMobile = window.innerWidth <= 480;
    const isTablet = window.innerWidth <= 768;

    // Tighter offset on small screens so items stay in view
    const offset = isMobile ? 0.36 : isTablet ? 0.38 : 0.35;
    const radius = Math.min(window.innerWidth, window.innerHeight) * offset;
    const spacing = 180 / items.length;

    items.forEach((item, index) => {
      if (!item) return;
      const angle = (index * spacing * Math.PI) / 180;
      const rotationAngle = index * -spacing;
      const y = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      item.style.transform = `translate3d(-50%, -50%, 0) translate3d(0px, ${y}px, ${z}px) rotateX(${rotationAngle}deg)`;
    });
  };

  useEffect(() => {
    calculatePositions();
    window.addEventListener("resize", calculatePositions);
    return () => window.removeEventListener("resize", calculatePositions);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollable));
      list.style.transform = `rotateX(${progress * 180}deg)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="lines__wrapper">
      <div className="lines__sticky">
        <div className="lines__scene">
          <ul ref={listRef} className="lines__list">
            {ITEMS.map((text, i) => (
              <li
                key={text}
                ref={(el) => (itemsRef.current[i] = el)}
                className="lines__item"
              >
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}