export const hero = {
  eyebrow: "Montaż wideo i motion design",
  lines: [
    [{ text: "MONTAŻ WIDEO", accent: false }],
    [
      { text: "KTÓRY MA ", accent: false },
      { text: "RYTM", accent: true },
    ],
  ],
  lead: "Krótkie i długie formy do social mediów: Reels, TikTok, Shorts i dłuższe filmy. Cięcie, rytm, dźwięk, kolor i motion design w Premiere Pro i After Effects.",
  primaryCta: { label: "Opisz projekt", href: "#kontakt" },
  secondaryCta: { label: "Zobacz realizacje", href: "#portfolio" },
  facts: [
    { label: "Narzędzia", value: "Premiere Pro · After Effects" },
    { label: "Zasięg", value: "Zdalnie — cała Polska" },
    { label: "Formaty", value: "Reels · TikTok · Shorts" },
  ],
} as const;

export const infoStripItems = [
  "Montaż wideo",
  "Motion design",
  "Reels i Shorts",
  "Napisy i animacje",
  "Korekcja kolorów",
  "Dźwięk i rytm",
] as const;

export const about = {
  label: "Za kadrem",
  title: "Wideo do social mediów",
  paragraphs: [
    "Zajmuję się montażem wideo i tworzeniem materiałów do mediów społecznościowych. Interesuje mnie kreatywna strona obrazu, dynamika montażu oraz detale, które sprawiają, że zwykły materiał staje się ciekawą historią.",
    "Swoje umiejętności rozwijam poprzez własne projekty i realizacje dla znajomych. Pracuję w Adobe Premiere Pro i After Effects, stale ucząc się nowych technik montażu, animacji i motion designu.",
    "Chcę tworzyć wideo dla firm, twórców i marek osobistych — dopracowane obrazem, rytmem i dźwiękiem.",
  ],
  signature: "Fotek",
  signatureNote: "FRAMES BY FOTEK",
  facts: [
    { label: "Programy", value: "Premiere Pro, After Effects" },
    { label: "Zasięg", value: "Zdalnie, cała Polska" },
    { label: "Fokus", value: "Krótkie formy, motion, social" },
  ],
} as const;

export const worksCopy = {
  label: "Portfolio",
  title: "Wybrane realizacje",
  description:
    "Każdy projekt to inne wyzwanie, pomysł i historia. Zobacz wybrane realizacje montażu i tworzenia materiałów wideo.",
  emptyLabel: "W przygotowaniu",
  emptyTitle: "Pierwsze realizacje pojawią się tutaj",
  emptyText:
    "Pracuję nad pierwszymi projektami, które trafią do tego miejsca. Jeśli chcesz zobaczyć materiały, które mogę pokazać już teraz — napisz do mnie.",
  emptyCta: "Napisz do mnie",
  emptyMeta: "Formaty: Reels, Shorts, dłuższe formy, motion design",
} as const;

export const servicesCopy = {
  label: "Usługi",
  title: "Montaż, motion i content",
  description:
    "Od pojedynczej rolki po dłuższą formę i oprawę motion. Zakres każdego projektu dopasowuję do celu i platformy.",
} as const;

export const audiencesCopy = {
  label: "Dla kogo",
  title: "Dla firm, twórców i marek osobistych",
  description:
    "Niezależnie od tego, czy prowadzisz lokalną firmę, kanał w internecie, klub sportowy czy markę osobistą — liczy się pomysł i dopracowany obraz.",
} as const;

export const processCopy = {
  label: "Proces",
  title: "Od pomysłu do gotowego wideo",
  description:
    "Pięć prostych kroków. Wiesz, na jakim etapie jest projekt i co dzieje się dalej.",
} as const;

export const toolsCopy = {
  label: "Narzędzia",
  title: "W czym pracuję",
  description:
    "Dwa programy, w których powstaje materiał — od pierwszego cięcia po ostatnią klatkę.",
} as const;

export const testimonialsCopy = {
  label: "Opinie",
  title: "Co mówią klienci",
} as const;

export const faqCopy = {
  label: "FAQ",
  title: "Pytania i odpowiedzi",
  description:
    "Krótko i konkretnie. Jeśli nie znajdziesz tu swojej odpowiedzi — napisz, chętnie wyjaśnię.",
  asideTitle: "Masz inne pytanie?",
  asideText:
    "Opisz swój pomysł w wiadomości. Odpowiem i zaproponuję kolejny krok.",
  asideCta: "Zadaj pytanie",
} as const;

export const contactCopy = {
  label: "Kontakt",
  title: "Masz pomysł na projekt?",
  description:
    "Film, rolka, dłuższa forma albo stała współpraca? Napisz do mnie — ustalimy zakres, termin i kolejny krok.",
  primaryCta: "Napisz do mnie",
  formTitle: "Opisz projekt",
  formNote:
    "Wysyłając formularz, zgadzasz się na kontakt w sprawie projektu. Bez newslettera.",
  servicesLabel: "Rodzaj usługi",
  servicesPlaceholder: "Wybierz usługę",
  servicesOther: "Inne / nie wiem",
  messageLabel: "Wiadomość",
  messagePlaceholder: "Pomysł, format, termin",
  submit: "Wyślij wiadomość",
} as const;
