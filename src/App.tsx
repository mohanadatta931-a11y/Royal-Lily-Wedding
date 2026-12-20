import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, CalendarPlus, Music, VolumeX } from 'lucide-react';
import {
  WEDDING_CONTENT,
  downloadWeddingIcs,
  type Language,
} from './data/weddingContent';
import { EnvelopeGate } from './components/EnvelopeGate';
import { ScallopedCountdown } from './components/ScallopedCountdown';
import { CoupleGallery } from './components/CoupleGallery';
import { RsvpForm } from './components/RsvpForm';
import { SilkPetalBackdrop } from './components/SilkPetalBackdrop';

function getInitialGuest(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get('guest')?.trim() || '';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [gateOpen, setGateOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [guestName] = useState<string>(getInitialGuest);

  const content = WEDDING_CONTENT[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    const audio = new Audio('./assets/audio/wedding-sound.mp3');
    audio.loop = true;
    audio.volume = 0.48;
    audio.preload = 'auto';
    audioRef.current = audio;

    const wantsAutoplay =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('autoplay') === '1';
    if (wantsAutoplay) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleOpenEnvelope = () => {
    setGateOpen(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="paper-canvas relative min-h-screen w-full text-[#4f2131]">
      <div className="paper-grain pointer-events-none fixed inset-0 z-0 opacity-75" />
      <SilkPetalBackdrop zIndexClass="z-0" />

      <EnvelopeGate
        isOpen={gateOpen}
        onOpen={handleOpenEnvelope}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        content={content}
        guestName={guestName}
      />

      {/* Minimal Floating Language Switcher */}
      <button
        type="button"
        onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        className="fixed top-10 sm:top-5 left-1/2 -translate-x-1/2 z-40 rounded-full border border-[#9c385e]/25 bg-[#fff8fa]/90 px-4 py-1 text-[11px] font-medium tracking-wider text-[#6e3449] shadow-sm backdrop-blur-md transition hover:bg-[#fff8fa] cursor-pointer"
      >
        {lang === 'en' ? 'العربية' : 'English'}
      </button>

      <main className="relative z-10 w-full pb-20">
        {/* HERO — Large Real Pink & White Rose Wreath (Exact 3:4 aspect so text sits cleanly inside wreath on 390px frame & desktop) */}
        <section className="relative flex min-h-[96svh] w-full flex-col items-center justify-center overflow-hidden px-2 sm:px-8 py-14 text-center">
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 sm:top-0 sm:left-0 h-32 w-32 sm:h-64 sm:w-64 lg:h-80 lg:w-80 object-contain object-left-top"
          />
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-1 sm:top-0 sm:right-0 h-32 w-32 sm:h-64 sm:w-64 lg:h-80 lg:w-80 object-contain object-left-top"
            style={{ transform: 'scaleX(-1)' }}
          />
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1 sm:bottom-0 sm:left-0 h-32 w-32 sm:h-56 sm:w-56 lg:h-72 lg:w-72 object-contain object-left-top"
            style={{ transform: 'scaleY(-1)' }}
          />
          <img
            src="./assets/images/rose-corner-real.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 right-1 sm:bottom-0 sm:right-0 h-32 w-32 sm:h-56 sm:w-56 lg:h-72 lg:w-72 object-contain object-left-top"
            style={{ transform: 'scale(-1, -1)' }}
          />

          {/* Exact 3:4 aspect ratio locks wreath proportions around centered typography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={gateOpen ? { opacity: 1, scale: 1 } : { opacity: 0.96, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-[94vw] max-w-[380px] sm:max-w-[560px] lg:max-w-[680px] aspect-[3/4] flex-col items-center justify-center px-14 py-16 sm:px-24 sm:py-24"
          >
            <img
              src="./assets/images/rose-arch-real.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />

            <div className="relative z-10 flex max-w-[180px] sm:max-w-[270px] lg:max-w-[320px] flex-col items-center">
              <p className="text-[8px] sm:text-[10px] font-medium tracking-[0.22em] text-[#8b5c6d] uppercase">
                {content.ourWeddingDay}
              </p>

              <h1 className="font-script mt-2 text-[2.3rem] sm:text-[3.75rem] lg:text-[4.4rem] leading-[1.06] text-[#9c385e]">
                <span className="block">{content.coupleFirst}</span>
                <span className="font-serif my-0.5 block text-lg sm:text-3xl italic text-[#a85573]">
                  {content.coupleConnector}
                </span>
                <span className="block">{content.coupleSecond}</span>
              </h1>

              <p
                dir="ltr"
                className="font-serif mt-2.5 sm:mt-4 text-xs sm:text-xl tracking-[0.2em] text-[#4f2131]"
              >
                {content.dateFormatted}
              </p>
              <p className="mt-0.5 text-[8px] sm:text-[10px] font-medium tracking-[0.2em] text-[#8b5c6d] uppercase">
                {content.venueShort}
              </p>

              <div className="my-2 sm:my-3 h-px w-10 sm:w-12 bg-[#9c385e]/30" />

              <p className="max-w-[165px] sm:max-w-[245px] text-[7.5px] sm:text-[9.5px] leading-[1.65] tracking-[0.1em] text-[#6e3449] uppercase">
                {content.heroRequest}
              </p>

              <button
                type="button"
                onClick={() => scrollToSection('rsvp')}
                className="pill-btn-rose mt-3 sm:mt-4 rounded-full px-4 py-2 sm:px-7 sm:py-3 text-[8.5px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase cursor-pointer"
              >
                {content.confirmCta}
              </button>

              <button
                type="button"
                aria-label={isRtl ? 'التمرير للأسفل' : 'Scroll down'}
                onClick={() => scrollToSection('countdown')}
                className="animate-float-slow mt-2 sm:mt-3 text-[#9c385e]/70 transition hover:text-[#9c385e] cursor-pointer"
              >
                <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </motion.div>
        </section>

        <div id="countdown">
          <ScallopedCountdown content={content} />
        </div>

        {/* DETAILS */}
        <motion.section
          id="details"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl px-6 sm:px-10 py-10 text-center"
        >
          <h2 className="font-script text-[2.85rem] sm:text-[3.35rem] leading-none text-[#8e3457]">
            {content.detailsTitle}
          </h2>
          <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
            {content.whenAndWhere}
          </p>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <img
                src="./assets/images/royal-hawaiian-vignette.jpg"
                alt={content.venueName}
                className="mx-auto h-auto w-full max-w-[420px] object-contain"
                style={{
                  mixBlendMode: 'multiply',
                  WebkitMaskImage:
                    'radial-gradient(ellipse at center, rgba(0,0,0,1) 54%, rgba(0,0,0,0) 86%)',
                  maskImage:
                    'radial-gradient(ellipse at center, rgba(0,0,0,1) 54%, rgba(0,0,0,0) 86%)',
                }}
              />
            </div>

            <div className="lg:col-span-6 lg:text-start">
              <h3 className="font-script text-[2.35rem] sm:text-[2.7rem] leading-tight text-[#4f2131]">
                {content.venueName}
              </h3>
              <p className="font-serif mt-1 text-base sm:text-lg text-[#6e3449]">
                {content.venueSub}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-6 max-w-sm mx-auto lg:mx-0">
                <div>
                  <p className="text-[9.5px] tracking-[0.25em] text-[#8b5c6d] uppercase">
                    {content.atLabel}
                  </p>
                  <p className="font-serif mt-0.5 text-xl text-[#4f2131]">
                    {content.ceremonyTime}
                  </p>
                </div>
                <div>
                  <p className="text-[9.5px] tracking-[0.25em] text-[#8b5c6d] uppercase">
                    {content.dressCodeLabel}
                  </p>
                  <p className="font-serif mt-0.5 text-xl text-[#4f2131]">
                    {content.dressCodeValue}
                  </p>
                </div>
              </div>

              <div className="my-7 flex items-center justify-center lg:justify-start gap-3 text-[#c1768e]/75">
                <span className="h-px w-10 bg-[#9c385e]/20" />
                <span className="text-xs">✿</span>
                <span className="text-sm text-[#9c385e]">❀</span>
                <span className="text-xs">✿</span>
                <span className="h-px w-10 bg-[#9c385e]/20" />
              </div>

              <div className="mx-auto lg:mx-0 flex max-w-[300px] sm:max-w-md flex-col sm:flex-row gap-3">
                <a
                  href={content.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn-rose inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-[10.5px] font-semibold tracking-[0.18em] uppercase"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {content.viewOnMap}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    downloadWeddingIcs(
                      `${content.coupleFirst} & ${content.coupleSecond}`,
                      content.venueName
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#9c385e]/30 bg-[#fff9fb]/70 px-6 py-3 text-[10.5px] font-semibold tracking-[0.16em] text-[#6e3449] uppercase transition hover:bg-[#fff9fb] cursor-pointer"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#9c385e]" />
                  {content.addToCalendar}
                </button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SCHEDULE */}
        <motion.section
          id="itinerary"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl px-6 sm:px-10 py-12"
        >
          <div className="text-center">
            <h2 className="font-script text-[2.85rem] sm:text-[3.35rem] leading-none text-[#8e3457]">
              {content.itineraryTitle}
            </h2>
            <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#8b5c6d] uppercase">
              {content.itinerarySub}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {content.itineraryItems.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col border-b border-[#9c385e]/12 py-4 transition-colors hover:bg-[#fff9fb]/40 px-3 rounded-lg"
              >
                <span className="font-serif text-lg font-medium text-[#9c385e]">
                  {item.time}
                </span>
                <span className="font-serif mt-0.5 text-[1.05rem] text-[#5e2d3f]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* SINGLE COUPLE PHOTO */}
        <CoupleGallery content={content} />

        {/* RSVP */}
        <RsvpForm content={content} initialGuest={guestName} />

        {/* SIMPLE FOOTER WITH FULL NAMES */}
        <footer className="mx-auto max-w-3xl px-6 pt-2 pb-12 text-center">
          <div className="mx-auto mb-5 h-px w-20 bg-[#9c385e]/20" />
          <p className="font-script text-[2.2rem] sm:text-[2.6rem] leading-snug text-[#9c385e]">
            {content.coupleFirst} {content.coupleConnector} {content.coupleSecond}
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.18em] text-[#8b5c6d] uppercase">
            {content.footerSubline}
          </p>
        </footer>
      </main>

      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? content.audioOffLabel : content.audioOnLabel}
        title={isPlaying ? content.audioOffLabel : content.audioOnLabel}
        className="fixed bottom-5 end-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#fff8fa]/70 bg-[#ba6d86] text-[#fff8fa] shadow-[0_10px_24px_rgba(140,45,82,0.34)] transition hover:scale-105 hover:bg-[#9c385e] cursor-pointer"
      >
        {isPlaying ? <Music className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </div>
  );
}
