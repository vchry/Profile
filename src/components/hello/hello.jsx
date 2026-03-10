import { useState, useEffect } from "react";
import "./hello.css";

const hellos = [
  "Hello",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "Hallo",
  "Ciao",
  "こんにちは",
  "안녕하세요",
  "مرحبا",
  "Привет",
];

export default function RotatingText() {
  const [index, setIndex] = useState(0);
  // "idle" | "exit" | "enter-start"
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. slide current text UP and fade out
      setPhase("exit");

      setTimeout(() => {
        // 2. swap text and place it below instantly (no transition)
        setIndex((prev) => (prev + 1) % hellos.length);
        setPhase("enter-start");

        // 3. next two frames: re-enable transition and slide UP into place
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setPhase("idle");
          });
        });
      }, 350);
    }, 900);

    return () => clearInterval(interval);
  }, []);

  const style = {
    display: "inline-block",
    // Disable transition only during the instant reposition step
    transition:
      phase === "enter-start"
        ? "none"
        : "opacity 0.35s ease, transform 0.35s ease",
    opacity: phase === "exit" ? 0 : phase === "enter-start" ? 0 : 1,
    transform:
      phase === "exit"
        ? "translateY(-15px)" // exits UP
        : phase === "enter-start"
          ? "translateY(15px)" // starts BELOW (invisible)
          : "translateY(0px)", // slides UP into position
  };

  return (
    <span className="hellos" style={style}>
      {hellos[index]}
    </span>
  );
}
