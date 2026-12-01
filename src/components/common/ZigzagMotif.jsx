import React from 'react';

/**
 * ZigzagMotif - The signature 4-line wavy motif that appears on slides.
 * Top & 3rd line: warm amber/orange (#F0AF23)
 * 2nd & 4th line: hot pink/magenta (#E82688)
 */
export const ZigzagMotif = ({ className = "", width = 110, height = 50 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none transition-transform duration-500 hover:scale-105 ${className}`}
    >
      {/* Line 1 - Orange/Gold */}
      <path
        d="M 10 20 L 30 10 L 50 20 L 70 10 L 90 20 L 110 10 L 130 20 L 150 10"
        stroke="#F0AF23"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Line 2 - Hot Pink/Magenta */}
      <path
        d="M 10 35 L 30 25 L 50 35 L 70 25 L 90 35 L 110 25 L 130 35 L 150 25"
        stroke="#E82688"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Line 3 - Orange/Gold */}
      <path
        d="M 10 50 L 30 40 L 50 50 L 70 40 L 90 50 L 110 40 L 130 50 L 150 40"
        stroke="#F0AF23"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Line 4 - Hot Pink/Magenta */}
      <path
        d="M 10 65 L 30 55 L 50 65 L 70 55 L 90 65 L 110 55 L 130 65 L 150 55"
        stroke="#E82688"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ZigzagMotif;
