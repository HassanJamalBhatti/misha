"use client";

import WeddingSplashScreen from "@/components/WeddingSplashScreen";
import WeddingFireworks from "@/components/WeddingFireworks";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode, TouchEvent } from "react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const couple = {
  bride: "Misha Shehzadi",
  brideUrdu: "مشاء شہزادی",
  groom: "Hassan Jamal",
  groomUrdu: "حسن جمال",
  date: "January 07–09, 2027",
  dateUrdu: "۷ تا ۹ جنوری ۲۰۲۷",
  venue: "Gujranwala, Pakistan",
};

// EDIT THIS ARRAY TO MANAGE PRIVATE FAMILY INVITATIONS.
// guestLimit  = number of guests allowed for Mehndi and Nikah & Baraat
// walimaLimit = number of guests allowed for Walima
//               (set to 0 if this family is NOT invited to Walima — the Walima card and venue will be hidden for them)
const families = [
  { id: "family-001", familyName: "Nasir Sahib's", guestLimit: 2, walimaLimit: 2, members: ["Misha", "Muskan","Yasmeen","Taimoor","Nasir"] },
  { id: "family-002", familyName: "Jamal Sahib's", guestLimit: "With Family",guestLimiturdu: "خاندان کے ساتھ",walimaLimiturdu: "خاندان کے ساتھ", walimaLimit: 0, members: ["Hassan", "Zain", "Maria","Fatima","Jamal"] },
];

const whatsappNumber = "923070286115"; // international format, no '+' or spaces

const events = [
  {
    title: "Mehndi",
    titleUrdu: "مہندی",
    date: "2027-01-07",
    start: "2027-01-07T18:00:00+05:00",
    end: "2027-01-07T22:00:00+05:00",
    time: "06:00 PM – 10:00 PM",
    timeUrdu: "شام ۶ بجے تا رات ۱۰ بجے",
    venue: "At Home of the Bride, Near Jamia Masjid Sultania, Gujranwala",
    venueUrdu: "دلہن کی رہائش گاہ، نزد جامع مسجد سلطانیہ، گوجرانوالہ",
    dress: "Traditional & Colorful",
    dressUrdu: "روایتی اور رنگ برنگے لباس",
    description: "An evening of music, laughter, colors and celebration.",
    descriptionUrdu: "موسیقی، خوشیوں، رنگوں اور محبت بھری شام۔",
    symbol: "✿",
    image: "/rasam-e-hina.jpg",
  },
  {
    title: "Nikah & Baraat",
    titleUrdu: "نکاح و بارات",
    date: "2027-01-08",
    start: "2027-01-08T13:00:00+05:00",
    end: "2027-01-08T16:00:00+05:00",
    time: "01:00 PM – 04:00 PM",
    timeUrdu: "دوپہر ۱ بجے تا شام ۴ بجے",
    venue: "Crown Palace, Crown Cinema Chowk, Gujranwala",
    venueUrdu: "کراؤن پیلس، کراؤن سنیما چوک، گوجرانوالہ",
    dress: "Formal & Elegant",
    dressUrdu: "باوقار اور خوبصورت لباس",
    description: "The beautiful beginning of our forever, surrounded by loved ones.",
    descriptionUrdu: "اپنوں کی محبت اور دعاؤں کے سائے میں ایک خوبصورت آغاز۔",
    symbol: "♡",
    image: "/barat.jpg",
  },
  {
    title: "Walima",
    titleUrdu: "ولیمہ",
    date: "2027-01-09",
    start: "2027-01-09T13:00:00+05:00",
    end: "2027-01-09T16:00:00+05:00",
    time: "01:00 PM – 04:00 PM",
    timeUrdu: "دوپہر ۱ بجے تا شام ۴ بجے",
    venue: "M.B Palace, Hafiz Abad Road, Near Ghory Shah Chowk, Gujranwala",
    venueUrdu: "ایم بی پیلس، حافظ آباد روڈ، نزد گھوڑے شاہ چوک، گوجرانوالہ",
    dress: "Semi-Formal",
    dressUrdu: "نیم رسمی لباس",
    description: "Join us for a joyful celebration of our new beginning.",
    descriptionUrdu: "ہماری نئی زندگی کی خوشیوں میں ہمارے ساتھ شریک ہوں۔",
    symbol: "❀",
    image: "/waleema.jpg",
  },
];

const venueCards = [
  {
    eventTitle: "Mehndi",
    venueName: "At Home of the Bride",
    venueUrdu: "دلہن کی رہائش گاہ",
    address: "Dr Maqsood Road, Gujranwala",
    addressUrdu: "ڈاکٹر مقصود روڈ، گوجرانوالہ",
    mapQuery: "32.1622898,74.165049",
    accent: "Mehndi Celebration",
    number: "01",
  },
  {
    eventTitle: "Nikah & Baraat",
    venueName: "Crown Palace Marriage Hall",
    venueUrdu: "کراؤن پیلس میرج ہال",
    address: "Crown Cinema Chowk, Gujranwala",
    addressUrdu: "کراؤن سنیما چوک، گوجرانوالہ",
    mapQuery: "32.166796,74.1713837",
    accent: "Nikah & Baraat",
    number: "02",
  },
  {
    eventTitle: "Walima",
    venueName: "M.B Palace Marriage Hall",
    venueUrdu: "ایم بی پیلس میرج ہال",
    address: "Hafiz Abad Road, Gujranwala",
    addressUrdu: "حافظ آباد روڈ، گوجرانوالہ",
    mapQuery: "32.1553689,74.1630388",
    accent: "Wedding Reception",
    number: "03",
  },
];

