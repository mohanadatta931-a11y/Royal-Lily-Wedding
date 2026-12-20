export type Language = 'en' | 'ar';

/* ============================================================================
   GOOGLE SHEETS RSVP CONFIG
   Deploy `docs/apps-script.gs` in the client's Google Sheet and paste the
   Web App `/exec` URL below so every guest response & wish logs directly
   into their Google Sheet.
   ============================================================================ */
export const SHEETS_CONFIG = {
  endpoint:
    'https://script.google.com/macros/s/AKfycby0WDlD145JNX417l90FEKQhkdEKKecH9Y1zthCZBdHQgAGLlMEBA7cLswkO7A9nopz/exec',
  whatsappFallback: '201018234152',
};

export interface ItineraryItem {
  time: string;
  title: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
}

export interface WeddingLocaleData {
  monogramLeft: string;
  monogramRight: string;
  envelopeTapHint: string;
  guestPrefix: string;
  ourWeddingDay: string;
  coupleFirst: string;
  coupleSecond: string;
  coupleConnector: string;
  dateFormatted: string;
  targetIso: string;
  venueShort: string;
  heroRequest: string;
  confirmCta: string;
  countdownTitle: string;
  saveTheDate: string;
  days: string;
  hours: string;
  minutes: string;
  detailsTitle: string;
  whenAndWhere: string;
  venueName: string;
  venueSub: string;
  atLabel: string;
  ceremonyTime: string;
  dressCodeLabel: string;
  dressCodeValue: string;
  viewOnMap: string;
  addToCalendar: string;
  mapUrl: string;
  itineraryTitle: string;
  itinerarySub: string;
  itineraryItems: ItineraryItem[];
  portraitTitle: string;
  portraitSub: string;
  portraitCaption: string;
  galleryTitle: string;
  gallerySub: string;
  galleryItems: GalleryItem[];
  rsvpHeading: string;
  rsvpDeadline: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  attendingLabel: string;
  yesAttend: string;
  noAttend: string;
  partySizeLabel: string;
  partySizeOptions: string[];
  wishLabel: string;
  wishPlaceholder: string;
  sendConfirmation: string;
  sendingConfirmation: string;
  sendErrorPrefix: string;
  sendWhatsappFallback: string;
  confirmationBadge: string;
  confirmationAttendingTitle: string;
  confirmationDeclineTitle: string;
  confirmationNote: string;
  downloadCalendarPass: string;
  editResponse: string;
  footerSubline: string;
  audioOnLabel: string;
  audioOffLabel: string;
}

