import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { WeddingLocaleData } from '../data/weddingContent';

interface CoupleGalleryProps {
  content: WeddingLocaleData;
}

export function CoupleGallery({ content }: CoupleGalleryProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* SINGLE FEATURED COUPLE PORTRAIT */}
      <motion.section
        id="gallery"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl px-6 sm:px-10 py-14 text-center"
      >
        <h2 className="font-script text-[2.85rem] sm:text-[3.35rem] leading-none text-[#8e3457]">
          {content.portraitTitle}
        </h2>
        <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
          {content.portraitSub}
        </p>

        <div className="relative mx-auto mt-9 max-w-[330px] sm:max-w-[390px]">
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 z-20 h-32 w-32 sm:h-40 sm:w-40 object-contain"
            style={{ transform: 'scaleX(-1)' }}
          />
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -left-10 z-20 h-28 w-28 sm:h-36 sm:w-36 object-contain"
            style={{ transform: 'scaleY(-1)' }}
          />

          <div
            onClick={() => setOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOpen(true);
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

          <p className="font-serif italic mt-5 text-base text-[#6e3449]">
            {content.portraitCaption}
          </p>
        </div>
      </motion.section>

      <AnimatePresence>
        {open && (
          <motion.div
            key="portrait-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#231018]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="fixed top-5 end-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full text-center"
            >
              <img
                src="./assets/gallery/photo-1.jpg"
                alt={content.portraitCaption}
                className="mx-auto max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain"
              />
              <p className="mt-3 font-serif text-base text-[#fceef2]">
                {content.portraitCaption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
