import React from 'react';

/**
 * BizleapLogo - Original Bizleap logo artwork with clean alpha transparency
 * preserving the exact wordmark and tiny widely spaced "LEAP BEYOND LIMITS" tagline.
 */
export const BizleapLogo = ({ className = "", size = "normal" }) => {
  const isLarge = size === "large";

  return (
    <img
      src="/assets/bizleap_logo.png"
      alt="BIZLEAP — Leap Beyond Limits"
      decoding="async"
      className={`select-none object-contain ${
        isLarge ? "h-12 sm:h-16 w-auto" : "h-7 sm:h-9 md:h-10 w-auto"
      } ${className}`}
    />
  );
};

export default BizleapLogo;
