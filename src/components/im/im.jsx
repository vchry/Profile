import { memo } from 'react';
import './im.css';

// Each word gets its own rolling group so hover is independent
const IM_LETTERS   = ["i", "'", "m"];
const AMAR_LETTERS = ["A", "M", "A", "R"];

const RollingWord = ({ letters, className, stagger = 55 }) => (
  <span className={`rolling-word ${className ?? ""}`}>
    {letters.map((char, i) => (
      <span
        key={i}
        className="rolling-letter"
        style={{ "--stagger": `${i * stagger}ms` }}
      >
        <span className="rolling-top">{char}</span>
        <span className="rolling-bottom">{char}</span>
      </span>
    ))}
  </span>
);

const Im = () => (
  <div className="im">
    <h1>
      {/* i'm — yellow, rolls independently */}
      <RollingWord letters={IM_LETTERS} className="im-text" stagger={60} />

      {/* space between */}
      <span>&nbsp;</span>

      {/* AMAR — white, rolls independently */}
      <RollingWord letters={AMAR_LETTERS} stagger={60} className="amar"/>
    </h1>
  </div>
);

export default memo(Im);