export const WEDDING_CONTENT: Record<Language, WeddingLocaleData> = {
  en: {
    monogramLeft: 'M',
    monogramRight: 'S',
    envelopeTapHint: 'Tap the flower seal to open',
    guestPrefix: 'Prepared with love for',
    ourWeddingDay: 'OUR WEDDING DAY',
    coupleFirst: 'Mateo',
    coupleSecond: 'Sophia',
    coupleConnector: '&',
    dateFormatted: '2 . 7 . 2027',
    targetIso: '2027-07-02T17:00:00',
    venueShort: 'THE ROYAL HAWAIIAN',
    heroRequest:
      'WE REQUEST THE HONOUR OF YOUR PRESENCE AS WE CELEBRATE THE BEGINNING OF OUR FOREVER',
    confirmCta: 'CONFIRM YOUR ATTENDANCE',
    countdownTitle: 'Countdown',
    saveTheDate: 'SAVE THE DATE',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    detailsTitle: 'The Details',
    whenAndWhere: 'WHEN AND WHERE',
    venueName: 'The Royal Hawaiian',
    venueSub: 'The Oceanfront Lawn · Waikiki',
    atLabel: 'AT',
    ceremonyTime: '5:00 PM',
    dressCodeLabel: 'DRESS CODE',
    dressCodeValue: 'Formal',
    viewOnMap: 'VIEW ON MAP',
    addToCalendar: 'ADD TO CALENDAR',
    mapUrl: 'https://maps.google.com/?q=The+Royal+Hawaiian+Waikiki',
    itineraryTitle: 'Wedding Schedule',
    itinerarySub: 'OUR EVENING TIMELINE',
    itineraryItems: [
      { time: '5:00 PM', title: 'Guests Arrival' },
      { time: '6:00 PM', title: 'Wedding Ceremony' },
      { time: '7:30 PM', title: 'Dinner Reception' },
      { time: '9:00 PM', title: 'Celebration & First Dance' },
    ],
    portraitTitle: 'Together Forever',
    portraitSub: 'A FAVORITE MOMENT',
    portraitCaption: 'Every chapter led us right here.',
    galleryTitle: 'Our Memories',
    gallerySub: 'MOMENTS WE CHERISH',
    galleryItems: [
      { src: './assets/gallery/photo-1.jpg', caption: 'By the quiet sea' },
      { src: './assets/gallery/photo-2.jpg', caption: 'Hand in hand' },
      { src: './assets/gallery/photo-3.jpg', caption: 'Morning coffee laughter' },
      { src: './assets/gallery/photo-4.jpg', caption: 'Winter nights together' },
      { src: './assets/gallery/photo-5.jpg', caption: 'Evening smiles' },
      { src: './assets/gallery/photo-6.jpg', caption: 'Under the blue sky' },
    ],
    rsvpHeading: 'R S V P',
    rsvpDeadline: 'KINDLY RESPOND BY JUNE 20, 2027',
    fullNameLabel: 'FULL NAME *',
    fullNamePlaceholder: 'Your full name',
    attendingLabel: 'WILL YOU BE JOINING US? *',
    yesAttend: "Yes, I'll be there",
    noAttend: "Can't make it",
    partySizeLabel: 'PARTY SIZE',
    partySizeOptions: ['1 Guest (Just me)', '2 Guests', '3 Guests', '4 Guests'],
    wishLabel: 'CONGRATULATIONS MESSAGE FOR THE COUPLE (OPTIONAL)',
    wishPlaceholder: 'Write a warm blessing or wish for the bride & groom...',
    sendConfirmation: 'SEND CONFIRMATION',
    sendingConfirmation: 'SAVING YOUR RESPONSE...',
    sendErrorPrefix: 'Could not save automatically. Please try again or use WhatsApp.',
    sendWhatsappFallback: 'Send via WhatsApp',
    confirmationBadge: 'INVITATION CONFIRMED',
    confirmationAttendingTitle: "We can't wait to celebrate with you",
    confirmationDeclineTitle: 'Thank you for letting us know',
    confirmationNote: 'Your RSVP and message have been recorded in our guest list.',
    downloadCalendarPass: 'Save Date (.ics)',
    editResponse: 'Update response',
    footerSubline: '2 . 7 . 2027 · Thank you for celebrating with us',
    audioOnLabel: 'Music On',
    audioOffLabel: 'Music Off',
  },
  ar: {
    monogramLeft: 'م',
    monogramRight: 'س',
    envelopeTapHint: 'اضغط على ختم الزهرة لفتح الدعوة',
    guestPrefix: 'دعوة خاصة بكل حب إلى',
    ourWeddingDay: 'يوم زفافنا',
    coupleFirst: 'ماثيو',
    coupleSecond: 'صوفيا',
    coupleConnector: 'و',
    dateFormatted: '٢ \u2002·\u2002 ٧ \u2002·\u2002 ٢٠٢٧',
    targetIso: '2027-07-02T17:00:00',
    venueShort: 'ذا رويال هاوايان',
    heroRequest: 'نتشرف بدعوتكم لحضور حفل زفافنا ومشاركتنا فرحة بداية حياتنا معاً للأبد',
    confirmCta: 'تأكيد الحضور',
    countdownTitle: 'العد التنازلي',
    saveTheDate: 'احفظوا هذا التاريخ',
    days: 'يوم',
    hours: 'ساعة',
    minutes: 'دقيقة',
    detailsTitle: 'تفاصيل الحفل',
    whenAndWhere: 'الزمان والمكان',
    venueName: 'فندق ذا رويال هاوايان',
    venueSub: 'حديقة الشاطئ المفتوحة · وايكيكي',
    atLabel: 'في تمام الساعة',
    ceremonyTime: '٥:٠٠ مساءً',
    dressCodeLabel: 'الزي الرسمي',
    dressCodeValue: 'ملابس رسمية أنيقة',
    viewOnMap: 'عرض الموقع على الخريطة',
    addToCalendar: 'إضافة إلى التقويم',
    mapUrl: 'https://maps.google.com/?q=The+Royal+Hawaiian+Waikiki',
    itineraryTitle: 'برنامج الحفل',
    itinerarySub: 'مواعيد الأمسية',
    itineraryItems: [
      { time: '٥:٠٠ م', title: 'استقبال الضيوف' },
      { time: '٦:٠٠ م', title: 'مراسم الزفاف' },
      { time: '٧:٣٠ م', title: 'مأدبة العشاء' },
      { time: '٩:٠٠ م', title: 'الرقصة الأولى والاحتفال' },
    ],
    portraitTitle: 'معاً للأبد',
    portraitSub: 'لحظة نعتز بها',
    portraitCaption: 'كل فصل من حكايتنا كان يقودنا لهذه اللحظة.',
    galleryTitle: 'معرض صورنا',
    gallerySub: 'أجمل ذكرياتنا معاً',
    galleryItems: [
      { src: './assets/gallery/photo-1.jpg', caption: 'على شاطئ هادئ' },
      { src: './assets/gallery/photo-2.jpg', caption: 'يداً بيد' },
      { src: './assets/gallery/photo-3.jpg', caption: 'ضحكة الصباح' },
      { src: './assets/gallery/photo-4.jpg', caption: 'دفء الشتاء معاً' },
      { src: './assets/gallery/photo-5.jpg', caption: 'ابتسامة المساء' },
      { src: './assets/gallery/photo-6.jpg', caption: 'تحت السماء الصافية' },
    ],
    rsvpHeading: 'تأكيد الحضور',
    rsvpDeadline: 'نرجو الرد قبل ٢٠ يونيو ٢٠٢٧',
    fullNameLabel: 'الاسم الكامل *',
    fullNamePlaceholder: 'اكتب اسمك الكامل',
    attendingLabel: 'هل ستشرفوننا بالحضور؟ *',
    yesAttend: 'نعم، سأحضر بكل سرور',
    noAttend: 'أعتذر عن الحضور',
    partySizeLabel: 'عدد الضيوف',
    partySizeOptions: ['ضيف واحد (أنا فقط)', 'ضيفان', '٣ ضيوف', '٤ ضيوف'],
    wishLabel: 'رسالة تهنئة للعريس والعروسة (اختياري)',
    wishPlaceholder: 'اكتب تهنئة أو دعوة جميلة للعروسين...',
    sendConfirmation: 'إرسال التأكيد',
    sendingConfirmation: 'جاري تسجيل ردك...',
    sendErrorPrefix: 'تعذر الإرسال التلقائي حالياً. يمكنك المحاولة مجدداً أو الإرسال عبر واتساب.',
    sendWhatsappFallback: 'إرسال عبر واتساب',
    confirmationBadge: 'تم تأكيد دعوتك',
    confirmationAttendingTitle: 'يسعدنا جداً الاحتفال معك في يومنا الكبير',
    confirmationDeclineTitle: 'شكراً لك على إخبارنا مسبقاً',
    confirmationNote: 'تم تسجيل حضورك ورسالتك في قائمة الضيوف بنجاح.',
    downloadCalendarPass: 'حفظ الموعد (.ics)',
    editResponse: 'تعديل الرد',
    footerSubline: '٢ \u2002·\u2002 ٧ \u2002·\u2002 ٢٠٢٧ · يسعدنا وجودكم معنا',
    audioOnLabel: 'تشغيل الموسيقى',
    audioOffLabel: 'إيقاف الموسيقى',
  },
};

export function downloadWeddingIcs(couple: string, venue: string) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hikaya Studio//Royal Lily Wedding//EN',
    'BEGIN:VEVENT',
    'UID:royal-lily-20270702@hikaya.digital',
    'DTSTAMP:20270101T000000Z',
    'DTSTART:20270702T170000',
    'DTEND:20270703T010000',
    `SUMMARY:${couple} — Wedding Celebration`,
    `LOCATION:${venue}`,
    'DESCRIPTION:We request the honour of your presence as we celebrate the beginning of our forever.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mateo-Sophia-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
