# Typo Toolkit 2027: lista przed premierą

Premiera: **poniedziałek 30.11.2026, 8:00**. Do zrobienia w niedzielę 29.11.
Podgląd: <https://nuuvie-website.daniel-troc.workers.dev/sklep/typo-toolkit> (na nuuvie.com do 8:00 jest 404).
Odhaczaj `[x]`. Kolejność to priorytet: góra blokuje premierę, dół może poczekać.

## 1. Sprzedaż i dostawa (blokuje premierę)

- [x] **Platforma: Easycart** (easy.tools). Progi da się ustawić: każdy wariant ceny ma własną datę i godzinę startu i końca, sam znika po terminie, opcjonalnie z licznikiem w koszyku ([dokumentacja](https://www.easy.tools/docs/temporary-prices)).
  - [ ] Jeden produkt „Typo Toolkit 2027”, w nim warianty ceny z dostępnością (Produkt → Warianty ceny → Dostępność):

    | Wariant | Cena | Od | Do |
    |---|---|---|---|
    | Premiera: zestaw + skill | 59 zł | 30.11, 8:00 | 1.12, 23:59 |
    | Start: zestaw + skill | 69 zł | 2.12, 0:00 | 7.12, 23:59 |
    | Zestaw | 79 zł | 8.12, 0:00 | bez końca |
    | Zestaw + skill | 108 zł | 8.12, 0:00 | bez końca |

    Skill od 8.12: wariant 108 zł połączony z wariantem 79 zł przez **upsell** (w wariancie 79 zł „Dodaj upsell”), więc w koszyku przy 79 zł jest przełącznik „+ skill do Claude”. Skilla nie da się kupić osobno.
  - [ ] Pliki: na poziomie produktu (Digital downloads) PDF albumu (ok. 66 MB, limit 100 MB) i PDF z linkiem do pliku Figma. W wariantach ze skillem (59, 69, 108 zł) w „Override fields” te same pliki plus `typo-toolkit-skill.zip` (wariant może mieć do 5 plików i wtedy dostaje swoje zamiast produktowych).
  - [ ] Ceny wpisać od razu dobrze: po publikacji ceny wariantu nie da się zmienić (trzeba go usunąć i dodać nowy).
  - [ ] Sprawdzić strefę czasową konta (godziny mają być polskie) i czy na granicy okien (1.12 23:59 → 2.12 0:00) nie ma luki ani nakładki.
  - [ ] Opcja „Pokaż licznik” przy wariantach 59 i 69 zł (strona też ma licznik, więc w koszyku opcjonalnie).
  - [ ] Ceny na stronie zmieniają się same o północy (`src/lib/typo-toolkit.ts`), więc daty w Easycart muszą być dokładnie te same.
  - [ ] W koszyku włączyć „Zgoda na treści cyfrowe” (utrata prawa odstąpienia), opcjonalnie zgoda marketingowa;
  - [ ] faktury / paragony, dane sprzedawcy.
- [ ] **Link do koszyka** wkleić do `CHECKOUT` w `src/lib/typo-toolkit.ts`. Dziś pusty, więc wszystkie przyciski „Kup” przewijają tylko do sekcji z ceną.
- [ ] **Co dostaje kupujący (e-mail po płatności):** link do PDF (ok. 66 MB, gdzie leży?), link do pliku Figma (kopia / Community / udostępnienie?), plik `typo-toolkit-skill.zip` z instrukcją wgrania. Sprawdzić, czy treść maila zgadza się z FAQ („Kiedy i jak dostanę pliki?”, „Czym jest skill”).
- [ ] **Zakup testowy** od początku do końca: przycisk na stronie → koszyk → płatność (tryb testowy albo zakup za grosz i zwrot) → mail → pobranie wszystkich plików.

## 2. Linki i treści prawne

- [x] **Warunki Typo Toolkit 2027** (Załącznik nr 1) opublikowane w Sanity pod `/legal/warunki-typo-toolkit-2027`, link dopisany w Regulaminie (§ 2 ust. 4) i w ogłoszeniu o zmianach. Na stronie widoczne po najbliższym buildzie.
- [ ] **Easycart:** pełna lista ustawień w [`docs/typo-toolkit-easycart.md`](typo-toolkit-easycart.md) (warianty, pliki, zgody, odznaka zwrotu, mail, piksel, zakup testowy).
- [ ] Meta Pixel w Easycart (Koszyk → Analityka): ID 994634066083263, token Conversions API wygenerować w Events Manager i wkleić tylko w Easycart. Sprawdzić, czy koszyk ma własną zgodę na cookies; w polityce prywatności dopisać Easytools (koszyk i płatności).
- [ ] Regulamin sklepu / sprzedaży treści cyfrowych: czy obecny Regulamin to obejmuje (reklamacja 14 dni, brak odstąpienia po zgodzie).
- [ ] **Linki autora:** „Instagram” i „LinkedIn” prowadzą dziś do profili **studia** (nuuvie.studio, company/nuuvie). Zostawiamy, czy dajemy Twoje prywatne?
- [ ] Przeklikać wszystkie linki na stronie: przyciski kupna (góra, hero, cena, końcowe CTA, pasek na dole), „Zobacz próbkę” (PDF działa), „Więcej o mnie”, hej@nuuvie.com, linki w FAQ.

## 3. Miejsce w serwisie i menu

Strona jest pod `/sklep/typo-toolkit`. Dziś w menu jej nie ma, a w stopce pojawi się sama w pierwszym buildzie po 8:00.

- [ ] **Decyzja: pozycja w menu głównym.** Menu dziś: Prace, O Nuuvie, Strefa Designera, Blog, Kontakt. Moja propozycja:
  - dopisać **„Typo Toolkit”** (konkretna nazwa przy jednym produkcie działa lepiej niż „Sklep”), np. między Strefą Designera a Blogiem, z małym znacznikiem „Nowość” na pierwsze tygodnie;
  - gdy dojdą kolejne produkty, zamienić na „Sklep” ze stroną `/sklep`.
- [ ] **`/sklep` zwraca 404.** Albo przekierować `/sklep` → `/sklep/typo-toolkit` (najprościej), albo zrobić prostą stronę sklepu.
- [ ] **Jak pokazać link o 8:00:** strona jest statyczna, więc link w menu (i w stopce) pojawi się dopiero po buildzie po 8:00. Do wyboru: push / deploy ręcznie zaraz po 8:00 albo zaplanowany deploy (Deploy Hook w Cloudflare + zadanie o 8:01).
- [ ] Wersja EN: na razie bez (link tylko w polskim menu).
- [ ] Sitemapa już zawiera `/sklep/typo-toolkit` (na nuuvie.com to dziś 404). Po starcie zgłosić adres w Google Search Console.

## 4. Treść strony

- [ ] **Pytania (FAQ):** poprawić w [`docs/typo-toolkit-pytania.md`](typo-toolkit-pytania.md), potem przenoszę na stronę.
- [ ] Nazwa projektu „Pary fontów” w historii i u autora: zostaje czy wypada?
- [ ] Ankieta / opinie: jeśli mają być liczby lub cytaty, potrzebuję prawdziwych danych.
- [ ] Karta ceny (hero i końcowe CTA) mówi „Cena premierowa / startowa / regularna”, a oś cen: „Premiera / Start / Cena regularna”. Ujednolicić?
- [ ] Końcowe czytanie całej strony (literówki, twarde spacje, powtórzenia).

## 5. Rzeczy, które warto jeszcze sprawdzić (moja lista)

- [ ] **Powtórzenia i ślady AI slopu**, które zostały:
  - skill opisany w trzech miejscach (Co jest w środku, sekcja skilla, cena);
  - okienka z kropkami jak w macOS w hero;
  - numeracja 01–12 w kategoriach i 01–10 w punktach skilla;
  - nagłówek z kropką: „Cena rośnie w trzech oknach.”;
  - pas z liczbami nabijający od zera (te same liczby co w H1);
  - oferta z licznikiem trzy razy (hero, cena, końcowe CTA) plus pasek na dole;
  - „Start w trzech krokach” i „Licencje” mogłyby zejść do FAQ.
- [ ] Przejście po całej stronie na telefonie (iPhone, Safari), w tym pasek zakupu i oś czasu.
- [ ] Obrazek do udostępniania (og:image): wkleić link w Messengerze / LinkedIn i zobaczyć podgląd.
- [ ] Tytuł i opis strony w Google: dziś „Typo Toolkit 2027: 250 par fontów i plik Figma | Nuuvie”, opis z dawnym leadem. Dopasować do nowego H1?
- [ ] Umami: zdarzenie na kliknięcie „Kup” i „Zobacz próbkę”, żeby było widać, ile osób dochodzi do koszyka.
- [ ] Fonty z Fontshare ładują się z api.fontshare.com: działa, ale przy problemach z ich serwerem część przykładów spadnie na zapasowy krój.
- [ ] Po 8:00 w poniedziałek: nuuvie.com/sklep/typo-toolkit zwraca 200, nie ma `noindex`, próbka PDF się pobiera, licznik pokazuje okno 59 zł.

## 6. Na później (po premierze)

- [ ] 2.12 i 8.12 o północy: sprawdzić, czy strona i koszyk pokazują nową cenę.
- [ ] Uporządkować sekcję 6 w `docs/do-zrobienia.md`: opisuje starą stronę `/fonty`, a strona jest już pod `/sklep/typo-toolkit`.
