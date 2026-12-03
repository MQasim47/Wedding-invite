import "../checkin/checkin.css";
import { config } from "../config.js";
import { applyTheme } from "../animations/theme.js";
import { el } from "../utils/dom.js";
import { rpc } from "../utils/supabase.js";
import { extractCode, readPassCode, rememberPassCode, forgetPassCode } from "../utils/code.js";

// ============================================================================
// Entrance check-in from the printed poster: /entrance/?e=<poster key>
//
// The poster's QR never changes, so it proves nothing about where the guest
// is. Instead the server accepts check-ins through it only while an admin
// has the door open (arrivals screen), rate-limits by IP, and always needs
// the guest's invitation code. The code comes from what this browser
// remembered from their personal link, or what they type; it is only ever
// sent in the POST body of poster_guest_lookup / poster_check_in.
//
// The rotating staff-phone QR (/checkin/) is a separate page and untouched.
// ============================================================================

applyTheme();

const STR = {
  en: {
    title: "Welcome",
    noKey: "Please scan the QR code on the poster at the entrance with your phone camera.",
    invalidPoster: "This check-in code isn't recognised. Please see a member of the welcome team.",
    closed: "Check-in from the poster isn't open at the moment. Please see a member of the welcome team at the entrance.",
    checkAgain: "Check again",
    askCode: "Enter your invitation code",
    askCodeHelp: "8 characters — printed under the QR on your pass, or the end of your invitation link (…?i=XXXXXXXX). You can also paste the whole link.",
    codeInvalid: "That doesn't look like an invitation code. Check the 8 characters and try again.",
    notFound: "We couldn't check you in with that code. Please check it, or see a member of the welcome team.",
    continue: "Continue",
    checking: "One moment…",
    howMany: "How many of you are arriving now?",
    admits: (n) => (n === 1 ? "Your invitation is for 1 person." : `Your invitation is for up to ${n} people.`),
    checkIn: (n) => `Check in ${n} ${n === 1 ? "person" : "people"}`,
    notYou: "Not you? Use a different code",
    done: "You're checked in!",
    doneSub: (n, max) => `${n} of ${max} arrived. Enjoy the celebration!`,
    table: (nums) => (nums.length === 1 ? `Table ${nums[0]}` : `Tables ${nums.join(", ")}`),
    already: "You're already checked in",
    alreadySub: (n, max, time, staff) =>
      `${n} of ${max} checked in at ${time}${staff ? " by the welcome team" : ""}.`,
    alreadyMore: "If more of your party has just arrived, please see a member of the welcome team.",
    network: "No connection. Check your signal and try again, or show your pass to a member of the welcome team.",
    rateLimited: "Too many attempts from this network. Please wait a minute, or see a member of the welcome team.",
    server: "Something went wrong. Please try again, or show your pass to a member of the welcome team.",
    retry: "Try again",
    lang: "Français",
  },
  fr: {
    title: "Bienvenue",
    noKey: "Scannez le code QR de l'affiche à l'entrée avec l'appareil photo de votre téléphone.",
    invalidPoster: "Ce code d'enregistrement n'est pas reconnu. Adressez-vous à l'équipe d'accueil.",
    closed: "L'enregistrement par l'affiche n'est pas ouvert pour le moment. Adressez-vous à l'équipe d'accueil à l'entrée.",
    checkAgain: "Vérifier à nouveau",
    askCode: "Saisissez votre code d'invitation",
    askCodeHelp: "8 caractères, imprimés sous le QR de votre pass ou à la fin de votre lien d'invitation (…?i=XXXXXXXX). Vous pouvez aussi coller le lien complet.",
    codeInvalid: "Ce n'est pas un code d'invitation valide. Vérifiez les 8 caractères et réessayez.",
    notFound: "Nous n'avons pas pu vous enregistrer avec ce code. Vérifiez-le ou adressez-vous à l'équipe d'accueil.",
    continue: "Continuer",
    checking: "Un instant…",
    howMany: "Combien êtes-vous à arriver maintenant ?",
    admits: (n) => (n === 1 ? "Votre invitation est valable pour 1 personne." : `Votre invitation est valable jusqu'à ${n} personnes.`),
    checkIn: (n) => `Enregistrer ${n} personne${n === 1 ? "" : "s"}`,
    notYou: "Ce n'est pas vous ? Utiliser un autre code",
    done: "Vous êtes enregistré(e) !",
    doneSub: (n, max) => `${n} sur ${max} arrivé(s). Belle fête !`,
    table: (nums) => (nums.length === 1 ? `Table ${nums[0]}` : `Tables ${nums.join(", ")}`),
    already: "Vous êtes déjà enregistré(e)",
    alreadySub: (n, max, time, staff) =>
      `${n} sur ${max} enregistré(s) à ${time}${staff ? " par l'équipe d'accueil" : ""}.`,
    alreadyMore: "Si d'autres personnes de votre groupe viennent d'arriver, adressez-vous à l'équipe d'accueil.",
    network: "Pas de connexion. Vérifiez votre réseau et réessayez, ou montrez votre pass à l'équipe d'accueil.",
    rateLimited: "Trop de tentatives depuis ce réseau. Patientez une minute ou adressez-vous à l'équipe d'accueil.",
    server: "Une erreur s'est produite. Réessayez ou montrez votre pass à l'équipe d'accueil.",
    retry: "Réessayer",
    lang: "English",
  },
};

