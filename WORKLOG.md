# Dziennik prac

## Stan wyjściowy · 30.12.2026, 01:06 CET

Repozytorium robocze wskazuje na `franek1234567890/6`. Podgląd bazowy na 1280 px pokazuje wyraźny podział między nagłówkiem a workspace’em. Hierarchia i siatka 8 px są spójne. ORBITA jest dostępna tylko jako dekoracyjny loop, portfolio jest puste, a formularz przygotowuje treść do skopiowania. Plik MP4 ma 3 698 274 B, plakat 153 666 B. Projekt korzysta z Next.js, Tailwinda, Lenis oraz WAAPI. Brak osobnego skryptu testowego.

### Kierunek z audytu unslop-ui

- Produkt — montaż wideo i motion design dla firm i twórców.
- Charakter — precyzyjny, nocny, rzeczowy.
- Świat — grafitowa montażownia i jasna typografia.
- Momenty — workspace i pełny podgląd ORBITA.
- Podpis — fioletowa głowica i podziałka czasu.

### Pomysły i decyzje

| Pomysł | Ocena i decyzja |
| --- | --- |
| ORBITA jako pierwsze demo w portfolio | Wysoki wpływ. Wykorzystuje istniejące wideo i mechanikę galerii, bez dopisywania klienta ani realizacji. |
| Pauza animowanego workspace’u | Wysoki wpływ na kontrolę i dostępność. Dodać widoczny przycisk. |
| Eksport briefu | Wysoki wpływ przy pustym endpoincie, umożliwia zachowanie gotowej treści. |
| Stabilne wyróżnienie aktywnej sekcji | Średni wpływ, usuwa przestarzały stan nawigacji przy skokach przewijania. |
| Rozbudowany pokaz 3D | Niski wpływ przy obecnym materiale. Istniejąca głębia kart wystarcza. |
| Nowa grafika hero | Niski wpływ. Wideo ORBITA lepiej pokazuje charakter pracy studia. |

Audyt wizualny według unslop-ui Damira Sokolovsky’ego, CC BY 4.0.

## Runda 1 · Materiał i kontrola ruchu

ORBITA pojawiła się w portfolio jako demo studia z widoczną miniaturą, podglądem filmu i opisem. Wspólny plakat WebP ma 57 374 B, o 63% mniej od poprzedniego JPG. Workspace dostał pauzę i wznowienie. W przeglądarce potwierdzono działanie obu oraz otwarcie modalu z właściwym filmem.

**Ocena** — design 8/10 (portfolio ma rzeczywisty materiał), animacje 8/10 (pauza działa), interaktywność 8/10 (film dostępny na żądanie), spójność 8/10 (wspólne media), responsywność 8/10 (układ jednej pracy składa się w jedną kolumnę), wydajność 8/10 (mniejszy plakat, MP4 3,7 MB), dostępność 8/10 (widoczna kontrola ruchu), kod 8/10 (jedna definicja materiału).

Następny priorytet — droga od oferty do briefu i zachowanie menu podczas przewijania.

## Runda 2 · Nawigacja i brief

Aktywna sekcja wynika z położenia wszystkich sekcji nawigacji względem wspólnej linii odczytu. Oś procesu ma poprawną strukturę listy. Formularz eksportuje treść do TXT. Pierwsze testy na sześciu szerokościach dały dziewięć sekcji, kompletne kotwice i brak przepełnienia. Emulacja telefonu potwierdziła przygotowanie pliku z właściwą polską treścią, walidację i zamknięcie menu.

**Ocena** — design 8/10 (czytelny podział sekcji), animacje 8/10 (ciągła oś), interaktywność 8/10 (brief do pobrania), spójność 8/10 (jedna reguła aktywnej sekcji), responsywność 9/10 (sześć szerokości bez przepełnienia), wydajność 8/10 (jeden cykl aktualizacji nagłówka), dostępność 8/10 (semantyka listy i aktualnej lokalizacji), kod 8/10 (wspólna obsługa przewijania i sprzątanie klatek).

Następny priorytet — skrócić karty narzędzi na telefonie i przekazać wybraną usługę bezpośrednio do formularza.

## Runda 3 · Przegląd kompozycji i ścieżek

Karty narzędzi zyskały wspólny układ znaku i tytułu, bez powtórzonych etykiet. Link „Zapytaj o usługę” wybiera typ pracy w formularzu i pozostawia pozostałą treść. Przegląd zrzutu portfolio doprowadził do przeniesienia tytułu i opisu ORBITA obok klatki wideo oraz usunięcia licznika dla jednej pozycji.

Test produkcyjny objął wszystkie dziewięć sekcji na szerokościach 375, 390, 768, 1024, 1440 i 1920 px. Sprawdzono szerokość dokumentu, kotwice i aktywną pozycję menu. Test interakcji potwierdził pauzę, modal z natywnymi kontrolkami, powrót fokusu, wybór usługi i poprawną treść pliku TXT. Emulacja ograniczonego ruchu wyłączyła autoplay i wejście workspace’u. Konsola testu była pusta. Lint, TypeScript i build przeszły. Repozytorium nie definiuje osobnego skryptu testowego.

