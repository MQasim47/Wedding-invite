// ============================================================================
// CONFIG — the single source of truth for all wedding invitation content.
//
// To personalize this site with real details, edit ONLY this file and
// replace the placeholder assets in /public (images, audio, favicon).
// Never edit component/animation code to change content, text, or colors.
// ============================================================================

export const config = {
  // "en" | "fr" | "bilingual" — bilingual renders an EN/FR toggle button and
  // auto-detects the guest's starting language from their browser, then
  // remembers their choice (see src/i18n.js resolveInitialLanguage).
  language: "bilingual",

  couple: {
    partner1: "Dalida",
    partner2: "Aimé",
    initials: "D&A",
    tagline: {
      en: "are getting married",
      fr: "se marient",
    },
    // Shown in the "Our Story" section, in an elegant frame. Points at the
    // optimized WebP copy produced by `npm run optimize:photos` — never the
    // raw original. `position` is a CSS object-position value, tuned per
    // photo so faces stay in frame when cropped to the frame's aspect ratio.
    // front-pic.webp since 2026-12-05 (the previous photo, first-photo.webp,
    // is still in the repo, unreferenced). Full-length portrait: 50% keeps
    // both their heads and their feet inside the 4:5 frame.
    photo: {
      src: "/images/couple/optimized/front-pic.webp",
      alt: {
        en: "Dalida and Aimé beside a leather chair, she in a black and white gown",
        fr: "Dalida et Aimé près d'un fauteuil en cuir, elle en robe noire et blanche",
      },
      position: "center 50%",
    },
  },

  // ISO 8601 with timezone offset. Drives the countdown, calendar, and the
  // .ics file. This is the ceremony start time — the .ics event runs from
  // here through the end of the reception (see src/utils/ics.js).
  weddingDate: "2026-12-05T15:00:00-05:00",
  timezoneLabel: "EST",
  // Literal bilingual display strings (not derived from Intl formatting) so
  // the exact wording/punctuation is guaranteed on both languages.
  weddingDateDisplay: {
    en: "Saturday · December 5, 2026",
    fr: "samedi 5 décembre 2026",
  },

  welcomeMessage: {
    en: [
      "With hearts full of love and joy, we invite you to celebrate with us as we begin one of the most beautiful chapters of our lives together.",
      "Your presence will make our special day even more meaningful and unforgettable.",
    ],
    fr: [
      "Le cœur rempli d'amour et de joie, nous vous invitons à célébrer avec nous le début de l'un des plus beaux chapitres de notre vie.",
      "Votre présence rendra cette journée encore plus précieuse et inoubliable.",
    ],
  },

  // Each item can carry its own venue (via venueIndex, into the venues array
  // below), dress code, and an optional extra note — all shown in the
  // timeline, and dress codes are also rolled up under the matching venue
  // card in the Venue section. A dress code is either plain bilingual text,
  // or { heading, style, detail, swatches? } for the fuller timeline block
  // (the venue card shows just its `style`).
  // The program's days, in order. The schedule section groups schedule[].day
  // (an index into this array) under these headings on the timeline, and the
  // calendar highlights every date listed here (the first, full-size; the
  // rest, smaller — see sections/calendar.js). Adding a third day needs only
  // a new entry here plus schedule items pointing at it — no code changes.
  weddingDays: [
    {
      date: "2026-12-05",
      heading: { en: "Saturday, December 5", fr: "Samedi 5 décembre" },
      shortLabel: { en: "Wedding Day", fr: "Jour du mariage" },
    },
    {
      date: "2026-12-06",
      heading: { en: "Sunday, December 6", fr: "Dimanche 6 décembre" },
      shortLabel: { en: "Barbecue", fr: "Barbecue" },
    },
  ],

  // `day` is an index into weddingDays above, so the timeline can group
  // events under the right day heading. `icsStart` (ISO 8601 with offset) is
  // only needed for an event not already covered by the main ceremony-to-
  // reception .ics block (see utils/ics.js) — it opts an item into its own
  // separate calendar entry.
  schedule: [
    {
      day: 0,
      time: { en: "3:00 PM", fr: "15h00" },
      title: { en: "Wedding Ceremony", fr: "Cérémonie de mariage" },
      icon: "rings",
      venueIndex: 0,
      dressCode: {
        heading: { en: "Daytime", fr: "Journée" },
        style: { en: "Glamorous & Sophisticated", fr: "Glamour & raffiné" },
        detail: {
          en: "Gentlemen: Black · Ladies: Pink or Green",
          fr: "Messieurs : noir · Mesdames : rose ou vert",
        },
        // The guests' outfit colours, one list per " · " segment of `detail`
        // (gentlemen, then ladies), shown as small dots after that segment —
        // deliberately not theme tokens (green appears nowhere else on the
        // site), so changing the palette never changes what guests wear.
        swatches: [["#111111"], ["#F2A0BE", "#2E7D4F"]],
      },
      note: {
        en: "Ladies: English-style hats encouraged",
        fr: "Mesdames : chapeaux à l'anglaise bienvenus",
      },
    },
    {
      day: 0,
      time: { en: "4:30 PM", fr: "16h30" },
      title: { en: "Cocktail", fr: "Cocktail" },
      icon: "glasses",
      venueIndex: 0,
    },
    {
      day: 0,
      time: { en: "8:00 PM", fr: "20h00" },
      title: { en: "Wedding Reception", fr: "Réception" },
      icon: "dinner",
      venueIndex: 1,
      dressCode: {
        heading: { en: "Evening", fr: "Soirée" },
        style: { en: "Chic & Elegant", fr: "Chic & élégant" },
        detail: {
          en: "Dress to impress for an elegant evening celebration.",
          fr: "Habillez-vous avec élégance pour une soirée de fête.",
        },
      },
    },
    {
      day: 1,
      time: { en: "1:00 PM", fr: "13h00" },
      title: { en: "Barbecue", fr: "Barbecue" },
      icon: "grill",
      venueIndex: 0,
      dressCode: { en: "All white", fr: "Tout en blanc" },
      icsStart: "2026-12-06T13:00:00-05:00",
    },
  ],

  // heading/label are bilingual (or a plain string when identical in both
  // languages). Index here is what schedule[].venueIndex points at.
  venues: [
    {
      heading: { en: "Ceremony, Cocktail & Barbecue", fr: "Cérémonie, cocktail et barbecue" },
      label: null,
      address: "11010 North Riding Rd, Upper Marlboro, MD 20772",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=11010+North+Riding+Rd+Upper+Marlboro+MD+20772",
    },
    {
      heading: { en: "DMV Events Center", fr: "DMV Events Center" },
      label: { en: "Reception", fr: "Réception" },
      address: "6545 Annapolis Rd, Hyattsville, MD 20784",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=DMV+Events+Center+6545+Annapolis+Rd+Hyattsville+MD+20784",
    },
  ],

  // One practical line shown under the venue cards, alongside the dress
  // codes, on every invitation (with or without a ?i= code). Set to null to
  // remove it. Marked notranslate on render so browser auto-translation
  // never rewrites the client's exact wording.
  venueNote: {
    en: "Adults only. We kindly ask that children do not attend.",
    fr: "Réservé aux adultes. Nous vous prions de ne pas amener d'enfants.",
  },

  // Dedicated section between "Our Story" and the calendar. Leave `photo`
  // empty for a drawn silhouette placeholder — drop a real optimized photo
  // path in later (see couple.photo above for the pipeline). An entry with
  // `lead: true` (the Maid of Honor / Best Man) is shown larger, on a row of
  // its own with a double gold ring; everyone else sits in a grid beneath.
  // Add more entries as the client sends them; each needs a square
  // face-centered photo (see public/images/wedding-party/README.md).
  weddingParty: {
    enabled: true,
    bridesmaids: [
      { name: "Rita", role: { en: "Maid of Honor", fr: "Témoin de la mariée" }, photo: "/images/wedding-party/rita.webp", lead: true },
      { name: "Irene", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/irene.webp" },
      { name: "Lovelyn", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/lovelyn.webp" },
      { name: "Liliane", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/liliane.webp" },
      { name: "Marie", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/marie.webp" },
      { name: "Nadège", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/nadege.webp" },
      { name: "Vanilla", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/vanilla.webp" },
      { name: "Ange", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/ange.webp", alt: { en: "Portrait of Ange, bridesmaid", fr: "Portrait d'Ange, demoiselle d'honneur" } },
      { name: "Lizzy", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/lizzy.webp", alt: { en: "Portrait of Lizzy, bridesmaid", fr: "Portrait de Lizzy, demoiselle d'honneur" } },
      { name: "Vanessa", role: { en: "Bridesmaid", fr: "Demoiselle d'honneur" }, photo: "/images/wedding-party/vanessa.webp", alt: { en: "Portrait of Vanessa, bridesmaid", fr: "Portrait de Vanessa, demoiselle d'honneur" } },
    ],
    groomsmen: [
      { name: "Franck", role: { en: "Best Man", fr: "Témoin du marié" }, photo: "/images/wedding-party/franck.webp", lead: true },
      { name: "Rodrigue", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/rodrigue.webp" },
      { name: "Roger", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/roger.webp" },
      { name: "Pecos", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/pecos.webp" },
      { name: "Arnaud", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/arnaud.webp" },
      { name: "Serge", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/serge.webp" },
      { name: "George", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/george.webp" },
      { name: "Dipie", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/dipie.webp", alt: { en: "Portrait of Dipie, groomsman", fr: "Portrait de Dipie, garçon d'honneur" } },
      { name: "Ceverin", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/ceverin.webp", alt: { en: "Portrait of Ceverin, groomsman", fr: "Portrait de Ceverin, garçon d'honneur" } },
      { name: "Micheal", role: { en: "Groomsman", fr: "Garçon d'honneur" }, photo: "/images/wedding-party/micheal.webp", alt: { en: "Portrait of Micheal, groomsman", fr: "Portrait de Micheal, garçon d'honneur" } },
    ],
  },

  closingMessage: {
    en: "Two hearts, two lives, one promise forever.",
    fr: "Deux cœurs, deux vies, une seule promesse pour toujours.",
  },

  theme: {
    background: "#FFFCFA",
    surface: "#FCEFF3",
    text: "#3E2A2E",
    primary: "#D06C90", // clear, bright pink — fills, hearts, borders, ornaments, large script headings. Never white/small text — only ~3.3:1 against white.
    primaryDeep: "#9E3A60", // deeper pink — buttons/badges/fills carrying white or small text, links, pressed states
    accent: "#C9A227",
    accentSoft: "#E5CE9A",
    envelope: "#F2A8C0",
  },

  // Interior decoration — the envelope's damask-and-gold language carried
  // inside the invitation. Each piece is independent: set any of them to
  // false to switch it off (the page then looks exactly as it did before).
  decor: {
    damaskWatermark: true, // the envelope's damask as a very faint gold watermark behind the whole page
    cornerFlourishes: true, // ornate gold corner brackets that draw in on the major sections
    monogram: true, // the D&A crest: once above the names in the hero, once in the closing
    paperTexture: true, // an ivory paper grain, and a soft embossed shadow on frames and cards
    damaskOpacity: 0.04, // watermark strength: 0.03–0.05 stays a whisper
  },

  music: {
    // Plays the tracks in order and loops (a single track just repeats) —
    // starts on the envelope tap (a real user gesture, so autoplay is never
    // blocked) with a short fade-in. See vite.config.js for the build-time
    // check that hides the music button entirely if a listed file is
    // missing on disk.
    enabled: true,
    tracks: ["/audio/perfect.mp3"],
  },

  // Replies go to the guest-system's Supabase database, keyed by each
  // guest's personal invitation code (?i=<code>). The deadline and each
  // invitation's guest limit live there too (settings.rsvp_deadline and
  // invitations.authorized_guests), so the client changes them from the
  // dashboard — not here. Connection details: VITE_SUPABASE_URL and
  // VITE_SUPABASE_ANON_KEY (see .env.example).
  rsvp: {
    enabled: true,
  },

  extras: {
    gallery: {
      enabled: true,
      // Each item: { src, alt: { en, fr }, position }. `position` is a CSS
      // object-position value tuned per photo so faces stay in frame at
      // narrow viewport widths. Sources point at the optimized WebP copies
      // (see couple.photo above and README's photo pipeline section).
      images: [
        // Photoshoot set (shoot-01..20), the only photos shown since 2026-12-05.
        // 864px-wide WebP, q75, trimmed of screenshot chrome; positions
        // checked per photo at 390px.
        {
          src: "/images/couple/optimized/shoot-01.webp",
          alt: { en: "Dalida and Aimé hand in hand on grand stone steps", fr: "Dalida et Aimé main dans la main sur un grand escalier de pierre" },
          position: "47% center",
        },
        {
          src: "/images/couple/optimized/shoot-02.webp",
          alt: { en: "Dalida and Aimé walking hand in hand down the steps", fr: "Dalida et Aimé descendant les marches main dans la main" },
          position: "44% center",
        },
        {
          src: "/images/couple/optimized/shoot-03.webp",
          alt: { en: "Dalida and Aimé posing on the steps, she in a black and white gown", fr: "Dalida et Aimé posant sur les marches, elle en robe noire et blanche" },
          position: "0% center",
        },
        {
          src: "/images/couple/optimized/shoot-04.webp",
          alt: { en: "Dalida and Aimé side by side on the stone steps", fr: "Dalida et Aimé côte à côte sur les marches de pierre" },
          position: "12% center",
        },
        {
          src: "/images/couple/optimized/shoot-05.webp",
          alt: { en: "Aimé looking up at Dalida on a marble staircase", fr: "Aimé levant les yeux vers Dalida dans un escalier de marbre" },
          position: "27% center",
        },
        {
          src: "/images/couple/optimized/shoot-06.webp",
          alt: { en: "Aimé in a white embellished jacket holding Dalida in an emerald gown", fr: "Aimé en veste blanche brodée enlaçant Dalida en robe émeraude" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-07.webp",
          alt: { en: "Dalida and Aimé holding hands, she in a black ruffled gown", fr: "Dalida et Aimé se tenant la main, elle en robe noire à volants" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-08.webp",
          alt: { en: "Dalida leaning into Aimé, in an emerald gown", fr: "Dalida blottie contre Aimé, en robe émeraude" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-09.webp",
          alt: { en: "Dalida and Aimé sharing a kiss before a green backdrop", fr: "Dalida et Aimé échangeant un baiser devant un fond vert" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-10.webp",
          alt: { en: "Dalida in a black and white gown before a green backdrop", fr: "Dalida en robe noire et blanche devant un fond vert" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-11.webp",
          alt: { en: "Dalida in a black and white gown with a flowing train", fr: "Dalida en robe noire et blanche à longue traîne" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-12.webp",
          alt: { en: "Dalida and Aimé standing together beside a leather chair", fr: "Dalida et Aimé debout près d'un fauteuil en cuir" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-13.webp",
          alt: { en: "Dalida and Aimé sharing a kiss", fr: "Dalida et Aimé échangeant un baiser" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-14.webp",
          alt: { en: "Dalida and Aimé kissing beside a leather chair", fr: "Dalida et Aimé s'embrassant près d'un fauteuil en cuir" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-15.webp",
          alt: { en: "Dalida and Aimé standing together before a green backdrop", fr: "Dalida et Aimé debout devant un fond vert" },
          position: "0% center",
        },
        {
          src: "/images/couple/optimized/shoot-16.webp",
          alt: { en: "Aimé seated in a leather chair with Dalida standing beside him", fr: "Aimé assis dans un fauteuil en cuir, Dalida debout à ses côtés" },
          position: "54% center",
        },
        {
          src: "/images/couple/optimized/shoot-17.webp",
          alt: { en: "Aimé seated with Dalida beside him before a green backdrop", fr: "Aimé assis, Dalida à ses côtés devant un fond vert" },
          position: "69% center",
        },
        {
          src: "/images/couple/optimized/shoot-18.webp",
          alt: { en: "Dalida and Aimé kissing beside a leather chair", fr: "Dalida et Aimé s'embrassant près d'un fauteuil en cuir" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-19.webp",
          alt: { en: "Dalida in a black gown beside a vase of dried flowers", fr: "Dalida en robe noire près d'un vase de fleurs séchées" },
          position: "center 0%",
        },
        {
          src: "/images/couple/optimized/shoot-20.webp",
          alt: { en: "Dalida in a black ruffled gown", fr: "Dalida en robe noire à volants" },
          position: "0% center",
        },
        // shoot-21 is the same photo as the Our Story photo (front-pic.webp),
        // so it is left out of the gallery.
        // {
        //   src: "/images/couple/optimized/shoot-21.webp",
        //   alt: { en: "Dalida and Aimé beside a leather chair, she in a black and white gown", fr: "Dalida et Aimé près d'un fauteuil en cuir, elle en robe noire et blanche" },
        //   position: "center 0%",
        // },
        // Previous gallery photos, removed at the client's request on
        // 2026-12-05. The files are still in public/images/couple/optimized/;
        // uncomment these entries to show them again.
        // {
        //   src: "/images/couple/optimized/first-photo.webp",
        //   alt: { en: "Dalida and Aimé in elegant black formal wear", fr: "Dalida et Aimé en tenue formelle noire élégante" },
        //   position: "center",
        // },
        // {
        //   src: "/images/couple/optimized/couple-1.webp",
        //   alt: { en: "Aimé in a formal white tuxedo", fr: "Aimé en smoking blanc" },
        //   position: "center 12%",
        // },
        // {
        //   src: "/images/couple/optimized/couple-2.webp",
        //   alt: { en: "Dalida and Aimé in elegant white attire", fr: "Dalida et Aimé en tenue blanche élégante" },
        //   position: "center 15%",
        // },
        // {
        //   src: "/images/couple/optimized/couple-3.webp",
        //   alt: { en: "Dalida and Aimé in gold-embroidered attire", fr: "Dalida et Aimé en tenue brodée dorée" },
        //   position: "center 15%",
        // },
        // {
        //   src: "/images/couple/optimized/couple-4.webp",
        //   alt: { en: "Dalida and Aimé, close together", fr: "Dalida et Aimé, tout près l'un de l'autre" },
        //   position: "center 25%",
        // },
        // {
        //   src: "/images/couple/optimized/couple-5.webp",
        //   alt: { en: "Dalida and Aimé sharing a kiss in matching white outfits", fr: "Dalida et Aimé échangeant un baiser en tenues blanches assorties" },
        //   position: "center",
        // },
        // {
        //   src: "/images/couple/optimized/couple-6.webp",
        //   alt: { en: "Dalida and Aimé in matching white tees and caps", fr: "Dalida et Aimé en t-shirts blancs et casquettes assortis" },
        //   position: "center 15%",
        // },
        // {
        //   src: "/images/couple/optimized/couple-7.webp",
        //   alt: { en: "Dalida and Aimé in navy formal attire before a floral backdrop", fr: "Dalida et Aimé en tenue de soirée bleu marine devant un décor floral" },
        //   position: "center 15%",
        // },
      ],
    },
    dressCode: { enabled: false, text: { en: "", fr: "" } },
    gifts: { enabled: false, text: { en: "", fr: "" } },
  },

  // A small floating couple avatar that follows scroll. "image" (the
  // current choice) shows a real cropped photo — `alt` is only used for
  // this type. "svg" draws a built-in flat-style bride & groom in the
  // theme colors instead (leave `src` empty) — switching back to it needs
  // no code change, just type: "svg" here. "lottie" + `src` loads a
  // Lottie JSON/.lottie file (lottie-web is only ever loaded when type is
  // "lottie"). See README for details.
  companion: {
    enabled: true,
    type: "image", // "svg" | "lottie" | "image"
    src: "/images/couple/optimized/companion.webp",
    alt: { en: "Dalida & Aimé", fr: "Dalida et Aimé" },
    position: "bottom-left",
  },

  meta: {
    title: "Dalida & Aimé — Wedding Invitation · Invitation de mariage",
    description: "You're invited to our wedding on December 5, 2026 · Vous êtes invité(e) à notre mariage le 5 décembre 2026",
    ogImage: "/images/og-image.jpg", // 1200x630 — regenerate with `npm run generate:og` if names/date change, see README
    siteUrl: "https://www.dalidaetaime.com",
  },
};
