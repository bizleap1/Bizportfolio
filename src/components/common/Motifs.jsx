import React from 'react';

/**
 * AsteriskStar - Yellow 6-ray star motif used on Cover slide next to 'Portfolio'
 */
export const AsteriskStar = ({ className = "", size = 60 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#F2E206] select-none ${className}`}
    >
      <line x1="30" y1="6" x2="30" y2="54" stroke="#F2E206" strokeWidth="6" strokeLinecap="round" />
      <line x1="8" y1="20" x2="52" y2="40" stroke="#F2E206" strokeWidth="6" strokeLinecap="round" />
      <line x1="8" y1="40" x2="52" y2="20" stroke="#F2E206" strokeWidth="6" strokeLinecap="round" />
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