const photos = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85",
  flowers: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1800&q=85",
  table: "https://images.unsplash.com/photo-1519225421980-88d3e6e6b8a5?auto=format&fit=crop&w=1800&q=85",
};

const slideTitles = [
  { en: "Home", ur: "آغاز" },
  { en: "Invitation", ur: "دعوت" },
  { en: "Countdown", ur: "الٹی گنتی" },
  { en: "Events", ur: "تقریبات" },
  { en: "Families", ur: "خاندان" },
  { en: "Venues", ur: "مقامات" },
  { en: "Closing", ur: "اختتام" },
];

type EventItem = (typeof events)[number];

/* ------------------------------------------------------------------ */
/* SMALL HELPERS / COMPONENTS                                          */
/* ------------------------------------------------------------------ */

function Bi({ en, ur, className = "" }: { en: string; ur: string; className?: string }) {
  return (
    <span className={`block min-w-0 ${className}`}>
      <span className="block">{en}</span>
      <span lang="ur" dir="rtl" className="mt-1 block font-urdu leading-relaxed">
        {ur}
      </span>
    </span>
  );
}

function SectionHeading(props: {
  eyebrow: string;
  eyebrowUrdu: string;
  title: string;
  titleUrdu: string;
  description: string;
  descriptionUrdu: string;
}) {
  return (
    <div className="mx-auto mb-10 w-full max-w-2xl text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b46c82] sm:text-xs sm:tracking-[0.36em]">{props.eyebrow}</p>
      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">{props.eyebrowUrdu}</p>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-[#c98d9c]">
        <span className="h-px w-10 bg-[#dcb6be]" />
        <span>✿</span>
        <span className="h-px w-10 bg-[#dcb6be]" />
      </div>
      <h2 className="mt-4 font-serif text-3xl font-normal text-[#633d4c] sm:text-5xl">{props.title}</h2>
      <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#633d4c] sm:text-3xl">{props.titleUrdu}</h3>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#856e76]">{props.description}</p>
      <p lang="ur" dir="rtl" className="mx-auto mt-2 max-w-xl font-urdu text-sm leading-8 text-[#856e76]">{props.descriptionUrdu}</p>
    </div>
  );
}

function FloralDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-5 text-[#bd7e91]" aria-hidden="true">
      <span className="h-px w-12 bg-[#e8cbd1]" />
      <span className="text-lg">❀</span>
      <span className="h-px w-12 bg-[#e8cbd1]" />
    </div>
  );
}

