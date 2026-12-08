import React, { useEffect, useState } from 'react';
import BizleapLogo from './BizleapLogo';

export const Preloader = ({ onReady }) => {
  const [progress, setProgress] = useState(18);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let mounted = true;
    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev < 88 ? prev + Math.ceil((90 - prev) * 0.25) : prev));
    }, 90);

    const finishLoading = () => {
      if (!mounted) return;
      clearInterval(progressTimer);
      setProgress(100);
      setTimeout(() => {
        if (!mounted) return;
        setFading(true);
        if (onReady) onReady();
        setTimeout(() => {
          if (mounted) setHidden(true);
        }, 420);
      }, 220);
    };

    const fontPromise = document.fonts
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))])
      : Promise.resolve();
    const minWait = new Promise((r) => setTimeout(r, 400));
    const loadPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => {
            window.addEventListener('load', r, { once: true });
            setTimeout(r, 1400);
          });

    Promise.all([fontPromise, minWait, loadPromise]).then(finishLoading);

    return () => {
      mounted = false;
      clearInterval(progressTimer);
    };
  }, [onReady]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center px-6 transition-opacity duration-500 will-change-[opacity] ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={fading}
    >
      {/* Subtle radial glow behind logo */}
      <div
        className="absolute w-72 h-72 rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F2E206 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="scale-110 sm:scale-125 animate-pulse">
          <BizleapLogo size="large" />
        </div>

        {/* Sleek progress bar */}
        <div className="w-48 sm:w-56 h-1 bg-zinc-800/90 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#F2E206] rounded-full transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
