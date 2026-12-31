# FRAMES BY FOTEK

Strona-wizytówka studia montażu wideo: portfolio, oferta, proces współpracy i kontakt.
Motyw graficzny nawiązuje do stołu montażowego — czarne tło, duża typografia, kadry
i delikatny fiolet jako jedyny akcent kolorystyczny.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4 (tokeny motywu w `src/app/globals.css`)
- [Lenis](https://github.com/darkroomengineering/lenis) — płynne przewijanie (z poszanowaniem `prefers-reduced-motion`)
- Web Animations API + `IntersectionObserver` — animacje wejścia sekcji (bez zewnętrznych bibliotek)

## Uruchomienie

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # produkcyjny build
pnpm start      # serwer produkcyjny
pnpm lint       # ESLint
```

## Struktura

```
src/
  app/
    layout.tsx                 # metadane SEO, OG, fonty, MotionProvider, Lenis
    page.tsx                   # kolejność sekcji strony
    globals.css                # tokeny kolorów, typografia, komponenty (.btn, .field…)
    icon.svg                   # favicon
    opengraph-image.tsx        # generowany obraz OG 1200×630
    polityka-prywatnosci/      # polityka prywatności (wymagana przez stopkę)
  components/                  # sekcje i elementy UI (serwerowe + kilka klienckich)
  lib/
    site.ts                    # ⚠️ marka, SEO, dane kontaktowe, nawigacja
    content/                   # ⚠️ cała treść strony (teksty, usługi, FAQ, portfolio…)
    scroll.ts                  # mostek do Lenis (kotwice, blokada scrolla, powrót na górę)
    scroll-fx.ts               # efekt przewijania paska procesu
    utils.ts
public/
  portrait.*                   # opcjonalny portret (auto-wykrywany)
  works/                       # miniatury i filmy portfolio (do utworzenia)
```

## Gdzie edytować treść

| Co | Plik |
| --- | --- |
| Dane kontaktowe, adres strony, SEO, menu | `src/lib/site.ts` |
| Hero i sekcja „O mnie” | `src/lib/content/hero.ts` |
| Usługi (6 pozycji) | `src/lib/content/services.ts` |
| Dla kogo (4 obszary) | `src/lib/content/audiences.ts` |
| Proces współpracy (5 kroków) | `src/lib/content/process.ts` |
| Narzędzia | `src/lib/content/tools.ts` |
| FAQ | `src/lib/content/faq.ts` |
| Opinie klientów | `src/lib/content/testimonials.ts` |
| Portfolio | `src/lib/content/works.ts` |

## Dane kontaktowe (obowiązkowe uzupełnienie)

W `src/lib/site.ts`, w obiekcie `site.contact`, są trzy pola do wypełnienia:

```ts
email: "[TU_WSTAW_EMAIL]",                    // np. "kontakt@framesbyfotek.pl"
instagramHandle: "[TU_WSTAW_HANDLE]",          // np. "framesbyfotek"
instagramUrl: "[TU_WSTAW_LINK_DO_INSTAGRAMA]", // np. "https://instagram.com/framesbyfotek"
```

Dopóki pole jest puste, interfejs **nie pokazuje martwego linku** — kanał po prostu
nie jest renderowany. Po uzupełnieniu e-maila i Instagrama pojawią się one
automatycznie w sekcji kontaktu i w stopce.

Warto też podmienić `site.url` (`https://framesbyfotek.pl`) na docelowy adres
produkcyjny — trafia on do metadanych, Open Graph i kanonicznych adresów.

## Formularz kontaktowy

Domyślnie formularz przygotowuje brief do skopiowania lub pobrania. Jeśli znasz
adres odbiorcy i wpiszesz go w `site.contact.email`, pojawi się także przycisk
otwarcia klienta poczty.

Żeby włączyć wysyłkę, skopiuj [.env.example](.env.example) do `.env.local` lub
ustaw na hostingu prywatne zmienne `CONTACT_WEBHOOK_URL` i opcjonalnie
`CONTACT_WEBHOOK_TOKEN`. Podaj adres HTTPS usługi, która dostarcza wiadomości.
Serwer weryfikuje formularz i przesyła do tej usługi `POST` z JSON-em
`{ name, email, service, message }`. Opcjonalny token trafia do nagłówka
`Authorization: Bearer …` wyłącznie w połączeniu serwerowym. Odpowiedź 2xx
oznacza przyjęcie przez usługę. W razie błędu użytkownik może zachować brief.

Przed włączeniem wysyłki sprawdź dostarczenie wiadomości, sposób przetwarzania danych
przez swojego dostawcę i ustaw ograniczenie ruchu dla `POST /api/contact` na hostingu.
Sam serwis nie zapisuje treści w bazie.

## Testy Playwright

`pnpm exec playwright install chromium`, a następnie `pnpm test:e2e`.
Testy domyślnie budują i uruchamiają wersję produkcyjną na porcie 3100.
`E2E_BASE_URL` wskazuje działającą instancję, a `PLAYWRIGHT_CHROMIUM_PATH`
pozwala użyć zainstalowanej przeglądarki Chromium. Przeglądarka musi obsługiwać H.264
do sprawdzenia odtwarzania i przewijania ORBITA.

## Portfolio

1. Wrzuć miniaturę do `public/works/` (np. `public/works/reel-01.jpg`).
   Zalecane proporcje: 16:10 dla wyróżnionych, 4:5 dla pozostałych.
2. Dopisz projekt w `src/lib/content/works.ts`:

```ts
{
  id: "reel-01",
  title: "Nazwa realizacji",
  category: "Reels",              // Reels | Shorts | Video editing | Motion design | Social media
  description: "Krótki opis.",
  thumbnail: "/works/reel-01.jpg",
  video: "/works/reel-01.mp4",    // plik lokalny albo embed YouTube/Vimeo
  externalUrl: "https://…",       // opcjonalny link do publikacji
  featured: true,                 // szerszy kafelek na początku siatki
}
```

Filtry kategorii tworzą się automatycznie z danych. Gdy lista jest pusta,
sekcja pokazuje dopracowany stan pusty („Portfolio — wkrótce”) — bez wymyślonych
projektów.

## Portret w sekcji „O mnie”

Sekcja sprawdza, czy istnieje plik `public/portrait.jpg` (`.jpeg`, `.png` lub
`.webp`) i jeśli tak — wyświetla go w miejsce znaku studia. Zdjęcia nie ma
w repozytorium celowo; bez niego sekcja używa neutralnej płyty z monogramem `F/F`.

## Opinie klientów

Lista `testimonials` w `src/lib/content/testimonials.ts` jest domyślnie pusta —
sekcja wtedy w ogóle się nie renderuje. Po dodaniu pierwszej opinii pojawia się
automatycznie między sekcją narzędzi a FAQ.

## SEO

- Tytuł i opis: `site.seo` w `src/lib/site.ts` (podpięte w `src/app/layout.tsx`).
- Open Graph: statyczny obraz generowany w `src/app/opengraph-image.tsx`.
- Favicon: `src/app/icon.svg`.
- Hierarchia nagłówków: jedno `h1` (hero), `h2` sekcji, `h3` elementów.
- Brak wymyślonych danych strukturalnych i statystyk.

## Dostępność

- Semantyczne sekcje, działająca nawigacja klawiaturą, widoczny focus.
- Menu mobilne to natywny `<dialog>` (Esc, pułapka focusu, blokada scrolla).
- `prefers-reduced-motion` wyłącza animacje wejścia i wygładzanie przewijania.
- Formularz ma etykiety, komunikaty błędów powiązane przez `aria-describedby`
  i region `aria-live`.

## Wdrożenie

Projekt jest w pełni statyczny (poza opcjonalnym endpointem formularza), więc
pasuje do Vercel bez dodatkowej konfiguracji. Pamiętaj o uzupełnieniu danych
kontaktowych i `site.url` przed publikacją.

> Uwaga: `src/components/site-footer.tsx` trzyma stałą `COPYRIGHT_YEAR = 2026`.
> Rok jest wpisany na sztywno, bo `new Date()` w komponencie prerenderowanym
> przy `cacheComponents` psuł build. Aktualizuj go razem z nowym rokiem (albo
> zamień na wartość z build-time).
