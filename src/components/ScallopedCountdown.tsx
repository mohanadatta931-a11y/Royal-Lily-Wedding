import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { WeddingLocaleData } from '../data/weddingContent';

interface ScallopedCountdownProps {
  content: WeddingLocaleData;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function ScallopedCountdown({ content }: ScallopedCountdownProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(content.targetIso)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(getTimeRemaining(content.targetIso));
    }, 30000);
    return () => clearInterval(id);
  }, [content.targetIso]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="relative mx-auto w-full max-w-2xl px-5 sm:px-8 pt-6 pb-10 text-center"
    >
      {/* Scalloped Stationery Frame */}
      <div className="relative mx-auto px-6 py-11 sm:px-9 sm:py-12">
        <svg
          viewBox="0 0 380 230"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Decorative scalloped double-line medallion border */}
          <path
            d="M 28 32 Q 55 12 85 26 Q 120 6 155 24 Q 190 4 225 24 Q 260 6 295 26 Q 325 12 352 32
               Q 372 60 364 115 Q 372 170 352 198
               Q 325 218 295 204 Q 260 224 225 206 Q 190 226 155 206 Q 120 224 85 204 Q 55 218 28 198
               Q 8 170 16 115 Q 8 60 28 32 Z"
            fill="rgba(255, 248, 250, 0.5)"
            stroke="rgba(156, 56, 94, 0.35)"
            strokeWidth="1.2"
          />
          <path
            d="M 35 39 Q 60 21 88 33 Q 122 15 156 31 Q 190 13 224 31 Q 258 15 292 33 Q 320 21 345 39
               Q 362 65 356 115 Q 362 165 345 191
               Q 320 209 292 197 Q 258 215 224 199 Q 190 217 156 199 Q 122 215 88 197 Q 60 209 35 191
               Q 18 165 24 115 Q 18 65 35 39 Z"
            fill="none"
            stroke="rgba(156, 56, 94, 0.16)"
            strokeWidth="0.9"
          />
        </svg>

        <div className="relative z-10">
          <h2 className="font-script text-[2.65rem] leading-none text-[#8e3457]">
            {content.countdownTitle}
          </h2>
          <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
            {content.saveTheDate}
          </p>

          <div
            dir="ltr"
            className="mt-6 grid grid-cols-3 items-center divide-x divide-[#9c385e]/15"
          >
            <div className="px-2">
              <div className="font-serif text-[2.1rem] sm:text-[2.35rem] font-normal leading-none text-[#4f2131]">
                {remaining.days}
              </div>
              <div className="mt-2 text-[9px] tracking-[0.22em] text-[#8b5c6d] uppercase">
                {content.days}
              </div>
            </div>

            <div className="px-2">
              <div className="font-serif text-[2.1rem] sm:text-[2.35rem] font-normal leading-none text-[#4f2131]">
                {pad(remaining.hours)}
              </div>
              <div className="mt-2 text-[9px] tracking-[0.22em] text-[#8b5c6d] uppercase">
                {content.hours}
              </div>
            </div>

            <div className="px-2">
              <div className="font-serif text-[2.1rem] sm:text-[2.35rem] font-normal leading-none text-[#4f2131]">
                {pad(remaining.minutes)}
              </div>
              <div className="mt-2 text-[9px] tracking-[0.22em] text-[#8b5c6d] uppercase">
                {content.minutes}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hanging Lily Botanical Garland */}
      <div className="mt-3 flex justify-center">
        <img
          src="./assets/images/lily-garland-divider.jpg"
          alt=""
          className="h-24 w-full max-w-[380px] object-contain mix-blend-multiply brightness-[0.985] contrast-[1.04]"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 58% at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 76%)',
            maskImage:
              'radial-gradient(ellipse 68% 58% at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 76%)',
          }}
        />
      </div>
    </motion.section>
  );
}
