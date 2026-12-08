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
 * CurvedDashedArrow - Curved connector arrow matching the PDF hand-drawn motifs
 */
export const CurvedDashedArrow = ({
  className = "",
  flip = false,
  width = 100,
  height = 80,
  strokeColor = "#F2E206",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <path
        d="M 10 70 C 25 75, 45 60, 50 35 C 55 15, 75 15, 85 20"
        stroke={strokeColor}
        strokeWidth="3"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M 80 12 L 92 20 L 82 28"
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