**Ocena** — design 9/10 (układ galerii daje pierwszeństwo filmowi), animacje 8/10 (maska i kontrola ruchu, bez sztucznych pętli poza workspace’em), interaktywność 9/10 (droga od usługi do gotowego briefu), spójność 9/10 (siatka 8 px i wspólny język kompozycji), responsywność 9/10 (sześć sprawdzonych szerokości), wydajność 8/10 (plakat mały, MP4 pozostaje głównym zasobem), dostępność 8/10 (przełączanie, fokus i reduced motion sprawdzone w Chromium), kod 8/10 (wspólne dane filmu, test buildu i brak nowych zależności).

Otwarte kwestie — konfiguracja prawdziwego kanału kontaktu i dostarczenie kolejnych realizacji. Test dotyku był emulowany. Kolejna runda bez autentycznych materiałów lub danych kontaktowych miałaby mały wpływ na rezultat.

## Następna iteracja · interaktywna montażownia i QA

**Runda 1.** Zegar filmowy zastąpił niezależną pętlę makiety. Dodano transport, suwak klawiaturowy i dotykowy, synchronizację znacznika, etykiety klipu i timecode’u. Ścieżki pozostają widoczne na pauzie. Autoplay początkowo respektuje ograniczony ruch i oszczędzanie danych, ale użytkownik może świadomie uruchomić film. ORBITA pozostaje demonstracją motion design, obok której pokazujemy wyłącznie informacje wynikające z materiału.

**Runda 2.** Dodano odczyt dostępności wysyłki i walidowany endpoint serwerowy dla usługi HTTPS. Plik przykładowy nie zawiera danych kontaktowych ani sekretów. Tryb lokalnego briefu działa domyślnie, także po błędzie wysyłki. Maska nagłówków sekcji rozwija dotychczasowe odsłanianie, a linia procesu kończy się przy ostatnim kroku.

**Runda 3.** Pierwsza seria Playwright potwierdziła menu, galerię, formularz lokalny i ograniczenie ruchu. Ujawniła dwa problemy: rodzimy odtwarzacz oczekiwał na odczyt metadanych przy przewijaniu przed startem, a asercja formularza wybierała również globalny komunikat Next.js. Dodano warunkowe wczytanie metadanych i zawężono selektor do formularza. Kolejna seria obejmuje również przeciąganie głowicy, walidację API i sześć rozdzielczości.

**Weryfikacja końcowa.** 16 testów Playwright w Chromium (Brave), w tym odtwarzanie prawdziwego pliku MP4, nawigacja dotykiem, przesuwanie głowicy myszą i klawiaturą, hover, poziomy układ, brak nakładania się klipów, fokus po zamknięciu galerii i ścieżki wysłania briefu. Testy powodzenia i błędu wysyłki korzystały z symulacji odpowiedzi usługi. Skonfigurowanie adresu odbiorczego i sprawdzenie dostarczenia wiadomości pozostają po stronie właściwego środowiska. Lint ignoruje generowane raporty Playwrighta. Zmiany pozostają lokalne.

**Runda 4 · Narzędzia osi czasu.** Kliknięcie na ścieżkach ustawia jednocześnie głowicę, suwak i klatkę filmu. Dodano dostępny z klawiatury skok do początku, który nie wznawia zatrzymanego podglądu. Test regresji sprawdza powiązanie kliknięcia i przycisku z pozycją MP4. Zestaw Playwright rozszerzono do 18 testów, w tym do szybkiego sprawdzenia ekstremalnej szerokości 320 px.

**Runda 5 · Układ mobilny i ruch.** Skrócono wprowadzenie hero i odstępy. Na ekranie 390 px monitor widać około 120 px wcześniej. Transport znalazł się bezpośrednio pod monitorem, a suwak i zamknięcie galerii mają większe cele dotykowe. Na małych ekranach wejście hero przyspieszono do 320 ms, odsłanianie sekcji używa mniejszego ruchu, a menu ma krótki rytm wejścia. Galeria pojedynczego projektu otwiera się od dołu. Na dotyku klipy nie unoszą się w pętli. Testy obejmują dolne położenie podglądu, rozmiary kontrolek i respektowanie preferencji ograniczonego ruchu. Podgląd deweloperski odświeżono po wykryciu starego CSS.

**Poprawka hydratacji.** Przechylenie karty aktualizuje zarejestrowane właściwości CSS przez WAAPI. Liczby pozycji kursora nie są dopisywane do atrybutu stylu renderowanego przez React. Test sprawdza lewą i prawą krawędź karty, wyzerowanie efektu oraz zachowanie oryginalnego atrybutu.
