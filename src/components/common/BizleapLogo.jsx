import React from 'react';

/**
 * BizleapLogo - Crisp SVG representation matching the exact branding:
 * 3 ascending white bars with rising yellow trend arrow + "BIZLEAP" + "LEAP BEYOND LIMITS"
 */
export const BizleapLogo = ({ className = "", size = "normal" }) => {
  const isLarge = size === "large";

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div className="flex items-center gap-2.5">
        {/* Rising chart bar icon with trend arrow */}
        <svg
          width={isLarge ? "42" : "32"}
          height={isLarge ? "42" : "32"}
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Bar 1 */}
          <rect x="6" y="28" width="10" height="28" rx="1.5" fill="#FFFFFF" />
          {/* Bar 2 */}
          <rect x="20" y="18" width="10" height="38" rx="1.5" fill="#FFFFFF" />
          {/* Bar 3 */}
          <rect x="34" y="8" width="10" height="48" rx="1.5" fill="#FFFFFF" />

          {/* Yellow Rising Trend Line */}
          <path
            d="M 4 24 L 20 12 L 36 20 L 52 4"
            stroke="#F2E206"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrow Head */}
          <path
            d="M 40 4 H 52 V 16"
            stroke="#F2E206"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Wordmark */}
        <div className="flex items-baseline tracking-tight font-black">
          <span className={`text-white font-black ${isLarge ? "text-3xl" : "text-2xl"} tracking-wider`}>
            BIZ
          </span>
          <span className={`text-[#F2E206] font-black ${isLarge ? "text-3xl" : "text-2xl"} tracking-wider`}>
            LEAP
          </span>
        </div>
      </div>

      {/* Tagline */}
      <span className="text-[#F2E206] text-[8px] sm:text-[9.5px] font-semibold tracking-[0.32em] mt-0.5 ml-0.5 uppercase">
        Leap Beyond Limits
      </span>
    </div>
  );
};

export default BizleapLogo;
