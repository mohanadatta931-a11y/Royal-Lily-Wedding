import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Language, WeddingLocaleData } from '../data/weddingContent';

interface EnvelopeGateProps {
  isOpen: boolean;
  onOpen: () => void;
  lang: Language;
  onToggleLang: () => void;
  content: WeddingLocaleData;
  guestName?: string;
}

export function EnvelopeGate({
  isOpen,
  onOpen,
  lang,
  onToggleLang,
  content,
  guestName,
}: EnvelopeGateProps) {
  const [opening, setOpening] = useState(false);

  const handleUnseal = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
          style={{
            background: 'radial-gradient(circle at 50% 35%, #fbe3eb 0%, #f4c6d5 58%, #ebb5c7 100%)',
          }}
        >
          {/* Paper texture overlay */}
          <div className="paper-grain pointer-events-none absolute inset-0" />

          {/* Language Switcher on Gate */}
          <div className="absolute top-4 end-4 z-30">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLang();
              }}
              className="rounded-full border border-[#9c385e]/25 bg-[#fff8fa]/75 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#6e3449] backdrop-blur-md transition hover:bg-[#fff8fa]"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>

          {/* Full-Bleed Envelope Architecture */}
          <div
            role="button"
            tabIndex={0}
            aria-label={content.envelopeTapHint}
            onClick={handleUnseal}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleUnseal();
              }
            }}
            className="relative h-full w-full cursor-pointer overflow-hidden"
            style={{ perspective: '1600px' }}
          >
            {/* Inner Invitation Card Glimpse Rising When Opening */}
            <motion.div
              animate={
                opening
                  ? { y: '-8%', scale: 1.02, opacity: 1 }
                  : { y: '8%', scale: 0.96, opacity: 0 }
              }
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-6 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-xl top-[16%] bottom-10 rounded-t-2xl bg-[#fceef2] shadow-xl flex flex-col items-center justify-center text-center px-6"
            >
              <p className="text-[10px] tracking-[0.28em] text-[#8b5c6d] uppercase">
                {content.ourWeddingDay}
              </p>
              <p className="font-script mt-3 text-4xl text-[#9c385e]">
                {content.coupleFirst} &amp; {content.coupleSecond}
              </p>
              <p className="font-serif mt-2 text-xs tracking-[0.22em] text-[#6e3449]">
                {content.dateFormatted}
              </p>
            </motion.div>

            {/* Bottom Pocket Flaps (Left, Right, Bottom Triangular Overlap) */}
            <motion.div
              animate={opening ? { y: '105%', opacity: 0 } : { y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-10"
            >
              <svg
                viewBox="0 0 500 900"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="leftFlap" x1="0%" y1="0%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#f3c4d3" />
                    <stop offset="100%" stopColor="#eab3c5" />
                  </linearGradient>
                  <linearGradient id="rightFlap" x1="100%" y1="0%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#f3c4d3" />
                    <stop offset="100%" stopColor="#ebb6c8" />
                  </linearGradient>
                  <linearGradient id="bottomFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#f7cfdc" />
                    <stop offset="100%" stopColor="#eeb8ca" />
                  </linearGradient>
                  <filter id="creaseShadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="-3" stdDeviation="6" floodColor="#7c2848" floodOpacity="0.16" />
                  </filter>
                </defs>

                {/* Left side fold */}
                <polygon points="0,335 250,490 0,900" fill="url(#leftFlap)" />
                {/* Right side fold */}
                <polygon points="500,335 250,490 500,900" fill="url(#rightFlap)" />
                {/* Bottom overlapping pocket */}
                <polygon
                  points="0,900 250,455 500,900"
                  fill="url(#bottomFlap)"
                  filter="url(#creaseShadow)"
                />
                {/* Crisp subtle gold/rose seam highlights */}
                <polyline
                  points="0,900 250,455 500,900"
                  fill="none"
                  stroke="rgba(166, 58, 100, 0.14)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Top Envelope Triangular Flap (3D Rotate Open on Click) */}
            <motion.div
              style={{ transformOrigin: 'top center' }}
              animate={
                opening
                  ? { rotateX: -165, opacity: 0.15 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.78, ease: [0.4, 0, 0.2, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[55%]"
            >
              <svg
                viewBox="0 0 500 500"
                preserveAspectRatio="none"
                className="h-full w-full envelope-crease-shadow"
              >
                <defs>
                  <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#f8d2df" />
                    <stop offset="75%" stopColor="#f3c2d2" />
                    <stop offset="100%" stopColor="#eab0c4" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L500,0 L500,332 Q250,515 0,332 Z"
                  fill="url(#topFlapGrad)"
                />
                <path
                  d="M0,332 Q250,515 500,332"
                  fill="none"
                  stroke="rgba(156, 56, 94, 0.18)"
                  strokeWidth="1.4"
                />
              </svg>

              {/* Monogram M | S */}
              <div className="absolute inset-x-0 top-[26%] flex flex-col items-center justify-center px-6 text-center">
                {guestName && (
                  <p className="mb-3 text-[11px] tracking-[0.22em] text-[#7e3b53] uppercase">
                    {content.guestPrefix} <span className="font-semibold">{guestName}</span>
                  </p>
                )}
                <div
                  dir="ltr"
                  className="font-serif flex items-center gap-4 text-[2.6rem] sm:text-[3.1rem] font-light tracking-[0.06em] text-[#9c385e]"
                >
                  <span>{content.monogramLeft}</span>
                  <span className="h-9 w-px bg-[#9c385e]/45" />
                  <span>{content.monogramRight}</span>
                </div>
              </div>
            </motion.div>

            {/* Center 3D Sculpted Hibiscus Lily Wax Seal */}
            <motion.div
              animate={
                opening
                  ? { scale: 1.18, opacity: 0, y: -60 }
                  : { scale: [1, 1.045, 1], opacity: 1, y: 0 }
              }
              transition={
                opening
                  ? { duration: 0.45, ease: 'easeOut' }
                  : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute left-1/2 top-[48%] z-30 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className="relative h-32 w-32 sm:h-36 sm:w-36 flex items-center justify-center drop-shadow-[0_14px_26px_rgba(122,38,68,0.28)]">
                <img
                  src="./assets/images/wax-lily-seal.jpg"
                  alt="Floral Wax Seal"
                  className="h-full w-full object-cover scale-125"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(circle, rgba(0,0,0,1) 44%, rgba(0,0,0,0.85) 54%, rgba(0,0,0,0) 68%)',
                    maskImage:
                      'radial-gradient(circle, rgba(0,0,0,1) 44%, rgba(0,0,0,0.85) 54%, rgba(0,0,0,0) 68%)',
                  }}
                />
              </div>

              <span className="mt-5 rounded-full bg-[#fff8fa]/70 px-4 py-1.5 text-center text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-[#7c3750] uppercase backdrop-blur-sm whitespace-nowrap">
                {content.envelopeTapHint}
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
