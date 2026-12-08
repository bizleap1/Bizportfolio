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
  width = 86,
  height = 96,
  strokeColor = "#ECE006",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      {/* Curving cursive dashed path with loop-de-loop */}
      <path
        d="M 10 110 C 42 106, 70 86, 68 58 C 66 42, 42 44, 42 62 C 42 78, 72 78, 76 46 C 78 32, 74 22, 70 16"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      {/* Solid filled triangular arrowhead */}
      <polygon points="69,6 60,20 75,18" fill={strokeColor} />
    </svg>
  );
};
