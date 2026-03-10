import { memo, useEffect, useState } from "react";
import "./description.css";

const keywords = ["MAN", "MYTH", "LEGEND"];

const Description = () => {
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(90);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % keywords.length);
        setRotation(-90);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setRotation(0);
          });
        });
      }, 400);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="description">
      <div className="container">
        <span>THE </span>
        <span
          className="key"
          style={{
            transform: `rotateX(${rotation}deg)`,
            transition: rotation === -90 ? "none" : "transform 0.4s ease",
          }}
        >
          {keywords[index]}
        </span>
      </div>
    </div>
  );
};

export default memo(Description);