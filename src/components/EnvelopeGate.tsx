import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Language, WeddingLocaleData } from '../data/weddingContent';
import { SilkPetalBackdrop } from './SilkPetalBackdrop';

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
    }, 1100);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #fff5f8 0%, #f8dce6 56%, #eec3d3 100%)',
          }}
        >
          <div className="paper-grain pointer-events-none absolute inset-0" />
          {/* Lush romantic ambient rose glows & extra falling petals on gate */}
          <div className="silk-orb silk-orb-1" />
          <div className="silk-orb silk-orb-2" />
          <SilkPetalBackdrop zIndexClass="z-40" petalCount={32} />

          {/* Side decorative real rose wreath accents behind the envelope on desktop */}
          <motion.div
            animate={opening ? { opacity: 0, scale: 1.05 } : { opacity: 0.42, scale: [1, 1.03, 1] }}
            transition={
              opening ? { duration: 0.55 } : { duration: 12, repeat: Infinity, ease: 'easeInOut' }
            }
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
          >
            <img
              src="./assets/images/rose-arch-real.png"
              alt=""
              aria-hidden="true"
              className="h-[108vh] w-auto max-w-none object-contain opacity-90"
            />
          </motion.div>

          {/* Language Switcher — centered clear of notch and top corner roses */}
          <div className="absolute top-10 sm:top-5 left-1/2 -translate-x-1/2 z-50">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLang();
              }}
              className="rounded-full border border-[#9c385e]/25 bg-[#fff9fb]/92 px-3.5 py-1 text-[11px] font-medium tracking-wider text-[#6e3449] shadow-sm backdrop-blur-md transition hover:bg-[#fff9fb] cursor-pointer"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>

          {/* 4 Corner Real Rose Sprays — proportioned cleanly inside rounded 390px phone bezel & desktop */}
          <motion.div
            animate={opening ? { opacity: 0 } : { opacity: 0.98 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed top-1 left-1 sm:top-0 sm:left-0 z-40 h-36 w-36 sm:h-64 sm:w-64 md:h-80 md:w-80"
          >
            <img
              src="./assets/images/rose-corner-real.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain object-left-top"
            />
          </motion.div>

          <motion.div
            animate={opening ? { opacity: 0 } : { opacity: 0.98 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed top-1 right-1 sm:top-0 sm:right-0 z-40 h-36 w-36 sm:h-64 sm:w-64 md:h-80 md:w-80"
          >
            <img
              src="./assets/images/rose-corner-real.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain object-left-top"
              style={{ transform: 'scaleX(-1)' }}
            />
          </motion.div>

          <motion.div
            animate={opening ? { opacity: 0 } : { opacity: 0.96 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed bottom-1 left-1 sm:bottom-0 sm:left-0 z-40 h-36 w-36 sm:h-60 sm:w-60 md:h-72 md:w-72"
          >
            <img
              src="./assets/images/rose-corner-real.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain object-left-top"
              style={{ transform: 'scaleY(-1)' }}
            />
          </motion.div>

          <motion.div
            animate={opening ? { opacity: 0 } : { opacity: 0.96 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed bottom-1 right-1 sm:bottom-0 sm:right-0 z-40 h-36 w-36 sm:h-60 sm:w-60 md:h-72 md:w-72"
          >
            <img
              src="./assets/images/rose-corner-real.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain object-left-top"
              style={{ transform: 'scale(-1, -1)' }}
            />
          </motion.div>

          {/* Full-Height Chic Satin Envelope */}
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
            className="relative z-30 h-full w-full max-w-[660px] sm:h-[82vh] sm:max-h-[760px] sm:w-[88vw] cursor-pointer overflow-hidden sm:rounded-[32px] sm:border sm:border-[#c88d9f]/45 sm:shadow-[0_38px_90px_-20px_rgba(116,36,64,0.34)]"
            style={{ perspective: '1600px' }}
          >
            {/* Subtle Gold-Rose Inner Inset Border */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 z-30 rounded-[24px] border border-[#d7a86e]/35" />

            {/* Inner Rising Card */}
            <motion.div
              animate={
                opening
                  ? { y: '-10%', scale: 1.03, opacity: 1 }
                  : { y: '8%', scale: 0.95, opacity: 0 }
              }
              transition={{ duration: 0.88, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-7 sm:inset-x-10 top-[14%] bottom-8 rounded-t-[26px] border border-[#d7a86e]/35 bg-[#fff9fb] shadow-2xl flex flex-col items-center justify-center text-center px-6"
            >
              <p className="text-[10px] tracking-[0.28em] text-[#8b5c6d] uppercase">
                {content.ourWeddingDay}
              </p>
              <p className="font-script mt-3 text-4xl sm:text-5xl text-[#9c385e]">
                {content.coupleFirst} {content.coupleConnector} {content.coupleSecond}
              </p>
              <p dir="ltr" className="font-serif mt-2 text-sm tracking-[0.24em] text-[#6e3449]">
                {content.dateFormatted}
              </p>
            </motion.div>

            {/* Bottom Pocket Folds */}
            <motion.div
              animate={opening ? { y: '108%', opacity: 0 } : { y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-10"
            >
              <svg viewBox="0 0 600 800" preserveAspectRatio="none" className="h-full w-full">
                <defs>
                  <linearGradient id="leftPocketLux" x1="0%" y1="0%" x2="100%" y2="60%">
                    <stop offset="0%" stopColor="#f7d5e1" />
                    <stop offset="100%" stopColor="#ebb8ca" />
                  </linearGradient>
                  <linearGradient id="rightPocketLux" x1="100%" y1="0%" x2="0%" y2="60%">
                    <stop offset="0%" stopColor="#f7d5e1" />
                    <stop offset="100%" stopColor="#eab5c8" />
                  </linearGradient>
                  <linearGradient id="bottomPocketLux" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#fbe2ea" />
                    <stop offset="55%" stopColor="#f4c7d6" />
                    <stop offset="100%" stopColor="#eab4c7" />
                  </linearGradient>
                  <filter id="luxCrease" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow
                      dx="0"
                      dy="-4"
                      stdDeviation="7"
                      floodColor="#7c2848"
                      floodOpacity="0.16"
                    />
                  </filter>
                </defs>
                <rect x="0" y="0" width="600" height="800" fill="#f9dde7" />
                <polygon points="0,260 300,440 0,800" fill="url(#leftPocketLux)" />
                <polygon points="600,260 300,440 600,800" fill="url(#rightPocketLux)" />
                <polygon
                  points="0,800 300,385 600,800"
                  fill="url(#bottomPocketLux)"
                  filter="url(#luxCrease)"
                />
                <polyline
                  points="0,800 300,385 600,800"
                  fill="none"
                  stroke="rgba(215, 168, 110, 0.45)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Top Satin Flap */}
            <motion.div
              style={{ transformOrigin: 'top center' }}
              animate={opening ? { rotateX: -168, opacity: 0.1 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.82, ease: [0.4, 0, 0.2, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%]"
            >
              <svg
                viewBox="0 0 600 480"
                preserveAspectRatio="none"
                className="h-full w-full envelope-crease-shadow"
              >
                <defs>
                  <linearGradient id="topFlapLux" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#fff3f7" />
                    <stop offset="65%" stopColor="#f6cddb" />
                    <stop offset="100%" stopColor="#ebb4c7" />
                  </linearGradient>
                </defs>
                <path d="M0,0 L600,0 L600,310 Q300,485 0,310 Z" fill="url(#topFlapLux)" />
                <path
                  d="M0,310 Q300,485 600,310"
                  fill="none"
                  stroke="rgba(215, 168, 110, 0.55)"
                  strokeWidth="1.4"
                />
              </svg>

              <div className="absolute inset-x-0 top-[24%] flex flex-col items-center justify-center px-6 text-center">
                <p className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.3em] text-[#8b5c6d] uppercase">
                  {guestName ? `${content.guestPrefix} ${guestName}` : content.ourWeddingDay}
                </p>
                <div
                  dir="ltr"
                  className="font-serif mt-3 flex items-center gap-4 text-[2.85rem] sm:text-[3.5rem] font-light tracking-[0.06em] text-[#8e2d52]"
                >
                  <span>{content.monogramLeft}</span>
                  <span className="h-10 w-px bg-gradient-to-b from-transparent via-[#c79862] to-transparent" />
                  <span>{content.monogramRight}</span>
                </div>
                <p className="mt-1.5 font-serif italic text-xs sm:text-sm text-[#7a4b5d]">
                  {content.coupleFirst} {content.coupleConnector} {content.coupleSecond}
                </p>
              </div>
            </motion.div>

            {/* Restored Original Sculpted Floral Wax Seal (No Hint Pill) */}
            <motion.div
              animate={
                opening
                  ? { scale: 1.2, opacity: 0, y: -56 }
                  : { scale: [1, 1.045, 1], opacity: 1, y: 0 }
              }
              transition={
                opening
                  ? { duration: 0.45, ease: 'easeOut' }
                  : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute left-1/2 top-[50%] z-30 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full border border-[#d7a86e]/55 bg-[#fff8fa]/35 p-1.5 shadow-[0_18px_40px_rgba(122,38,68,0.28)] backdrop-blur-[2px]">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-[#d7a86e]/40 flex items-center justify-center">
                  <img
                    src="./assets/images/wax-lily-seal.jpg"
                    alt="Floral Wax Seal"
                    className="h-full w-full object-cover scale-[1.48]"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0.88) 62%, rgba(0,0,0,0) 76%)',
                      maskImage:
                        'radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0.88) 62%, rgba(0,0,0,0) 76%)',
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
