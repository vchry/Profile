import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

import img1 from "../../assets/gallery/1.jpg";
import img2 from "../../assets/gallery/2.jpg";
import img3 from "../../assets/gallery/3.jpg";
import img4 from "../../assets/gallery/4.jpg";
import img5 from "../../assets/gallery/5.jpg";
import img10 from "../../assets/gallery/6.jpg";
import img8 from "../../assets/gallery/7.jpg";
import img7 from "../../assets/gallery/8.jpg";
import img9 from "../../assets/gallery/9.jpg";
import img6 from "../../assets/gallery/10.png";
import img11 from "../../assets/gallery/11.png";
import img12 from "../../assets/gallery/12.png";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12];

const Skiper30 = () => {
  const gallery = useRef(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;
  const y  = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);

  useEffect(() => {
    const lenis = new Lenis();
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    const resize = () => setDimension({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <main style={styles.main}>
      {/* Gallery */}
      <div ref={gallery} style={styles.gallery}>
        <Column images={[images[0],  images[1],  images[2]]}  y={y}  top="-45%" />
        <Column images={[images[3],  images[4],  images[5]]}  y={y2} top="-95%" />
        <Column images={[images[6],  images[7],  images[8]]}  y={y3} top="-45%" />
        <Column images={[images[9],  images[10], images[11]]} y={y4} top="-75%" />
      </div>
    </main>
  );
};

const GalleryImage = ({ src, index }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={styles.imgWrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={`gallery-${index}`}
        style={{
          ...styles.img,
          filter: hovered ? "grayscale(0%)" : "grayscale(100%)",
        }}
      />
    </div>
  );
};

const Column = ({ images, y, top }) => {
  return (
    <motion.div style={{ ...styles.column, top, y }}>
      {images.map((src, i) => (
        <GalleryImage key={i} src={src} index={i} />
      ))}
    </motion.div>
  );
};

const styles = {
  main: {
    width: "100%",
    backgroundColor: "#eee",
    color: "#000",
  },
  spacer: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  hint: {
    position: "absolute",
    top: "10%",
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    opacity: 0.4,
    textAlign: "center",
    maxWidth: "12ch",
    lineHeight: 1.4,
  },
  gallery: {
    position: "relative",
    display: "flex",
    height: "175vh",
    gap: "2vw",
    overflow: "hidden",
    backgroundColor: "black",
    padding: "2vw",
    boxSizing: "border-box",
  },
  column: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: "25%",
    minWidth: "250px",
    gap: "2vw",
    height: "100%",
  },
  imgWrapper: {
    width: "100%",
    overflow: "hidden",
    flexShrink: 0,
  },
  img: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    display: "block",
    filter: "grayscale(100%)",
    transition: "filter 0.4s ease",
  },
};

export { Skiper30 };