"use client";

import WeddingSplashScreen from "@/components/WeddingSplashScreen";
import WeddingFireworks from "@/components/WeddingFireworks";
import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* DATA                                                               */
/* ------------------------------------------------------------------ */

const couple = {
  bride: "Misha Shehzadi",
  brideUrdu: "میشہ شہزادی",
  groom: "Hassan Jamal",
  groomUrdu: "حسن جمال",
  date: "January 07–09, 2027",
  dateUrdu: "۷ تا ۹ جنوری ۲۰۲۷",
  venue: "Gujranwala, Pakistan",
};

const whatsappNumber = "923340470768";

const photos = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85",
  flowers: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1800&q=85",
  table: "https://images.unsplash.com/photo-1519225421980-88d3e6e6b8a5?auto=format&fit=crop&w=1800&q=85",
};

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
];

type EventItem = (typeof events)[number];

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
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                            */
/* ------------------------------------------------------------------ */

function Bi({
  en,
  ur,
  className = "",
}: {
  en: string;
  ur: string;
  className?: string;
}) {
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
    <div className="mx-auto mb-12 w-full max-w-2xl text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b46c82] sm:text-xs sm:tracking-[0.36em]">
        {props.eyebrow}
      </p>

      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">
        {props.eyebrowUrdu}
      </p>

      <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-[#c98d9c]">
        <span className="h-px w-10 bg-[#dcb6be]" />
        <span>✿</span>
        <span className="h-px w-10 bg-[#dcb6be]" />
      </div>

      <h2 className="mt-4 font-serif text-3xl font-normal text-[#633d4c] sm:text-5xl">
        {props.title}
      </h2>

      <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#633d4c] sm:text-3xl">
        {props.titleUrdu}
      </h3>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#856e76]">
        {props.description}
      </p>

      <p lang="ur" dir="rtl" className="mx-auto mt-2 max-w-xl font-urdu text-sm leading-8 text-[#856e76]">
        {props.descriptionUrdu}
      </p>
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

      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b46c82]">
        {props.label}
      </p>

      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#b46c82]">
        {props.labelUrdu}
      </p>

      <h3 className="mt-4 font-serif text-3xl text-[#633d4c]">{props.name}</h3>

      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-2xl text-[#633d4c]">
        {props.nameUrdu}
      </p>

      <FloralDivider />

      <p className="font-serif text-lg italic text-[#856e76]">{props.relation}</p>

      <p lang="ur" dir="rtl" className="mt-1 font-urdu text-base text-[#856e76]">
        {props.relationUrdu}
      </p>

      {props.parents.map((p) => (
        <div key={p.en}>
          <p className="mt-3 text-sm text-[#856e76]">{p.en}</p>
          <p lang="ur" dir="rtl" className="mt-1 font-urdu text-lg text-[#856e76]">
            {p.ur}
          </p>
        </div>
      ))}

      <p className="mt-5 text-sm italic leading-7 text-[#987f87]">{props.blessing}</p>

      <p lang="ur" dir="rtl" className="mt-3 font-urdu text-sm leading-8 text-[#987f87]">
        {props.blessingUrdu}
      </p>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* CALENDAR                                                           */
/* ------------------------------------------------------------------ */

function formatCalendarDate(value: string) {
  return new Date(value)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function googleCalendarUrl(event: EventItem) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} — ${couple.bride} & ${couple.groom}`,
    dates: `${formatCalendarDate(event.start)}/${formatCalendarDate(event.end)}`,
    details: [
      event.description,
      event.descriptionUrdu,
      `Dress code: ${event.dress}`,
      `Wedding of ${couple.bride} & ${couple.groom}`,
    ].join("\n"),
    location: event.venue,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadCalendar(event: EventItem) {
  const escapeICS = (value: string) =>
    value
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");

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
/* MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function WeddingInvitation() {
  const [remaining, setRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [invitationOpened, setInvitationOpened] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const musicRef = useRef<HTMLAudioElement>(null);

  /* COUNTDOWN */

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

  /* MUSIC */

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

  const ready = invitationOpened;

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#fff8f7] text-[#633d4c] selection:bg-[#efd0d7] selection:text-[#633d4c]">
      {/* FONT (link tag, @import se behtar) */}

      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap"
      />

      {/* GLOBAL STYLES */}

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 20px;
        }

        body {
          margin: 0;
          background: #fff8f7;
        }

        .font-urdu {
          font-family: 'Noto Naskh Arabic', serif;
          line-height: 1.9;
        }

        .wedding-script {
          font-family: 'Brush Script MT', 'Segoe Script', cursive;
        }

        .wedding-glass {
          background: rgba(255, 250, 249, 0.91);
          backdrop-filter: blur(10px);
        }

        .floral-frame {
          border: 1px solid rgba(222, 174, 186, 0.9);
          box-shadow: 0 18px 60px rgba(119, 66, 83, 0.08);
        }

        .wedding-section {
          position: relative;
          width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: 90px 16px;
          scroll-margin-top: 20px;
        }

        @media (min-width: 640px) {
          .wedding-section {
            padding: 110px 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ---------------------------------------------------------- */}
      {/* SPLASH SCREEN                                              */}
      {/* ---------------------------------------------------------- */}

      {!invitationOpened && (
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

      {showFx && (
        <WeddingFireworks duration={7000} onDone={() => setShowFx(false)} />
      )}

      {/* AUDIO */}

      <audio
        ref={musicRef}
        src="/music/wedding-romantic.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* ---------------------------------------------------------- */}
      {/* MAIN WEBSITE                                                */}
      {/* ---------------------------------------------------------- */}

      {ready && (
        <>
          {/* WHATSAPP BUTTON */}

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Assalam-o-Alaikum! I would like to contact you regarding the wedding of ${couple.groom} & ${couple.bride}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            title="Contact us on WhatsApp"
            className="fixed bottom-6 right-3 z-[110] flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#25D366] text-white shadow-lg transition hover:scale-110 sm:right-5 sm:h-14 sm:w-14"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.53 0 .2 5.33.2 11.88c0 2.09.55 4.13 1.6 5.94L.1 24l6.33-1.66a11.9 11.9 0 0 0 5.65 1.44h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.45-8.42ZM12.09 21.76a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.67-.24-.38a9.84 9.84 0 0 1-1.51-5.23c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.01 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.91-9.92 9.91Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
            </svg>
          </a>

          {/* MUSIC BUTTON */}

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicPlaying ? "Pause background music" : "Play background music"}
            className="fixed bottom-6 left-3 z-[110] flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-[#8f5268]/95 text-xl text-white shadow-xl backdrop-blur transition hover:bg-[#6d3f51] sm:left-5 sm:h-14 sm:w-14"
          >
            {musicPlaying ? "Ⅱ" : "♫"}
          </button>

          {/* ====================================================== */}
          {/* 1. HOME                                                */}
          {/* ====================================================== */}

          <section
            id="home"
            className="wedding-section flex min-h-[90vh] items-center justify-center bg-cover bg-center text-white sm:min-h-screen"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(35,12,24,.78), rgba(80,30,49,.68)), url('${photos.hero}')`,
            }}
          >
            <div className="relative z-10 mx-auto flex w-full max-w-4xl min-w-0 flex-col items-center text-center">
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#ffe6e9] sm:text-xs sm:tracking-[0.4em]">
                A Love Story in Bloom
              </p>

              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-sm text-[#ffe6e9] sm:text-lg">
                محبت کی ایک خوبصورت داستان
              </p>

              <div className="mt-7 text-3xl text-[#f6d7dd]">❀</div>

              <p className="mt-4 font-serif text-xl italic text-white/90 sm:text-3xl">
                Together with our families
              </p>

              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-white/90 sm:text-lg">
                اپنے خاندانوں کی دعاؤں کے ساتھ
              </p>

              <h1 className="mt-7 w-full min-w-0 font-serif font-normal leading-[1.15]">
                <span className="block break-words text-[clamp(2rem,8vw,5.5rem)]">
                  {couple.bride}
                </span>

                <span className="wedding-script my-2 block text-[clamp(2.5rem,9vw,4.5rem)] leading-tight text-[#f2c4cf]">
                  &
                </span>

                <span className="block break-words text-[clamp(2rem,8vw,5.5rem)]">
                  {couple.groom}
                </span>
              </h1>

              <p lang="ur" dir="rtl" className="mt-5 max-w-full break-words font-urdu text-xl leading-relaxed text-[#ffe0e6] sm:text-3xl">
                {couple.brideUrdu} و {couple.groomUrdu}
              </p>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3 text-[#f2c4cf]">
                <span className="h-px w-12 bg-white/50" />
                ♡
                <span className="h-px w-12 bg-white/50" />
              </div>

              <p className="mt-6 text-[10px] uppercase tracking-[0.15em] sm:text-sm sm:tracking-[0.3em]">
                Invite you to share our special days
              </p>

              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-sm sm:text-lg">
                آپ کو ہماری خوشیوں میں شرکت کی دعوت دیتے ہیں
              </p>

              <p className="mt-5 font-serif text-2xl italic text-[#ffe0e6] sm:text-4xl">
                {couple.date}
              </p>

              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#ffe0e6] sm:text-xl">
                {couple.dateUrdu}
              </p>

              <a
                href="#invitation"
                className="mt-9 inline-flex min-h-11 items-center justify-center rounded-full border border-white/65 bg-white/10 px-8 py-3 text-xs font-semibold uppercase tracking-widest backdrop-blur transition hover:bg-white hover:text-[#744455]"
              >
                Explore Our Invitation ↓
              </a>
            </div>
          </section>

          {/* ====================================================== */}
          {/* 2. INVITATION                                          */}
          {/* ====================================================== */}

          <section
            id="invitation"
            className="wedding-section bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(255,248,247,.88), rgba(255,248,247,.95)), url('${photos.flowers}')`,
            }}
          >
            <div className="mx-auto w-full max-w-3xl rounded-t-[35%] rounded-b-[2rem] p-2 sm:rounded-t-[48%]">
              <div className="floral-frame wedding-glass rounded-t-[35%] rounded-b-[1.5rem] px-5 pb-10 pt-12 text-center sm:rounded-t-[48%] sm:px-16 sm:pb-16 sm:pt-20">
                <p className="wedding-script text-4xl text-[#b66f84] sm:text-6xl">
                  With Love & Blessings
                </p>

                <p lang="ur" dir="rtl" className="mt-3 font-urdu text-xl text-[#b66f84]">
                  محبت اور دعاؤں کے ساتھ
                </p>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b46c82]">
                  The Pleasure of Your Company
                </p>

                <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">
                  آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی
                </p>

                <h2 className="mt-5 font-serif text-3xl italic text-[#633d4c] sm:text-5xl">
                  A Beautiful New Beginning
                </h2>

                <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#633d4c]">
                  ایک خوبصورت نئے سفر کا آغاز
                </h3>

                <FloralDivider />

                <p className="mx-auto max-w-xl text-sm leading-8 text-[#856e76] sm:text-base">
                  With immense joy, we invite you to the wedding celebration of our beloved daughter, Misha Shehzadi. Your presence and blessings will make these precious moments even more memorable.
                </p>

                <p lang="ur" dir="rtl" className="mx-auto mt-4 max-w-xl font-urdu text-base leading-9 text-[#856e76]">
                  نہایت خوشی کے ساتھ ہم آپ کو اپنی پیاری بیٹی {couple.brideUrdu} کی شادی کی تقریبات میں شرکت کی دعوت دیتے ہیں۔ آپ کی موجودگی اور دعائیں ہماری خوشیوں کو دوبالا کر دیں گی۔
                </p>

                <p className="wedding-script mt-8 text-3xl text-[#a85e77] sm:text-4xl">
                  {couple.bride} & {couple.groom}
                </p>

                <p lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-[#a85e77]">
                  {couple.brideUrdu} و {couple.groomUrdu}
                </p>
              </div>
            </div>
          </section>

          {/* ====================================================== */}
          {/* 3. COUNTDOWN                                           */}
          {/* ====================================================== */}

          <section
            id="countdown"
            className="wedding-section flex min-h-[650px] items-center justify-center bg-cover bg-center text-center"
            style={{
              backgroundImage: `linear-gradient(rgba(100,49,68,.9), rgba(70,34,49,.93)), url('${photos.table}')`,
            }}
          >
            <div className="mx-auto w-full max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f2c4cf] sm:text-xs">
                Save the Date
              </p>

              <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#f2c4cf]">
                تاریخ یاد رکھیے
              </p>

              <h2 className="mt-5 font-serif text-3xl text-white sm:text-5xl">
                Until We Say I Do
              </h2>

              <h3 lang="ur" dir="rtl" className="mt-3 font-urdu text-2xl text-white">
                ہماری شادی میں باقی وقت
              </h3>

              <p className="mt-3 font-serif text-lg italic text-white/70">
                The Countdown to Our Forever
              </p>

              <div className="mx-auto mt-10 grid w-full max-w-2xl grid-cols-4 gap-2 sm:mt-14 sm:gap-5">
                {(
                  [
                    ["Days", "دن", remaining.days],
                    ["Hours", "گھنٹے", remaining.hours],
                    ["Minutes", "منٹ", remaining.minutes],
                    ["Seconds", "سیکنڈ", remaining.seconds],
                  ] as const
                ).map(([label, labelUrdu, value]) => (
                  <div
                    key={label}
                    className="min-w-0 rounded-xl border border-white/20 bg-white/10 px-1 py-5 backdrop-blur-sm sm:rounded-3xl sm:py-8"
                  >
                    <p className="font-serif text-xl text-white sm:text-5xl">
                      {String(value).padStart(2, "0")}
                    </p>

                    <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#f2c4cf] sm:mt-4 sm:text-[10px] sm:tracking-[0.2em]">
                      {label}
                    </p>

                    <p lang="ur" dir="rtl" className="mt-1 font-urdu text-xs text-white/90 sm:text-sm">
                      {labelUrdu}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 font-serif text-lg italic text-white/75">
                We cannot wait to celebrate with you.
              </p>

              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-lg text-white/75">
                ہمیں آپ کے ساتھ خوشیاں منانے کا بے صبری سے انتظار ہے۔
              </p>
            </div>
          </section>

          {/* ====================================================== */}
          {/* 4. EVENTS                                              */}
          {/* ====================================================== */}

          <section id="events" className="wedding-section bg-[#fff8f7]">
            <SectionHeading
              eyebrow="Please Join Us"
              eyebrowUrdu="تقریبات میں شرکت فرمائیں"
              title="Our Wedding Events"
              titleUrdu="ہماری شادی کی تقریبات"
              description={`${events.length} special celebrations, each with its own magic. Save your favorite moments to your calendar.`}
              descriptionUrdu={`${events.length} خوبصورت تقریبات، ہر تقریب اپنی جگہ خاص۔ تاریخیں اپنے کیلنڈر میں محفوظ کر لیں۔`}
            />

            <div className={`mx-auto grid w-full gap-6 ${events.length >= 3 ? "max-w-6xl md:grid-cols-2 lg:grid-cols-3" : "max-w-4xl md:grid-cols-2"}`}>
              {events.map((event) => (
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

                    <span className="absolute bottom-5 left-0 right-0 text-center font-serif text-4xl text-white">
                      {event.symbol}
                    </span>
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

                    <h3 className="mt-2 font-serif text-3xl text-[#633d4c]">
                      {event.title}
                    </h3>

                    <h4 lang="ur" dir="rtl" className="mt-2 font-urdu text-2xl text-[#633d4c]">
                      {event.titleUrdu}
                    </h4>

                    <p className="mt-3 text-sm leading-6 text-[#856e76]">
                      {event.description}
                    </p>

                    <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm leading-8 text-[#856e76]">
                      {event.descriptionUrdu}
                    </p>

                    <div className="mt-5 space-y-4 border-t border-[#f1e2e5] pt-5 text-sm leading-6 text-[#725761]">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">◷</span>
                        <div className="min-w-0">
                          <Bi en={event.time} ur={event.timeUrdu} />
                        </div>
                      </div>

                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">⌖</span>
                        <div className="min-w-0 break-words">
                          <Bi en={event.venue} ur={event.venueUrdu} />
                        </div>
                      </div>

                      <div className="flex min-w-0 items-start gap-3">
                        <span className="shrink-0 text-lg text-[#b46c82]">✧</span>
                        <div className="min-w-0">
                          <Bi en={event.dress} ur={event.dressUrdu} />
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
          </section>

          {/* ====================================================== */}
          {/* 5. FAMILIES                                            */}
          {/* ====================================================== */}

          <section
            id="families"
            className="wedding-section bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(255,240,242,.9), rgba(255,248,247,.95)), url('${photos.flowers}')`,
            }}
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

            <p className="mt-8 text-center font-serif text-xl italic text-[#9c687a]">
              Two Families United by Love
            </p>

            <p lang="ur" dir="rtl" className="mt-3 text-center font-urdu text-xl text-[#9c687a]">
              محبت کے رشتے میں بندھے دو خاندان
            </p>
          </section>

          {/* ====================================================== */}
          {/* 6. VENUES                                              */}
          {/* ====================================================== */}

          <section id="location" className="wedding-section bg-[#fff8f7]">
            <SectionHeading
              eyebrow="We Saved You a Place"
              eyebrowUrdu="ہم نے آپ کے لیے جگہ رکھی ہے"
              title="Wedding Venues"
              titleUrdu="تقریبات کے مقامات"
              description="Find each celebration with ease. Open the map for directions to your event."
              descriptionUrdu="ہر تقریب کا مقام آسانی سے معلوم کریں۔ راستہ دیکھنے کے لیے نقشہ کھولیں۔"
            />

            <div className={`mx-auto grid w-full gap-6 ${venueCards.length >= 3 ? "max-w-6xl md:grid-cols-2 lg:grid-cols-3" : "max-w-4xl md:grid-cols-2"}`}>
              {venueCards.map((venue) => {
                const event = events.find((item) => item.title === venue.eventTitle);

                return (
                  <article
                    key={venue.eventTitle}
                    className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#efd9de] bg-white shadow-[0_12px_40px_rgba(113,63,79,.07)]"
                  >
                    <div className="relative h-56 overflow-hidden bg-[#f7e8eb]">
                      <iframe
                        title={`${venue.venueName} Google Maps`}
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&z=17&output=embed`}
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />

                      <span className="absolute left-3 top-3 max-w-[90%] rounded-full border border-white/70 bg-white/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#96566c] sm:left-4 sm:px-4">
                        {venue.accent}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-5 py-7 text-center sm:px-6">
                      <p className="font-serif text-sm italic tracking-[0.2em] text-[#bd7e91]">
                        — {venue.number} —
                      </p>

                      <h3 className="mt-3 font-serif text-2xl text-[#633d4c]">
                        {venue.eventTitle}
                      </h3>

                      <h4 lang="ur" dir="rtl" className="mt-2 font-urdu text-xl text-[#633d4c]">
                        {event?.titleUrdu}
                      </h4>

                      <FloralDivider />

                      <h5 className="text-sm font-semibold leading-relaxed text-[#725761]">
                        {venue.venueName}
                      </h5>

                      <p lang="ur" dir="rtl" className="mt-2 font-urdu text-lg text-[#725761]">
                        {venue.venueUrdu}
                      </p>

                      <p className="mt-2 text-sm text-[#987f87]">{venue.address}</p>

                      <p lang="ur" dir="rtl" className="mt-1 font-urdu text-sm text-[#987f87]">
                        {venue.addressUrdu}
                      </p>

                      {event && (
                        <div className="mt-5 border-t border-[#f1e2e5] pt-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b46c82]">
                            Event Details
                          </p>

                          <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm text-[#b46c82]">
                            تقریب کی تفصیل
                          </p>

                          <div className="mt-3 text-sm text-[#725761]">
                            <Bi en={event.time} ur={event.timeUrdu} />
                          </div>

                          <div className="mt-3 text-sm text-[#725761]">
                            <Bi en={event.dress} ur={event.dressUrdu} />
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

            <p className="mt-9 text-center font-serif text-lg italic text-[#9c687a]">
              Your presence will make our celebrations even more special.
            </p>

            <p lang="ur" dir="rtl" className="mt-3 text-center font-urdu text-lg text-[#9c687a]">
              آپ کی شرکت ہماری خوشیوں کو مزید خاص بنا دے گی۔
            </p>
          </section>

          {/* ====================================================== */}
          {/* 7. CLOSING                                             */}
          {/* ====================================================== */}

          <section
            id="closing"
            className="wedding-section flex min-h-[750px] items-center justify-center bg-cover bg-center text-white sm:min-h-screen"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(35,12,24,.92), rgba(80,30,49,.90)), url('${photos.hero}')`,
            }}
          >
            <div className="relative z-10 mx-auto flex w-full max-w-3xl min-w-0 flex-col items-center text-center">
              <p className="wedding-script max-w-full break-words text-3xl leading-relaxed text-[#f2c4cf] sm:text-5xl md:text-6xl">
                And So, Forever Begins
              </p>

              <p lang="ur" dir="rtl" className="mt-4 max-w-full font-urdu text-xl leading-relaxed text-[#f2c4cf] sm:text-2xl">
                اور یوں ہمیشہ کے سفر کا آغاز ہوتا ہے
              </p>

              <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f2c4cf] sm:text-xs sm:tracking-[0.3em]">
                One Love. One Promise.
              </p>

              <p lang="ur" dir="rtl" className="mt-3 font-urdu text-base text-[#f2c4cf] sm:text-lg">
                ایک محبت، ایک وعدہ
              </p>

              <h2 className="mt-7 w-full min-w-0 break-words font-serif text-3xl italic leading-relaxed sm:text-5xl md:text-6xl">
                {couple.bride}
                <span className="text-[#f2c4cf]"> & </span>
                {couple.groom}
              </h2>

              <p lang="ur" dir="rtl" className="mt-4 max-w-full break-words font-urdu text-xl leading-relaxed text-[#f2c4cf] sm:text-2xl">
                {couple.brideUrdu} و {couple.groomUrdu}
              </p>

              <p className="mx-auto mt-6 w-full max-w-md px-2 text-sm leading-8 text-white/80 sm:text-base">
                We feel blessed to begin this journey together, and we cannot wait to celebrate with you.
              </p>

              <p lang="ur" dir="rtl" className="mx-auto mt-3 w-full max-w-md px-2 font-urdu text-sm leading-9 text-white/80 sm:text-base">
                ہم اپنے اس نئے سفر کے آغاز پر اللہ کے شکر گزار ہیں اور آپ کے ساتھ یہ خوشیاں منانے کے منتظر ہیں۔
              </p>

              <a
                href="#home"
                className="mt-9 inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-[#744052]"
              >
                Back to Start ↑
              </a>

              <div className="mx-auto mt-12 h-px w-16 bg-[#f2c4cf]/40" />

              <p className="mt-6 max-w-full px-2 text-[9px] uppercase tracking-[0.2em] text-white/55">
                Made with love for our special day · 2027
              </p>
            </div>
          </section>

          {/* FOOTER */}

          <footer className="bg-[#3c1c2b] px-4 py-7 text-center text-white/70">
            <p className="font-serif text-sm">
              {couple.bride} & {couple.groom}
            </p>

            <p className="mt-2 text-[10px] tracking-widest">
              JANUARY 07–09, 2027 · GUJRANWALA
            </p>

            <p lang="ur" dir="rtl" className="mt-2 font-urdu text-sm">
              آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی
            </p>
          </footer>
        </>
      )}
    </main>
  );
}