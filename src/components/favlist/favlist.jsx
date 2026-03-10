"use client";

import { useState, useEffect, useRef } from "react";
import "./favlist.css";

import Game from '../../assets/fav/game.jpg'
import Food from '../../assets/fav/food.jpg'
import Hobby from '../../assets/fav/hooby.jpg'
import Sweet from '../../assets/fav/sweet.png'
import View from '../../assets/fav/view.jpg'

const images = [
  { src: Game,  alt: "Game"   },
  { src: Food,  alt: "Food"   },
  { src: Hobby, alt: "Hobby"  },
  { src: Sweet, alt: "Sweet"  },
  { src: View,  alt: "View"   },
];

const CATEGORIES = ["game", "food", "hobby", "sweet", "view"];

const mod = (n, m) => ((n % m) + m) % m;
const VISIBLE = 5;

/* ─── hook: track viewport width ─── */
function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

/* ─── CardStack ─── */
function CardStack({ images, activeIndex, onNext, onPrev, loop, cardW, cardH, spreadX, spreadZ, rotateY, scaleStep }) {
  const total = images.length;
  const pointerStartX = useRef(null);
  const isDragging = useRef(false);

  const cards = [];
  const range = Math.floor(VISIBLE / 2);
  for (let offset = -range; offset <= range; offset++) {
    const idx = loop ? mod(activeIndex + offset, total) : activeIndex + offset;
    if (!loop && (idx < 0 || idx >= total)) continue;
    cards.push({ idx, offset });
  }

  const getCardStyle = (offset) => {
    const absOff = Math.abs(offset);
    return {
      width:  cardW,
      height: cardH,
      transform: `
        perspective(1000px)
        translateX(${offset * spreadX}px)
        translateZ(${-absOff * spreadZ}px)
        rotateY(${offset * rotateY}deg)
        scale(${1 - absOff * scaleStep})
      `,
      opacity: 1 - absOff * 0.2,
      zIndex:  VISIBLE - absOff,
      boxShadow: offset === 0
        ? "0 30px 70px rgba(0,0,0,0.35)"
        : "0 10px 30px rgba(0,0,0,0.2)",
    };
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX ?? e.touches?.[0]?.clientX;
    isDragging.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (pointerStartX.current === null) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX;
    if (Math.abs(x - pointerStartX.current) > 5) isDragging.current = true;
  };

  const handlePointerUp = (e, offset) => {
    if (pointerStartX.current === null) return;
    const x = e.clientX ?? e.changedTouches?.[0]?.clientX;
    const diff = pointerStartX.current - x;
    if (isDragging.current) {
      if (Math.abs(diff) > 30) diff > 0 ? onNext() : onPrev();
    } else {
      if (offset < 0) onPrev();
      else if (offset > 0) onNext();
    }
    pointerStartX.current = null;
    isDragging.current = false;
  };

  return (
    <div className="card-stack-container" style={{ width: cardW, height: cardH }}>
      {cards.map(({ idx, offset }) => (
        <div
          key={idx}
          className="card"
          style={getCardStyle(offset)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => handlePointerUp(e, offset)}
        >
          <img
            src={images[idx].src}
            alt={images[idx].alt}
            className="card-image"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}

/* ─── Carousel_002 ─── */
export function Carousel_002({
  images: imgs = images,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = imgs.length;
  const intervalRef = useRef(null);
  const width = useWindowWidth();

  const next = () => setActiveIndex((i) => (loop ? mod(i + 1, total) : Math.min(i + 1, total - 1)));
  const prev = () => setActiveIndex((i) => (loop ? mod(i - 1, total) : Math.max(i - 1, 0)));

  useEffect(() => {
    if (!autoplay) return;
    intervalRef.current = setInterval(next, 2000);
    return () => clearInterval(intervalRef.current);
  }, [autoplay, total]);

  /* ── responsive card dimensions ── */
  const isMobile = width < 480;
  const isTablet = width >= 480 && width < 1024;

  const cardW     = isMobile ? 220 : isTablet ? 340 : 280;
  const cardH     = isMobile ? 320 : isTablet ? 480 : 400;
  const spreadX   = isMobile ? 50  : isTablet ? 75  : 65;
  const spreadZ   = isMobile ? 55  : isTablet ? 80  : 70;
  const rotateY   = isMobile ? 10  : isTablet ? 13  : 14;
  const scaleStep = isMobile ? 0.08 : isTablet ? 0.09 : 0.10;

  /* layout: stacked on mobile/tablet, side-by-side on desktop */
  const isStacked = width < 1024;

  return (
    <div className="carousel-container">
      {isStacked ? (
        /* ── MOBILE / TABLET: vertical stacked layout ── */
        <div className={`carousel-content carousel-content--stacked${isMobile ? " carousel-content--phone" : " carousel-content--tablet"}`}>
          <div className="carousel-label carousel-label--top">FAV</div>

          <div className="carousel-card-container" style={{ width: cardW, height: cardH }}>
            <CardStack
              images={imgs}
              activeIndex={activeIndex}
              onNext={next}
              onPrev={prev}
              loop={loop}
              cardW={cardW} cardH={cardH}
              spreadX={spreadX} spreadZ={spreadZ}
              rotateY={rotateY} scaleStep={scaleStep}
            />
          </div>

          <div className="carousel-label carousel-label--bottom carousel-label--yellow">
            {CATEGORIES[activeIndex]}
          </div>


        </div>
      ) : (
        /* ── TABLET (landscape) / DESKTOP: horizontal layout ── */
        <div className="carousel-content">
          <div className="carousel-left-text">
            <div className="carousel-text">FAV</div>
          </div>

          <div className="carousel-card-container" style={{ width: cardW, height: cardH }}>
            <CardStack
              images={imgs}
              activeIndex={activeIndex}
              onNext={next}
              onPrev={prev}
              loop={loop}
              cardW={cardW} cardH={cardH}
              spreadX={spreadX} spreadZ={spreadZ}
              rotateY={rotateY} scaleStep={scaleStep}
            />
          </div>

          <div className="carousel-right-text">
            <div className="carousel-text carousel-text-right">
              {CATEGORIES[activeIndex]}
            </div>
          </div>
        </div>
      )}

      {!isStacked && (
        <div className="carousel-nav-container">
          <button className="carousel-nav-btn" onClick={prev} aria-label="Previous">‹</button>
          <button className="carousel-nav-btn" onClick={next} aria-label="Next">›</button>
        </div>
      )}

      {showPagination && (
        <div className="carousel-pagination">
          {imgs.map((_, i) => (
            <button
              key={i}
              className={`pagination-dot${i === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Skiper48 ─── */
export function Skiper48() {
  return (
    <div className="skiper48-container">
      <Carousel_002 loop />
    </div>
  );
}

export default Skiper48;