const root = document.getElementById("checkin");
const params = new URLSearchParams(window.location.search);
const posterKey = (params.get("e") || "").trim();

let lang = (() => {
  try {
    const stored = localStorage.getItem("wedding-lang");
    if (stored === "en" || stored === "fr") return stored;
  } catch {
    // ignore
  }
  return (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en";
})();
let langPicked = false;
let lastView = null;

function s() {
  return STR[lang];
}

function formatTime(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}

function show(view) {
  lastView = view;
  document.documentElement.lang = lang;
  const langBtn = el("button", { type: "button", class: "checkin-lang" }, s().lang);
  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "fr" : "en";
    langPicked = true;
    show(lastView);
  });
  const header = el("header", { class: "checkin-header" }, [
    el("p", { class: "checkin-couple" }, `${config.couple.partner1} & ${config.couple.partner2}`),
    langBtn,
  ]);
  root.replaceChildren(header, el("div", { class: "checkin-body" }, view()));
}

// Views take their text as a function so the language toggle re-renders
// them in the other language.
function message(kind, text, extra = []) {
  return () => [el("p", { class: `checkin-msg checkin-msg--${kind}`, "data-testid": `msg-${kind}` }, text()), ...extra.map((f) => f())];
}

function button(label, fn, ghost = true) {
  return () => {
    const b = el("button", { type: "button", class: ghost ? "checkin-btn checkin-btn--ghost" : "checkin-btn" }, label());
    b.addEventListener("click", fn);
    return b;
  };
}

function errorText(err) {
  const kind = err?.kind;
  if (kind === "network" || kind === "timeout") return s().network;
  if (kind === "rate_limited") return s().rateLimited;
  return s().server;
}

// Statuses every poster function can answer with before it looks at a code.
// Returns true when it handled the result.
function handleGate(result) {
  switch (result?.status) {
    case "door_closed":
      show(message("warn", () => s().closed, [button(() => s().checkAgain, start)]));
      return true;
    case "invalid_poster":
      show(message("error", () => s().invalidPoster));
      return true;
    case "rate_limited":
      show(message("warn", () => s().rateLimited, [button(() => s().retry, start)]));
      return true;
    default:
      return false;
  }
}

function askForCode(problem) {
  show(() => {
    const input = el("input", {
      class: "checkin-input",
      type: "text",
      inputmode: "text",
      autocapitalize: "characters",
      autocomplete: "off",
      spellcheck: "false",
      maxlength: "200",
      "aria-label": s().askCode,
    });
    const form = el("form", { class: "checkin-form" }, [
      el("label", { class: "checkin-label" }, s().askCode),
      input,
      el("p", { class: "checkin-help" }, s().askCodeHelp),
      problem ? el("p", { class: "checkin-msg checkin-msg--warn" }, problem()) : null,
      el("button", { type: "submit", class: "checkin-btn" }, s().continue),
    ]);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = extractCode(input.value);
      if (!code) return askForCode(() => s().codeInvalid);
      lookup(code);
    });
    setTimeout(() => input.focus(), 50);
    return [el("h1", { class: "checkin-title" }, s().title), form];
  });
}

function tableView(result) {
  const tables = Array.isArray(result?.tables) ? result.tables.filter((t) => t && Number.isFinite(t.number)) : [];
  if (tables.length === 0) return [];
  return [el("p", { class: "checkin-table", "data-testid": "guest-table" }, s().table(tables.map((t) => t.number)))];
}