/** One full-screen slide. Content scrolls inside the slide if it is taller than the screen. */
function Slide({
  id,
  active,
  background,
  children,
}: {
  id: string;
  active: boolean;
  background?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  // Always start a slide from its top when it becomes active.
  useEffect(() => {
    if (active) ref.current?.scrollTo({ top: 0 });
  }, [active]);

  return (
    <section
      ref={ref}
      id={id}
      aria-hidden={!active}
      className="h-full w-full min-w-full shrink-0 overflow-y-auto overflow-x-hidden"
      style={background ? { backgroundImage: background, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      {/* top padding clears the welcome bar, bottom padding clears the nav bar */}
      <div className="flex min-h-full w-full flex-col justify-center px-4 pb-28 pt-20 sm:px-5">{children}</div>
    </section>
  );
}

function FamilyCard(props: {
  label: string;
  labelUrdu: string;
  name: string;
  nameUrdu: string;
  relation: string;
  relationUrdu: string;
  parents: { en: string; ur: string }[];
  blessing: string;
  blessingUrdu: string;
}) {
  return (
    <article className="floral-frame min-w-0 rounded-t-[8rem] rounded-b-3xl bg-white/90 px-6 pb-10 pt-12 text-center backdrop-blur sm:rounded-t-[10rem] sm:px-10">
      <p className="text-3xl text-[#bd7e91]">❦</p>
      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b46c82]">{props.label}</p>
      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#b46c82]">{props.labelUrdu}</p>
      <h3 className="mt-4 font-serif text-3xl text-[#633d4c]">{props.name}</h3>
      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-2xl text-[#633d4c]">{props.nameUrdu}</p>
      <FloralDivider />
      <p className="font-serif text-lg italic text-[#856e76]">{props.relation}</p>
      <p lang="ur" dir="rtl" className="mt-1 font-urdu text-base text-[#856e76]">{props.relationUrdu}</p>
      {props.parents.map((p) => (
        <div key={p.en}>
          <p className="mt-3 text-sm text-[#856e76]">{p.en}</p>
          <p lang="ur" dir="rtl" className="mt-1 font-urdu text-lg text-[#856e76]">{p.ur}</p>
        </div>
      ))}
      <p className="mt-5 text-sm italic leading-7 text-[#987f87]">{props.blessing}</p>
      <p lang="ur" dir="rtl" className="mt-3 font-urdu text-sm leading-8 text-[#987f87]">{props.blessingUrdu}</p>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* CALENDAR HELPERS                                                    */
/* ------------------------------------------------------------------ */

function formatCalendarDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function googleCalendarUrl(event: EventItem) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} — ${couple.bride} & ${couple.groom}`,
    dates: `${formatCalendarDate(event.start)}/${formatCalendarDate(event.end)}`,
    details: [event.description, event.descriptionUrdu, `Dress code: ${event.dress}`, `Wedding of ${couple.bride} & ${couple.groom}`].join("\n"),
    location: event.venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadCalendar(event: EventItem) {
  const escapeICS = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const slug = event.title.toLowerCase().replace(/\s+/g, "-");

  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${slug}-${event.date}@wedding-invitation.local`,
    `DTSTAMP:${formatCalendarDate(new Date().toISOString())}`,
    `DTSTART:${formatCalendarDate(event.start)}`,
    `DTEND:${formatCalendarDate(event.end)}`,
    `SUMMARY:${escapeICS(`${event.title} — ${couple.bride} & ${couple.groom}`)}`,
    `DESCRIPTION:${escapeICS(`${event.description}\n${event.descriptionUrdu}\nDress code: ${event.dress}`)}`,
    `LOCATION:${escapeICS(event.venue)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function WeddingInvitation() {
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [enteredName, setEnteredName] = useState("");
  const [verifiedFamily, setVerifiedFamily] = useState<(typeof families)[number] | null>(null);
  const [nameError, setNameError] = useState("");
  const [current, setCurrent] = useState(0);

  const musicRef = useRef<HTMLAudioElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Walima is only shown to families with a walimaLimit above 0.
  const walimaInvited = (verifiedFamily?.walimaLimit ?? 0) > 0;
  const visibleEvents = events.filter((e) => e.title !== "Walima" || walimaInvited);
  const visibleVenueCards = venueCards.filter((v) => v.eventTitle !== "Walima" || walimaInvited);
  const limitFor = (title: string) =>
    title === "Walima" ? verifiedFamily?.walimaLimit ?? 0 : verifiedFamily?.guestLimit ?? 0;
  const gridCols = (n: number) =>
    n >= 3 ? "max-w-6xl md:grid-cols-2 lg:grid-cols-3" : "max-w-4xl md:grid-cols-2";

  const total = slideTitles.length;
  const goTo = useCallback((i: number) => setCurrent(Math.min(total - 1, Math.max(0, i))), [total]);
  const next = useCallback(() => setCurrent((c) => Math.min(total - 1, c + 1)), [total]);
  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);

  /* ---- guest verification ---- */
  function verifyGuestName(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalize = (v: string) => v.trim().replace(/\s+/g, " ").toLocaleLowerCase();
    const target = normalize(enteredName);
    const matched = families.find((f) => f.members.some((m) => normalize(m) === target));

    if (!matched) {
      setNameError("This name is not on the invitation list. Please check the spelling or contact the hosts.");
      return;
    }
    setVerifiedFamily(matched);
    setNameError("");
  }

  /* ---- countdown ---- */
  useEffect(() => {
    const target = new Date("2027-01-07T18:00:00+05:00").getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setRemaining({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  /* ---- keyboard arrows (only after the invitation is open) ---- */
  useEffect(() => {
    if (!invitationOpened) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [invitationOpened, next, prev]);

  /* ---- swipe ---- */
  function onTouchStart(e: TouchEvent<HTMLDivElement>) {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Only treat clearly horizontal swipes as slide changes; vertical swipes scroll the slide.
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  }

  /* ---- music ---- */
  async function toggleMusic() {
    const audio = musicRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        audio.volume = 0.65;
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      console.error("Music could not be played:", error);
      setMusicPlaying(false);
    }
  }

  const ready = Boolean(verifiedFamily) && invitationOpened;

  return (
    <main className="fixed inset-0 h-[100svh] w-full overflow-hidden bg-[#fff8f7] text-[#633d4c] selection:bg-[#efd0d7] selection:text-[#633d4c]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap');

        body { margin: 0; background: #fff8f7; }

        .font-urdu { font-family: 'Noto Naskh Arabic', serif; line-height: 1.9; }
        .wedding-script { font-family: 'Brush Script MT', 'Segoe Script', cursive; }
        .wedding-glass { background: rgba(255, 250, 249, .91); backdrop-filter: blur(10px); }
        .floral-frame { border: 1px solid rgba(222, 174, 186, .9); box-shadow: 0 18px 60px rgba(119, 66, 83, .08); }

        .slide-track { transition: transform .7s cubic-bezier(.65, 0, .35, 1); }

        @media (prefers-reduced-motion: reduce) {
          .slide-track { transition: none; }
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* ---------------- Guest name gate ---------------- */}
      {!verifiedFamily && (
        <div
          className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-cover bg-center px-4 py-10"
          style={{ backgroundImage: `linear-gradient(rgba(42,18,29,.82), rgba(76,35,50,.88)), url('${photos.hero}')` }}
        >
          <div className="w-full max-w-md rounded-[2rem] border border-[#e8cbd1]/80 bg-[#fffafa]/95 p-6 text-center shadow-2xl backdrop-blur sm:p-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b46c82]">A Private Wedding Invitation</p>
            <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">ایک خصوصی دعوت نامہ</p>
            <div className="my-5 flex items-center justify-center gap-3 text-[#c98d9c]">
              <span className="h-px w-10 bg-[#dcb6be]" />✿<span className="h-px w-10 bg-[#dcb6be]" />
            </div>
            <h1 className="font-serif text-3xl font-normal text-[#633d4c] sm:text-4xl">{couple.bride} &amp; {couple.groom}</h1>
            <p lang="ur" dir="rtl" className="mt-3 font-urdu text-xl text-[#633d4c]">{couple.brideUrdu} و {couple.groomUrdu}</p>
            <p className="mt-5 text-sm leading-7 text-[#856e76]">Please enter your name exactly as it appears on the family invitation to continue.</p>
            <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm leading-8 text-[#856e76]">دعوت نامہ کھولنے کے لیے اپنا نام درج کریں۔</p>
            <form onSubmit={verifyGuestName} className="mt-7 text-left">
              <label htmlFor="invite-guest-name" className="mb-2 block text-sm font-semibold text-[#8f6574]">Your Name / آپ کا نام</label>
              <input
                id="invite-guest-name"
                value={enteredName}
                onChange={(e) => { setEnteredName(e.target.value); setNameError(""); }}
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Enter your invited name"
                className="w-full rounded-xl border border-[#ecd4da] bg-white px-4 py-3.5 text-sm text-[#633d4c] outline-none placeholder:text-[#bba5ac] focus:border-[#b46c82] focus:ring-2 focus:ring-[#f5e0e5]"
              />
              {nameError && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">{nameError}</p>}
              <button type="submit" className="mt-5 w-full rounded-full bg-[#96566c] px-5 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#744052]">
                Open My Invitation ♡
              </button>
            </form>
            <p className="mt-5 text-xs leading-6 text-[#987f87]">If your name is missing, please contact the hosts.</p>
          </div>
        </div>
      )}

      {/* ---------------- Splash + fireworks ---------------- */}
      {verifiedFamily && !invitationOpened && (
        <WeddingSplashScreen
          bride={couple.bride}
          groom={couple.groom}
          onStart={() => {
            const audio = musicRef.current;
            if (audio) {
              audio.volume = 0.9;
              audio.play().catch(() => setMusicPlaying(false));
            }
          }}
          onOpen={() => {
            setInvitationOpened(true);
            setShowFx(true);
          }}
        />
      )}

      {showFx && <WeddingFireworks duration={7000} onDone={() => setShowFx(false)} />}

      <audio
        ref={musicRef}
        src="/music/wedding-romantic.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* ---------------- Fixed UI (after the invitation is opened) ---------------- */}
      {ready && verifiedFamily && (
        <>
          {/* Welcome strip */}
          <div className="absolute inset-x-0 top-0 z-40 bg-[#f8e9ed]/95 px-3 py-2 text-center text-[#744052] shadow-sm backdrop-blur">
            <p className="truncate font-serif text-sm sm:text-base">
              Welcome, {enteredName} · {verifiedFamily.familyName} Family
            </p>
            <p className="text-[10px] text-[#987f87] sm:text-xs">Mehndi &amp; Barat:{" "}
            
            {verifiedFamily.guestLimit === "With Family"
              ? "With Family"
              : `up to ${verifiedFamily.guestLimit} ${
                  verifiedFamily.guestLimit === 1 ? "guest" : "guests"
                }`}
            {walimaInvited && (
                <> · Walima: up to {verifiedFamily.walimaLimit} {verifiedFamily.walimaLimit === 1 ? "guest" : "guests"}</>
              )}
            </p>
            <p lang="ur" dir="rtl" className="font-urdu text-[11px] leading-5 sm:text-xs">
              مہندی اور بارات: {verifiedFamily.guestLimiturdu}
              {verifiedFamily.guestLimiturdu === "خاندان کے ساتھ"
                ? ""
                : ` ${verifiedFamily.guestLimit} مہمان`}

              {walimaInvited && (
                <>
                  {" · "}
                  ولیمہ: {verifiedFamily.walimaLimiturdu}
                  {verifiedFamily.walimaLimiturdu === "خاندان کے ساتھ"
                    ? ""
                    : ` ${verifiedFamily.walimaLimit} مہمان`}
                </>
              )}
            </p>
          </div>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Assalam-o-Alaikum! I would like to contact you regarding the wedding of ${couple.groom} & ${couple.bride}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            title="Contact us on WhatsApp"
            className="fixed bottom-[9.5rem] right-3 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#25D366] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#1ebe5d] sm:right-5 sm:h-14 sm:w-14"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true">
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.53 0 .2 5.33.2 11.88c0 2.09.55 4.13 1.6 5.94L.1 24l6.33-1.66a11.9 11.9 0 0 0 5.65 1.44h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.45-8.42ZM12.09 21.76a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.67-.24-.38a9.84 9.84 0 0 1-1.51-5.23c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.01 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.91-9.92 9.91Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
            </svg>
          </a>

          {/* Music */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicPlaying ? "Pause background music" : "Play background music"}
            className="fixed bottom-[5.5rem] right-3 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-[#8f5268]/95 text-base text-white shadow-xl backdrop-blur transition hover:bg-[#6d3f51] sm:right-5 sm:h-14 sm:w-14"
          >
            {musicPlaying ? "Ⅱ" : "♫"}
          </button>

          {/* Slide navigation bar */}
          <nav
            aria-label="Slide navigation"
            className="fixed inset-x-0 bottom-0 z-50 border-t border-[#ecd4da] bg-[#fffafa]/95 px-3 py-3 backdrop-blur sm:px-6"
          >
            <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
              <button
                type="button"
                onClick={prev}
                disabled={current === 0}
                aria-label="Previous slide"
                className="flex min-h-11 min-w-[5.5rem] items-center justify-center gap-1 rounded-full border border-[#dfb9c3] px-4 py-2 text-xs font-semibold text-[#96566c] transition hover:bg-[#fff0f2] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent sm:min-w-[7rem]"
              >
                <span aria-hidden="true">←</span>
                <span>
                  Previous
                  <span lang="ur" dir="rtl" className="block font-urdu text-[10px] leading-4">پچھلا</span>
                </span>
              </button>

              <div className="flex min-w-0 flex-col items-center gap-1">
                <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Slides">
                  {slideTitles.map((s, i) => (
                    <button
                      key={s.en}
                      type="button"
                      role="tab"
                      aria-selected={i === current}
                      aria-label={`Go to ${s.en}`}
                      title={s.en}
                      onClick={() => goTo(i)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "w-7 bg-[#96566c]" : "w-2.5 bg-[#e0bcc5] hover:bg-[#c98d9c]"}`}
                    />
                  ))}
                </div>
                <p className="truncate text-[10px] text-[#987f87]">
                  {current + 1} / {total} · {slideTitles[current].en} ·{" "}
                  <span lang="ur" className="font-urdu">{slideTitles[current].ur}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={next}
                disabled={current === total - 1}
                aria-label="Next slide"
                className="flex min-h-11 min-w-[5.5rem] items-center justify-center gap-1 rounded-full bg-[#96566c] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#744052] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#96566c] sm:min-w-[7rem]"
              >
                <span>
                  Next
                  <span lang="ur" dir="rtl" className="block font-urdu text-[10px] leading-4">اگلا</span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </nav>
        </>
      )}

      {/* ---------------- Slides ---------------- */}
      <div className="h-full w-full overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="slide-track flex h-full w-full" style={{ transform: `translateX(-${current * 100}%)` }}>
          {/* 1. HOME */}
          <Slide
            id="home"
            active={current === 0}
            background={`linear-gradient(135deg, rgba(35,12,24,.78), rgba(80,30,49,.68)), url('${photos.hero}')`}
          >
            <div className="relative z-10 mx-auto flex w-full max-w-4xl min-w-0 flex-col items-center text-center text-white">
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#ffe6e9] sm:text-xs sm:tracking-[0.4em]">A Love Story in Bloom</p>
              <p lang="ur" dir="rtl" className="mt-2 max-w-full font-urdu text-sm text-[#ffe6e9] sm:mt-3 sm:text-lg">محبت کی ایک خوبصورت داستان</p>
              <div className="mx-auto mt-4 text-2xl text-[#f6d7dd] sm:mt-7 sm:text-3xl">❀</div>
              <p className="mt-3 font-serif text-base italic text-white/90 sm:mt-4 sm:text-2xl md:text-3xl">Together with our families</p>
              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-white/90 sm:text-lg">اپنے خاندانوں کی دعاؤں کے ساتھ</p>

              <h1 className="mt-5 w-full min-w-0 font-serif font-normal leading-[1.15] sm:mt-7">
                <span className="block break-words text-[clamp(2rem,8vw,5.5rem)]">{couple.bride}</span>
                <span className="wedding-script my-1 block text-[clamp(2.5rem,9vw,4.5rem)] leading-tight text-[#f2c4cf] sm:my-2">&amp;</span>
                <span className="block break-words text-[clamp(2rem,8vw,5.5rem)]">{couple.groom}</span>
              </h1>

              <p lang="ur" dir="rtl" className="mt-4 max-w-full break-words font-urdu text-xl leading-relaxed text-[#ffe0e6] sm:mt-5 sm:text-3xl">
                {couple.brideUrdu} و {couple.groomUrdu}
              </p>

              <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-[#f2c4cf] sm:mt-7">
                <span className="h-px w-8 bg-white/50 sm:w-12" />♡<span className="h-px w-8 bg-white/50 sm:w-12" />
              </div>

              <p className="mt-5 max-w-full text-[9px] uppercase leading-5 tracking-[0.12em] sm:mt-6 sm:text-sm sm:tracking-[0.3em]">Invite you to share our special days</p>
              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm leading-8 text-white/90 sm:text-lg">آپ کو ہماری خوشیوں میں شرکت کی دعوت دیتے ہیں</p>

              <p className="mt-4 max-w-full break-words font-serif text-xl italic leading-relaxed text-[#ffe0e6] sm:mt-5 sm:text-3xl">{couple.date}</p>
              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg leading-relaxed text-[#ffe0e6] sm:text-xl">{couple.dateUrdu}</p>

              {/* <button
                type="button"
                onClick={next}
                className="mt-7 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-white/65 bg-white/10 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.08em] backdrop-blur transition-colors hover:bg-white hover:text-[#744455] sm:mt-9 sm:px-9 sm:py-4 sm:text-xs sm:tracking-[0.15em]"
              >
                <Bi en="Explore the celebrations →" ur="تقریبات کی تفصیل دیکھیں ←" />
              </button> */}
            </div>
          </Slide>

          {/* 2. INVITATION */}
          <Slide
            id="story"
            active={current === 1}
            background={`linear-gradient(rgba(255,248,247,.88), rgba(255,248,247,.95)), url('${photos.flowers}')`}
          >
            <div className="mx-auto w-full max-w-3xl rounded-t-[35%] rounded-b-[2rem] p-2 sm:rounded-t-[48%]">
              <div className="floral-frame wedding-glass rounded-t-[35%] rounded-b-[1.5rem] px-5 pb-10 pt-12 text-center sm:rounded-t-[48%] sm:px-16 sm:pb-16 sm:pt-20">
                <p className="wedding-script text-4xl text-[#b66f84] sm:text-6xl">With Love &amp; Blessings</p>
                <p lang="ur" dir="rtl" className="mt-3 font-urdu text-xl text-[#b66f84]">محبت اور دعاؤں کے ساتھ</p>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b46c82]">The Pleasure of Your Company</p>
                <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی</p>
                <h2 className="mt-5 font-serif text-3xl italic text-[#633d4c] sm:text-5xl">A Beautiful New Beginning</h2>
                <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#633d4c]">ایک خوبصورت نئے سفر کا آغاز</h3>
                <FloralDivider />
                <p className="mx-auto max-w-xl text-sm leading-8 text-[#856e76] sm:text-base">
                  With immense joy, we invite you to the wedding celebration of our beloved daughter, Misha Shehzadi. Your presence and blessings will make these precious moments even more memorable.
                </p>
                <p lang="ur" dir="rtl" className="mx-auto mt-4 max-w-xl font-urdu text-base leading-9 text-[#856e76]">
                  نہایت خوشی کے ساتھ ہم آپ کو اپنی پیاری بیٹی {couple.brideUrdu} کی شادی کی تقریبات میں شرکت کی دعوت دیتے ہیں۔ آپ کی موجودگی اور دعائیں ہماری خوشیوں کو دوبالا کر دیں گی۔
                </p>
                <p className="wedding-script mt-8 text-3xl text-[#a85e77] sm:text-4xl">{couple.bride} &amp; {couple.groom}</p>
                <p lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#a85e77]">{couple.brideUrdu} و {couple.groomUrdu}</p>
              </div>
            </div>
          </Slide>

          {/* 3. COUNTDOWN */}
          <Slide
            id="countdown"
            active={current === 2}
            background={`linear-gradient(rgba(100,49,68,.9), rgba(70,34,49,.93)), url('${photos.table}')`}
          >
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f2c4cf] sm:text-xs">Save the Date</p>
              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#f2c4cf]">تاریخ یاد رکھیے</p>
              <h2 className="mt-5 font-serif text-3xl text-white sm:text-5xl">Until We Say I Do</h2>
              <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-white">ہماری شادی میں باقی وقت</h3>
              <p className="mt-3 font-serif text-lg italic text-white/70">The Countdown to Our Forever</p>

              <div className="mx-auto mt-10 grid w-full max-w-2xl grid-cols-4 gap-2 sm:mt-14 sm:gap-5">
                {(
                  [
                    ["Days", "دن", remaining.days],
                    ["Hours", "گھنٹے", remaining.hours],
                    ["Minutes", "منٹ", remaining.minutes],
                    ["Seconds", "سیکنڈ", remaining.seconds],
                  ] as const
                ).map(([label, labelUrdu, value]) => (
                  <div key={label} className="min-w-0 rounded-xl border border-white/20 bg-white/10 px-1 py-5 backdrop-blur-sm sm:rounded-3xl sm:py-8">
                    <p className="font-serif text-xl text-white sm:text-5xl">{String(value).padStart(2, "0")}</p>
                    <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#f2c4cf] sm:mt-4 sm:text-[10px] sm:tracking-[0.2em]">{label}</p>
                    <p lang="ur" dir="rtl" className="mt-1 font-urdu text-xs text-white/90 sm:text-sm">{labelUrdu}</p>
                  </div>
                ))}
              </div>

              <p className="mt-8 font-serif text-lg italic text-white/75">We cannot wait to celebrate with you.</p>
              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-lg text-white/75">ہمیں آپ کے ساتھ خوشیاں منانے کا بے صبری سے انتظار ہے۔</p>
            </div>
          </Slide>

          {/* 4. EVENTS */}
          <Slide id="events" active={current === 3}>
            <SectionHeading
              eyebrow="Please Join Us"
              eyebrowUrdu="تقریبات میں شرکت فرمائیں"
              title="Our Wedding Events"
              titleUrdu="ہماری شادی کی تقریبات"
              description={
                visibleEvents.length >= 3
                  ? "Three special celebrations, each with its own magic. Save your favorite moments to your calendar."
                  : "Two special celebrations, each with its own magic. Save your favorite moments to your calendar."
              }
              descriptionUrdu={
                visibleEvents.length >= 3
                  ? "تین خوبصورت تقریبات، ہر تقریب اپنی جگہ خاص۔ تاریخیں اپنے کیلنڈر میں محفوظ کر لیں۔"
                  : "دو خوبصورت تقریبات، ہر تقریب اپنی جگہ خاص۔ تاریخیں اپنے کیلنڈر میں محفوظ کر لیں۔"
              }
            />

            <div className={`mx-auto grid w-full gap-6 ${gridCols(visibleEvents.length)}`}>
              {visibleEvents.map((event) => (
                <article
                  key={event.title}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-t-[7rem] rounded-b-3xl border border-[#efd9de] bg-white shadow-[0_12px_40px_rgba(113,63,79,.08)]"
                >
                  <div className="relative h-64 overflow-hidden bg-[#f7e8eb]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={event.image}
                      alt={`${event.title} wedding celebration`}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = photos.table;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3c1c2b]/70 via-transparent to-[#3c1c2b]/10" />
                    <span className="absolute bottom-5 left-0 right-0 text-center font-serif text-4xl text-white">{event.symbol}</span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-7 pt-6 sm:px-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#b46c82]">
                      {new Date(`${event.date}T12:00:00`).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        timeZone: "Asia/Karachi",
                      })}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-[#633d4c]">{event.title}</h3>
                    <h4 lang="ur" dir="rtl" className="mt-2 font-urdu text-2xl text-[#633d4c]">{event.titleUrdu}</h4>
                    <p className="mt-3 text-sm leading-6 text-[#856e76]">{event.description}</p>
                    <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm leading-8 text-[#856e76]">{event.descriptionUrdu}</p>

                    <div className="mt-5 space-y-4 border-t border-[#f1e2e5] pt-5 text-sm leading-6 text-[#725761]">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">◷</span>
                        <div className="min-w-0"><Bi en={event.time} ur={event.timeUrdu} /></div>
                      </div>
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">⌖</span>
                        <div className="min-w-0 break-words"><Bi en={event.venue} ur={event.venueUrdu} /></div>
                      </div>
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">✧</span>
                        <div className="min-w-0"><Bi en={event.dress} ur={event.dressUrdu} /></div>
                      </div>
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">❖</span>
                        <div className="min-w-0">
                          <Bi
                            en={`Up to ${limitFor(event.title)} ${limitFor(event.title) === 1 ? "guest" : "guests"}`}
                            ur={`زیادہ سے زیادہ ${limitFor(event.title)} مہمان`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-3 pt-6">
                      <a
                        href={googleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#96566c] px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#744052]"
                      >
                        <Bi en="+ Google Calendar" ur="+ گوگل کیلنڈر میں شامل کریں" />
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadCalendar(event)}
                        className="rounded-full border border-[#dfb9c3] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#96566c] transition hover:bg-[#fff0f2]"
                      >
                        <Bi en="Download .ics" ur="کیلنڈر فائل ڈاؤن لوڈ کریں" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-7 max-w-xl text-center text-xs leading-6 text-[#987f87]">
              Google Calendar opens a pre-filled event. The .ics file works with Apple Calendar, Outlook and other compatible calendar apps.
            </p>
            <p lang="ur" dir="rtl" className="mx-auto mt-3 max-w-xl text-center font-urdu text-sm leading-8 text-[#987f87]">
              گوگل کیلنڈر میں تقریب کی تفصیلات پہلے سے درج ہوں گی۔ آئی سی ایس فائل ایپل کیلنڈر، آؤٹ لک اور دیگر مطابقت رکھنے والی ایپس میں استعمال کی جا سکتی ہے۔
            </p>
          </Slide>

          {/* 5. FAMILIES */}
          <Slide
            id="families"
            active={current === 4}
            background={`linear-gradient(rgba(255,240,242,.9), rgba(255,248,247,.95)), url('${photos.flowers}')`}
          >
            <SectionHeading
              eyebrow="Two Families, One Beautiful Celebration"
              eyebrowUrdu="دو خاندان، خوشیوں کا ایک خوبصورت موقع"
              title="With Our Families"
              titleUrdu="ہمارے خاندان"
              description="With the love, prayers and blessings of our families, we invite you to share in the joy of our new beginning."
              descriptionUrdu="اپنے خاندانوں کی محبت، دعاؤں اور نیک تمناؤں کے ساتھ ہم آپ کو اپنی خوشیوں میں شریک ہونے کی دعوت دیتے ہیں۔"
            />

            <div className="mx-auto grid w-full max-w-5xl gap-6 md:grid-cols-2">
              <FamilyCard
                label="The Bride's Family"
                labelUrdu="دلہن کا خاندان"
                name={couple.bride}
                nameUrdu={couple.brideUrdu}
                relation="Daughter of"
                relationUrdu="بیٹی"
                parents={[
                  { en: "Muhammad Nasir", ur: "محمد ناصر" },
                  { en: "Zohra Yasmin", ur: "زہرہ یاسمین" },
                ]}
                blessing="With their love and blessings, she begins a beautiful new chapter."
                blessingUrdu="والدین کی محبت اور دعاؤں کے ساتھ وہ اپنی زندگی کے نئے سفر کا آغاز کرتی ہیں۔"
              />
              <FamilyCard
                label="The Groom's Family"
                labelUrdu="دلہا کا خاندان"
                name={couple.groom}
                nameUrdu={couple.groomUrdu}
                relation="Son of"
                relationUrdu="بیٹا"
                parents={[
                  { en: "Muhammad Jamal", ur: "محمد جمال" },
                  { en: "Ghulam Fatima", ur: "غلام فاطمہ" },
                ]}
                blessing="With their love and blessings, he begins a beautiful new chapter."
                blessingUrdu="والدین کی محبت اور دعاؤں کے ساتھ وہ اپنی زندگی کے نئے سفر کا آغاز کرتے ہیں۔"
              />
            </div>

            <p className="mt-8 text-center font-serif text-xl italic text-[#9c687a]">Two Families United by Love</p>
            <p lang="ur" dir="rtl" className="mt-3 text-center font-urdu text-xl text-[#9c687a]">محبت کے رشتے میں بندھے دو خاندان</p>
          </Slide>

          {/* 6. VENUES */}
          <Slide id="location" active={current === 5}>
            <SectionHeading
              eyebrow="We Saved You a Place"
              eyebrowUrdu="ہم نے آپ کے لیے جگہ رکھی ہے"
              title="Wedding Venues"
              titleUrdu="تقریبات کے مقامات"
              description="Find each celebration with ease. Open the map for directions to your event."
              descriptionUrdu="ہر تقریب کا مقام آسانی سے معلوم کریں۔ راستہ دیکھنے کے لیے نقشہ کھولیں۔"
            />

            <div className={`mx-auto grid w-full gap-6 ${gridCols(visibleVenueCards.length)}`}>
              {visibleVenueCards.map((venue) => {
                const event = events.find((item) => item.title === venue.eventTitle);
                return (
                  <article
                    key={venue.eventTitle}
                    className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#efd9de] bg-white shadow-[0_12px_40px_rgba(113,63,79,.07)]"
                  >
                    <div className="relative h-56 overflow-hidden bg-[#f7e8eb]">
                      {/* Maps load once the slide before Venues is reached, so they are ready on arrival */}
                      {current >= 4 && (
                        <iframe
                          title={`${venue.venueName} Google Maps`}
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&z=17&output=embed`}
                          className="h-full w-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      )}
                      <span className="absolute left-3 top-3 max-w-[90%] rounded-full border border-white/70 bg-white/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#96566c] sm:left-4 sm:px-4">
                        {venue.accent}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-5 py-7 text-center sm:px-6">
                      <p className="font-serif text-sm italic tracking-[0.2em] text-[#bd7e91]">— {venue.number} —</p>
                      <h3 className="mt-3 font-serif text-2xl text-[#633d4c]">{venue.eventTitle}</h3>
                      <h4 lang="ur" dir="rtl" className="mt-2 font-urdu text-xl text-[#633d4c]">{event?.titleUrdu}</h4>
                      <FloralDivider />
                      <h5 className="text-sm font-semibold leading-relaxed text-[#725761]">{venue.venueName}</h5>
                      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#725761]">{venue.venueUrdu}</p>
                      <p className="mt-2 text-sm text-[#987f87]">{venue.address}</p>
                      <p lang="ur" dir="rtl" className="mt-1 font-urdu text-sm text-[#987f87]">{venue.addressUrdu}</p>

                      {event && (
                        <div className="mt-5 border-t border-[#f1e2e5] pt-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b46c82]">Event Details</p>
                          <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">تقریب کی تفصیل</p>
                          <div className="mt-3 text-sm text-[#725761]"><Bi en={event.time} ur={event.timeUrdu} /></div>
                          <div className="mt-3 text-sm text-[#725761]"><Bi en={event.dress} ur={event.dressUrdu} /></div>
                          <div className="mt-3 text-sm text-[#725761]">
                            <Bi
                              en={`Up to ${limitFor(event.title)} ${limitFor(event.title) === 1 ? "guest" : "guests"}`}
                              ur={`زیادہ سے زیادہ ${limitFor(event.title)} مہمان`}
                            />
                          </div>
                        </div>
                      )}

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#96566c] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#744052]"
                      >
                        <Bi en="Get Directions ↗" ur="راستہ دیکھیں ↗" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-9 text-center font-serif text-lg italic text-[#9c687a]">Your presence will make our celebrations even more special.</p>
            <p lang="ur" dir="rtl" className="mt-3 text-center font-urdu text-lg text-[#9c687a]">آپ کی شرکت ہماری خوشیوں کو مزید خاص بنا دے گی۔</p>
          </Slide>

          {/* 7. CLOSING */}
          <Slide
            id="closing"
            active={current === 6}
            background={`linear-gradient(135deg, rgba(35,12,24,.92), rgba(80,30,49,.90)), url('${photos.hero}')`}
          >
            <div className="relative z-10 mx-auto flex w-full max-w-3xl min-w-0 flex-col items-center text-center text-white">
              <p className="wedding-script max-w-full break-words text-3xl leading-relaxed text-[#f2c4cf] sm:text-5xl md:text-6xl">And So, Forever Begins</p>
              <p lang="ur" dir="rtl" className="mt-3 max-w-full font-urdu text-xl leading-relaxed text-[#f2c4cf] sm:mt-4 sm:text-2xl">اور یوں ہمیشہ کے سفر کا آغاز ہوتا ہے</p>
              {/* <div className="mx-auto mt-5 text-xl text-[#f2c4cf] sm:mt-6 sm:text-2xl">❀</div> */}

              <p className="mt-5 max-w-full text-[9px] font-semibold uppercase leading-5 tracking-[0.16em] text-[#f2c4cf] sm:text-xs sm:tracking-[0.3em]">One Love. One Promise.</p>
              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-base leading-8 text-[#f2c4cf] sm:text-lg">ایک محبت، ایک وعدہ</p>

              <h2 className="mt-6 w-full min-w-0 break-words font-serif text-3xl italic leading-relaxed sm:mt-7 sm:text-5xl md:text-6xl">
                {couple.bride}
                <span className="text-[#f2c4cf]"> &amp; </span>
                {couple.groom}
              </h2>
              <p lang="ur" dir="rtl" className="mt-3 max-w-full break-words font-urdu text-xl leading-relaxed text-[#f2c4cf] sm:mt-4 sm:text-2xl">
                {couple.brideUrdu} و {couple.groomUrdu}
              </p>

              <p className="mx-auto mt-5 w-full max-w-md px-2 text-sm leading-7 text-white/80 sm:mt-6 sm:text-base sm:leading-8">
                We feel blessed to begin this journey together, and we cannot wait to celebrate with you.
              </p>
              <p lang="ur" dir="rtl" className="mx-auto mt-3 w-full max-w-md px-2 font-urdu text-sm leading-9 text-white/80 sm:text-base">
                ہم اپنے اس نئے سفر کے آغاز پر اللہ کے شکر گزار ہیں اور آپ کے ساتھ یہ خوشیاں منانے کے منتظر ہیں۔
              </p>

              <button
                type="button"
                onClick={() => goTo(0)}
                className="mt-7 inline-flex min-h-11 max-w-full items-center justify-center rounded-full border border-white/60 px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 hover:bg-white hover:text-[#744052] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-9 sm:px-7 sm:text-xs sm:tracking-[0.2em]"
              >
                <Bi en="Back to Start ↺" ur="شروع پر واپس جائیں ↺" />
              </button>

              <div className="mx-auto mt-10 h-px w-16 bg-[#f2c4cf]/40 sm:mt-12" />
              <p className="mt-5 max-w-full px-2 text-[8px] uppercase leading-5 tracking-[0.12em] text-white/55 sm:mt-6 sm:text-[9px] sm:tracking-[0.2em]">
                Made with love for our special day · 2027
              </p>
            </div>
          </Slide>
        </div>
      </div>
    </main>
  );
}
