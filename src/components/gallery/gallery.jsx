import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

// Import images
import img1 from "../../assets/gallery/1.jpg";
import img2 from "../../assets/gallery/2.jpg";
import img3 from "../../assets/gallery/3.jpg";
import img4 from "../../assets/gallery/4.jpg";
import img5 from "../../assets/gallery/5.jpg";
import img10 from "../../assets/gallery/6.jpg";
import img8 from "../../assets/gallery/7.jpg";
import img7 from "../../assets/gallery/8.jpg";
import img11 from "../../assets/gallery/9.jpg";
import img6 from "../../assets/gallery/10.png";
import img9 from "../../assets/gallery/11.png";
import img12 from "../../assets/gallery/12.png";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12];

const GalleryImage = ({ src, index, isTablet }) => {
  const [hovered, setHovered] = useState(false);

  // On tablet/mobile: always grayscale, no hover effect
  // On desktop: grayscale by default, color on hover
  const filter = isTablet
    ? "grayscale(100%)"
    : hovered
    ? "grayscale(0%)"
    : "grayscale(100%)";

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        flexShrink: 0,
      }}
      onMouseEnter={() => !isTablet && setHovered(true)}
      onMouseLeave={() => !isTablet && setHovered(false)}
    >
      <img
        src={src}
        alt={`gallery-${index}`}
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover",
          display: "block",
          filter,
          transition: "filter 0.4s ease",
        }}
        className="gallery-img"
      />
    </div>
  );
};

const Column = ({ images, y, top, isTablet }) => {
  return (
    <motion.div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        gap: "2vw",
        height: "100%",
        top,
        y,
      }}
    >
      {images.map((src, i) => (
        <GalleryImage key={i} src={src} index={i} isTablet={isTablet} />
      ))}
    </motion.div>
  );
};

const Skiper30 = () => {
  const gallery = useRef(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;
  const width = dimension.width;

  // Responsive configuration: tablet up to 1024px
  const isTablet = width <= 1024;
  const columnCount = isTablet ? 2 : 4;

  // Pre-define all possible y transforms (following Rules of Hooks)
  const y1 = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, height * 1.5]); // for tablet column 1
  const y6 = useTransform(scrollYProgress, [0, 1], [0, height * 2.5]); // for tablet column 2

  // Select transforms based on column count
  const yTransforms = isTablet ? [y5, y6] : [y1, y2, y3, y4];
  const topOffsets = isTablet
    ? ["-30%", "-60%"]
    : ["-45%", "-95%", "-45%", "-75%"];

  // Distribute images into columns
  const chunkSize = Math.ceil(images.length / columnCount);
  const columns = Array.from({ length: columnCount }, (_, i) =>
    images.slice(i * chunkSize, (i + 1) * chunkSize)
  );

  // Gallery height: taller on tablet to accommodate more images per column
  const galleryHeight = isTablet ? "250vh" : "175vh";

  useEffect(() => {
    const lenis = new Lenis();
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const resize = () => setDimension({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <main
      style={{
        width: "100%",
        backgroundColor: "#eee",
        color: "#000",
      }}
    >
      {/* Gallery */}
      <div
        ref={gallery}
        style={{
          position: "relative",
          display: "flex",
          height: galleryHeight,
          minHeight: "130vh",
          gap: "2vw",
          overflow: "hidden",
          backgroundColor: "black",
          padding: "2vw",
          boxSizing: "border-box",
        }}
      >
        {columns.map((colImages, index) => (
          <div
            key={index}
            style={{
              width: isTablet ? "50%" : "25%",
              minWidth: isTablet ? "auto" : "250px",
            }}
          >
            <Column
              images={colImages}
              y={yTransforms[index]}
              top={topOffsets[index]}
              isTablet={isTablet}
            />
          </div>
        ))}
      </div>

      {/* Inline styles for gallery-img class */}
      <style>{`
        .gallery-img {
          height: 400px;
          width: auto;
          object-fit: contain;
        }
        @media (max-width: 1024px) {
          .gallery-img {
            height: 300px;
          }
        }
      `}</style>
    </main>
  );
};

export default Skiper30;