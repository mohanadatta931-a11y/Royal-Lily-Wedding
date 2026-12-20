import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { WeddingLocaleData } from '../data/weddingContent';

interface CoupleGalleryProps {
  content: WeddingLocaleData;
}

export function CoupleGallery({ content }: CoupleGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const items = content.galleryItems;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  return (
    <>
      {/* FEATURED COUPLE PORTRAIT (Single Showcase Frame) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl px-6 sm:px-10 py-12 text-center"
      >
        <h2 className="font-script text-[2.85rem] sm:text-[3.35rem] leading-none text-[#8e3457]">
          {content.portraitTitle}
        </h2>
        <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
          {content.portraitSub}
        </p>

        <div className="relative mx-auto mt-8 max-w-[340px] sm:max-w-[390px]">
          {/* Subtle real rose accent peeking top-right */}
          <img
            src="./assets/images/rose-corner-real.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 -right-10 z-20 h-32 w-32 sm:h-40 sm:w-40 object-contain mix-blend-multiply"
            style={{
              transform: 'scaleX(-1)',
              maskImage: 'radial-gradient(ellipse 75% 75% at 22% 22%, black 42%, transparent 80%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 75% at 22% 22%, black 42%, transparent 80%)',
            }}
          />

          <div
            onClick={() => setLightboxIdx(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxIdx(0);
              }
            }}
            className="relative overflow-hidden rounded-t-[200px] rounded-b-[28px] border border-[#c88d9f]/35 bg-[#fff9fb] p-3 shadow-[0_24px_56px_-18px_rgba(124,42,70,0.22)] cursor-pointer transition-transform duration-500 hover:scale-[1.015]"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-t-[190px] rounded-b-[20px] bg-[#f7e7ed]">
              <img
                src="./assets/gallery/photo-1.jpg"
                alt={content.portraitCaption}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <p className="font-serif italic mt-4 text-base text-[#6e3449]">
            {content.portraitCaption}
          </p>
        </div>
      </motion.section>

      {/* 6-PHOTO COUPLE GALLERY */}
      <motion.section
        id="gallery"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-5xl px-6 sm:px-10 py-12"
      >
        <div className="text-center">
          <h2 className="font-script text-[2.85rem] sm:text-[3.35rem] leading-none text-[#8e3457]">
            {content.galleryTitle}
          </h2>
          <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
            {content.gallerySub}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative overflow-hidden rounded-2xl border border-[#c88d9f]/28 bg-[#fff9fb] p-2 shadow-[0_12px_28px_-14px_rgba(124,42,70,0.18)] transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#f7e7ed]">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-2 pb-1 text-center font-serif text-xs sm:text-sm text-[#5e2d3f] truncate">
                {item.caption}
              </p>
            </button>
          ))}
        </div>
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#231018]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLightboxIdx(null)}
              className="fixed top-5 end-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
              }}
              className="fixed start-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % items.length);
              }}
              className="fixed end-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full text-center"
            >
              <img
                src={items[lightboxIdx].src}
                alt={items[lightboxIdx].caption}
                className="mx-auto max-h-[78vh] w-auto rounded-2xl shadow-2xl object-contain"
              />
              <p className="mt-3 font-serif text-base text-[#fceef2]">
                {items[lightboxIdx].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
