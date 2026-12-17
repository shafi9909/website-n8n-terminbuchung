"use client";

import { useState } from "react";

export function ComparisonSlider() {
  const [position, setPosition] = useState(52);

  return (
    <div className="comparison">
      <div
        className="comparison-image comparison-after"
        role="img"
        aria-label="Platzhalterbild: foliertes Sportfahrzeug"
      />
      <div className="comparison-image comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} role="img" aria-label="Platzhalterbild: Fahrzeug vor der Folierung" />
      <span className="compare-label compare-before-label">VORHER</span>
      <span className="compare-label compare-after-label">NACHHER</span>
      <div className="compare-handle" style={{ left: `${position}%` }} aria-hidden="true">
        <span>↔</span>
      </div>
      <label className="comparison-input-label" htmlFor="comparison-range">Vorher-Nachher-Bild verschieben</label>
      <input
        id="comparison-range"
        className="comparison-range"
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Vorher-Nachher-Bild verschieben"
      />
      <p className="comparison-caption">Platzhalterfoto – später einfach durch ein eigenes Kundenprojekt ersetzen</p>
    </div>
  );
}
