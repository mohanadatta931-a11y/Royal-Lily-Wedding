import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, CalendarPlus, Sparkles, Loader2 } from 'lucide-react';
import {
  SHEETS_CONFIG,
  downloadWeddingIcs,
  type WeddingLocaleData,
} from '../data/weddingContent';

interface RsvpFormProps {
  content: WeddingLocaleData;
  initialGuest?: string;
}

async function postToSheets(payload: Record<string, unknown>): Promise<void> {
  if (!SHEETS_CONFIG.endpoint) {
    throw new Error('Google Sheets endpoint is not configured.');
  }
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(SHEETS_CONFIG.endpoint, {
      method: 'POST',
      // text/plain avoids CORS preflight on Google Apps Script web apps
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json().catch(() => ({ ok: true }));
    if (data && data.ok === false) {
      throw new Error(data.error || 'Submission rejected');
    }
  } finally {
    window.clearTimeout(timer);
  }
}

export function RsvpForm({ content, initialGuest = '' }: RsvpFormProps) {
  const [fullName, setFullName] = useState(initialGuest);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [partySizeIdx, setPartySizeIdx] = useState(0);
  const [wishMessage, setWishMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const guestCount = attending === 'yes' ? partySizeIdx + 1 : 0;
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';

  const whatsappUrl = (() => {
    const phone = SHEETS_CONFIG.whatsappFallback.replace(/\D/g, '');
    if (!phone) return '';
    const trimmedName = fullName.trim() || 'Guest';
    const text =
      attending === 'yes'
        ? `Hello! This is ${trimmedName}. I'll happily attend ${content.coupleFirst} & ${content.coupleSecond}'s wedding (${guestCount} guest${guestCount > 1 ? 's' : ''}).${wishMessage.trim() ? `\n\n${wishMessage.trim()}` : ''}`
        : `Hello! This is ${trimmedName}. Sadly I can't attend ${content.coupleFirst} & ${content.coupleSecond}'s wedding.${wishMessage.trim() ? `\n\n${wishMessage.trim()}` : ''}`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  })();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedWish = wishMessage.trim();
    if (!trimmedName || sending) return;

    setSending(true);
    setErrorMsg('');

    try {
      await postToSheets({
        type: 'rsvp',
        name: trimmedName.slice(0, 80),
        attendance: attending === 'yes' ? 'attending' : 'declined',
        guests: guestCount,
        message: trimmedWish.slice(0, 500),
        page: pageUrl,
      });

      // Mirror wish to the Wishes tab when included
      if (trimmedWish.length >= 2) {
        postToSheets({
          type: 'wish',
          name: trimmedName.slice(0, 60),
          message: trimmedWish.slice(0, 400),
          page: pageUrl,
        }).catch(() => {
          /* Main RSVP row already recorded the message */
        });
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(content.sendErrorPrefix);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative mx-auto w-full max-w-2xl px-5 sm:px-8 pt-12 pb-16 text-center"
    >
      {/* Delicate Stationery Emblem */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="flex flex-col items-center"
      >
        <svg
          width="48"
          height="54"
          viewBox="0 0 64 72"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-85"
        >
          <path
            d="M20 10 C20 6, 44 6, 44 10 L43 34 L21 34 Z"
            stroke="#9c385e"
            strokeWidth="1.4"
            fill="rgba(244, 198, 213, 0.35)"
          />
          <line x1="26" y1="10" x2="26" y2="34" stroke="#9c385e" strokeWidth="1" opacity="0.55" />
          <line x1="32" y1="8" x2="32" y2="34" stroke="#9c385e" strokeWidth="1" opacity="0.55" />
          <line x1="38" y1="10" x2="38" y2="34" stroke="#9c385e" strokeWidth="1" opacity="0.55" />
          <path
            d="M16 35 L48 35 L50 41 L14 41 Z"
            fill="rgba(215, 168, 110, 0.28)"
            stroke="#9c385e"
            strokeWidth="1.4"
          />
          <line x1="19" y1="41" x2="17" y2="63" stroke="#9c385e" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="45" y1="41" x2="47" y2="63" stroke="#9c385e" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="24" y1="41" x2="23" y2="57" stroke="#9c385e" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
          <line x1="40" y1="41" x2="41" y2="57" stroke="#9c385e" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
        </svg>

        <h2 className="font-serif text-[2rem] sm:text-[2.3rem] font-normal tracking-[0.26em] text-[#7c324e] uppercase">
          {content.rsvpHeading}
        </h2>
        <p className="mt-2 text-[10px] tracking-[0.22em] text-[#8b5c6d] uppercase">
          {content.rsvpDeadline}
        </p>
      </motion.div>

      {!submitted ? (
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mx-auto mt-9 max-w-xl rounded-3xl border border-[#9c385e]/15 bg-[#fff9fb]/72 px-6 py-8 sm:px-10 sm:py-9 text-start shadow-[0_12px_36px_rgba(156,56,94,0.06)] backdrop-blur-sm space-y-7"
        >
          {/* 1. Full Name */}
          <div>
            <label className="block text-[10px] font-medium tracking-[0.2em] text-[#8b5c6d] uppercase">
              {content.fullNameLabel}
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={content.fullNamePlaceholder}
              className="stationery-input"
            />
          </div>

          {/* 2. Will you be joining us? */}
          <div>
            <label className="mb-3 block text-[10px] font-medium tracking-[0.2em] text-[#8b5c6d] uppercase">
              {content.attendingLabel}
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-full border px-4 py-2.5 text-xs font-medium transition cursor-pointer ${
                  attending === 'yes'
                    ? 'border-[#9c385e] bg-[#9c385e] text-[#fff8fa] shadow-sm'
                    : 'border-[#9c385e]/25 bg-[#fff8fa]/75 text-[#6e3449] hover:border-[#9c385e]/55'
                }`}
              >
                {content.yesAttend}
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-full border px-4 py-2.5 text-xs font-medium transition cursor-pointer ${
                  attending === 'no'
                    ? 'border-[#6e3449] bg-[#6e3449] text-[#fff8fa] shadow-sm'
                    : 'border-[#9c385e]/25 bg-[#fff8fa]/75 text-[#6e3449] hover:border-[#9c385e]/55'
                }`}
              >
                {content.noAttend}
              </button>
            </div>
          </div>

          {/* 3. Party Size */}
          {attending === 'yes' && (
            <div>
              <label className="block text-[10px] font-medium tracking-[0.2em] text-[#8b5c6d] uppercase">
                {content.partySizeLabel}
              </label>
              <select
                value={partySizeIdx}
                onChange={(e) => setPartySizeIdx(Number(e.target.value))}
                className="stationery-input cursor-pointer bg-transparent"
              >
                {content.partySizeOptions.map((opt, idx) => (
                  <option key={opt} value={idx} className="bg-[#fceef2] text-[#4f2131]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 4. Congratulations Message for the Couple */}
          <div>
            <label className="block text-[10px] font-medium tracking-[0.2em] text-[#8b5c6d] uppercase">
              {content.wishLabel}
            </label>
            <textarea
              rows={3}
              maxLength={500}
              value={wishMessage}
              onChange={(e) => setWishMessage(e.target.value)}
              placeholder={content.wishPlaceholder}
              className="stationery-input resize-none"
            />
          </div>

          {errorMsg && (
            <div className="rounded-2xl border border-[#9c385e]/25 bg-[#fceef2]/85 p-3.5 text-center text-xs text-[#7c324e]">
              <p>{errorMsg}</p>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-semibold underline hover:text-[#9c385e]"
                >
                  {content.sendWhatsappFallback}
                </a>
              )}
            </div>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={sending}
              className="pill-btn-rose inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[11px] font-semibold tracking-[0.24em] uppercase cursor-pointer disabled:opacity-70"
            >
              {sending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {sending ? content.sendingConfirmation : content.sendConfirmation}
            </button>
          </div>
        </motion.form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mt-8 max-w-lg rounded-3xl border border-[#9c385e]/20 bg-[#fff9fb]/85 p-7 text-center shadow-[0_14px_40px_rgba(156,56,94,0.1)]"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#9c385e]/12 text-[#9c385e]">
            {attending === 'yes' ? <Sparkles className="h-5 w-5" /> : <Check className="h-5 w-5" />}
          </div>
          <p className="text-[10px] font-semibold tracking-[0.25em] text-[#9c385e] uppercase">
            {content.confirmationBadge}
          </p>
          <h3 className="font-script mt-2 text-3xl text-[#4f2131]">
            {attending === 'yes'
              ? content.confirmationAttendingTitle
              : content.confirmationDeclineTitle}
          </h3>
          <p className="mt-2 font-serif text-base text-[#6e3449]">
            {fullName} {attending === 'yes' ? `· ${content.partySizeOptions[partySizeIdx]}` : ''}
          </p>
          {wishMessage.trim() && (
            <p className="mt-3 rounded-2xl bg-[#fceef2]/75 px-4 py-3 font-serif italic text-sm text-[#5e2d3f]">
              “{wishMessage.trim()}”
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-[#8b5c6d]">
            {content.confirmationNote}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {attending === 'yes' && (
              <button
                type="button"
                onClick={() =>
                  downloadWeddingIcs(
                    `${content.coupleFirst} & ${content.coupleSecond}`,
                    content.venueName
                  )
                }
                className="pill-btn-rose inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase cursor-pointer"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                {content.downloadCalendarPass}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-full border border-[#9c385e]/30 px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#6e3449] uppercase transition hover:bg-[#9c385e]/5 cursor-pointer"
            >
              {content.editResponse}
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
