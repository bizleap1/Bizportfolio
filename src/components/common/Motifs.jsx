import React from 'react';

/**
 * AsteriskStar - Yellow 8-ray flat-capped star motif sitting behind top-left of 'P' in Portfolio
 */
export const AsteriskStar = ({ className = "", size = 60 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#ECE006] select-none ${className}`}
    >
      {/* 8-ray symmetrical asterisk with chunky flat-capped rays matching cover art */}
      <g stroke="#ECE006" strokeWidth="10.5" strokeLinecap="butt">
        <line x1="50" y1="6" x2="50" y2="94" />
        <line x1="6" y1="50" x2="94" y2="50" />
        <line x1="18.9" y1="18.9" x2="81.1" y2="81.1" />
        <line x1="81.1" y1="18.9" x2="18.9" y2="81.1" />
      </g>
    </svg>
  );
};

/**
 * CurvedDashedArrow - Looped cursive dashed connector arrow with filled triangle head
 * matching the reference About Us design.
 */
export const CurvedDashedArrow = ({
  className = "",
  flip = false,
  width = 88,
  height = 88,
  strokeColor = "#ECE006",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      {/* Smooth horizontal-tail -> wide round loop -> diagonal up-right sweep */}
      <path
        d="M 6 102 C 38 100, 56 80, 48 56 C 41 39, 17 42, 20 60 C 23 76, 56 72, 72 42 C 79 29, 85 20, 89 14"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      {/* Solid filled triangular arrowhead tilted along exit tangent */}
      <polygon points="94,5 81,13 94,21" fill={strokeColor} />
    </svg>
  );
};