function alreadyView(result) {
  return () => [
    el("div", { class: "checkin-badge checkin-badge--info" }, "✓"),
    el("h1", { class: "checkin-title", "data-testid": "already" }, s().already),
    el("p", { class: "checkin-name notranslate", translate: "no" }, result.display_name || ""),
    el("p", {}, s().alreadySub(result.arrived, result.max_guests, formatTime(result.checked_in_at), result.checked_in_by_staff)),
    ...tableView(result),
    el("p", { class: "checkin-help" }, s().alreadyMore),
  ];
}

function adoptLanguage(preferred) {
  if (!langPicked && (preferred === "en" || preferred === "fr")) lang = preferred;
}

async function lookup(code) {
  show(message("info", () => s().checking));
  let result;
  try {
    result = await rpc("poster_guest_lookup", { p_key: posterKey, p_code: code });
  } catch (err) {
    return show(message("error", () => errorText(err), [button(() => s().retry, () => lookup(code))]));
  }
  if (handleGate(result)) return;

  switch (result?.status) {
    case "not_found":
      if (readPassCode() === code) forgetPassCode();
      return askForCode(() => s().notFound);
    case "already_checked_in":
      rememberPassCode(code);
      adoptLanguage(result.preferred_language);
      return show(alreadyView(result));
    case "ready":
      rememberPassCode(code);
      adoptLanguage(result.preferred_language);
      return confirmView(code, result);
    default:
      return show(message("error", () => s().server, [button(() => s().retry, () => lookup(code))]));
  }
}

function confirmView(code, info) {
  let count = Math.min(Math.max(info.suggested_guests || 1, 1), info.max_guests);
  show(() => {
    const choices = el("div", { class: "checkin-choices", role: "group", "aria-label": s().howMany });
    const submit = el("button", { type: "button", class: "checkin-btn", "data-testid": "submit" });
    const paint = () => {
      choices.replaceChildren(
        ...Array.from({ length: info.max_guests }, (_, i) => {
          const n = i + 1;
          const b = el("button", { type: "button", class: "checkin-choice", "aria-pressed": String(n === count) }, String(n));
          b.addEventListener("click", () => {
            count = n;
            paint();
          });
          return b;
        }),
      );
      submit.textContent = s().checkIn(count);
    };
    paint();
    submit.addEventListener("click", () => checkIn(code, info, count));

    const notYou = el("button", { type: "button", class: "checkin-link" }, s().notYou);
    notYou.addEventListener("click", () => {
      forgetPassCode();
      askForCode(null);
    });

    return [
      el("h1", { class: "checkin-title" }, s().title),
      el("p", { class: "checkin-name notranslate", translate: "no", "data-testid": "guest-name" }, info.display_name),
      el("p", { class: "checkin-help" }, s().admits(info.max_guests)),
      el("p", { class: "checkin-label" }, s().howMany),
      choices,
      submit,
      notYou,
    ];
  });
}

async function checkIn(code, info, count) {
  show(message("info", () => s().checking));
  let result;
  try {
    result = await rpc("poster_check_in", { p_key: posterKey, p_code: code, p_guest_count: count });
  } catch (err) {
    return show(message("error", () => errorText(err), [button(() => s().retry, () => checkIn(code, info, count))]));
  }
  if (handleGate(result)) return;

  switch (result?.status) {
    case "checked_in":
      return show(() => [
        el("div", { class: "checkin-badge" }, "✓"),
        el("h1", { class: "checkin-title", "data-testid": "done" }, s().done),
        el("p", { class: "checkin-name notranslate", translate: "no" }, result.display_name),
        el("p", {}, s().doneSub(result.arrived, result.max_guests)),
        ...tableView(result),
      ]);
    case "already_checked_in":
      return show(alreadyView(result));
    case "not_found":
      forgetPassCode();
      return askForCode(() => s().notFound);
    case "invalid_guest_count":
      return confirmView(code, { ...info, max_guests: result.max_guests });
    default:
      return show(message("error", () => s().server, [button(() => s().retry, () => checkIn(code, info, count))]));
  }
}

// Start: is the poster valid and the door open? Only then look at a code.
async function start() {
  if (!posterKey) return show(message("info", () => s().noKey));
  show(message("info", () => s().checking));
  let result;
  try {
    result = await rpc("poster_status", { p_key: posterKey });
  } catch (err) {
    return show(message("error", () => errorText(err), [button(() => s().retry, start)]));
  }
  if (handleGate(result)) return;
  if (result?.status !== "open") {
    return show(message("error", () => s().server, [button(() => s().retry, start)]));
  }
  const code = readPassCode();
  if (code) lookup(code);
  else askForCode(null);
}

start();
