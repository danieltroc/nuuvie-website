# Strona główna: zatwierdzony układ (wariant F „Zwyczajnie”)

Zatwierdzone 29.12.2026. Kod: `src/dev/warianty/Zwyczajnie.astro` (dev only, podgląd na nuuvie-dev).
Kopia z wszystkimi przełącznikami i odrzuconymi wersjami: `src/dev/warianty/_archiwum/`.
Na produkcję jeszcze nie trafiło: strona główna na nuuvie.com to dalej stara wersja.

## Sekcje, od góry

1. **Menu**: sam znak Nuuvie, linki, „Porozmawiajmy” po prawej.
2. **Hero** (90% wysokości ekranu)
   - H1: „Jeśli Twoja firma się zmienia, jej wygląd powinien za nią nadążać.”
   - Opis: „Od 15 lat projektuję marki, strony i aplikacje. Każdy projekt prowadzę osobiście, od pierwszego szkicu po wdrożenie.”
   - Przyciski: „Umów bezpłatną rozmowę” (Magnes z Twoim zdjęciem, prowadzi do stopki `#kontakt-razem`) i „Zobacz projekty” (obrys, prowadzi do `#projekty`).
   - W tle wielki szary napis Nuuvie stojący na linii wyróżników.
   - Wyróżniki: Luty 2027 (najbliższy wolny termin, aktualizować co miesiąc), 15 lat, 11 krajów, 2550+ projektów, zegar „u mnie w Polsce”.
3. **Wybrane projekty**: szary box z tytułem i „Zobacz wszystko”, potem kwadratowe kafle 1:1 w kolorach marek z logo; podpis pod kaflem: nazwa × dyscypliny.
4. **Klienci**: H2 „Projektowałem dla firm na starcie i na szczycie.”, ściana logo w komórkach z cienkimi liniami, ostatnia komórka „Twoje logo?”; hover: szare tło komórki, logo w pełnym kolorze.
5. **Cytat**: „Dobry design to setki decyzji, które ktoś musi podjąć i za nie odpowiadać.”, podpis Daniel Troć, Creative Director, okrągłe wideo, link „O Nuuvie”.
6. **Usługi**: H2 „Pełen proces projektowy, od pierwszego szkicu po wdrożenie.”, jedna linijka o współpracownikach i sprintach; po prawej rozwijana lista usług.
7. **Opinie**: H2 „Jak się ze mną pracuje? Niech opowiedzą klienci.”, 3 wysokie karty w siatce (logo, cytat z wiszącym cudzysłowem, imię i stanowisko); hover jak przy logo, cudzysłów fioletowy.
8. **Dwie ścieżki**: czarny box „Masz firmę i potrzebujesz projektu?” → „Umów bezpłatną rozmowę”; szary box „Jesteś designerem i szukasz pracy w 2027?” → „Sprawdź Strefę Designera”.
9. **Blog**: H2 „Notatki z pracowni”, 4 wpisy; zdjęcia w jednym pasie bez linii, teksty pod nimi w komórkach z obrysem.
10. **Stopka**: „Porozmawiaj z człowiekiem.”, kalendarz Cal.com na stronie, mejl z przyciskiem kopiowania, „Masz brief i budżet? Wypełnij formularz”, fioletowa poświata z góry; pod spodem logo, linki, social media, NIP, prawne.

## Zasady wyglądu (do kolejnych podstron)

- Jeden font: Switzer (zapasowo Inter), nagłówki 500, bez kursywy i bez kapitalików. Pliki są na naszym serwerze (`public/fonts/Switzer-400/500/600.woff2`, `@font-face` w `src/styles/tokens.css`).
- Kolory: biały papier `#ffffff`, szare boxy `#f3f3f1`, tekst `#141414`, przygaszony `#6e6e6a`, linie `#e6e6e3`, fiolet `#864af9` tylko na drobne akcenty (przyciski, hover, fokus).
- Wszystkie H2 sekcji: 48 px na desktopie, 30 px na telefonie (`clamp(1.875rem, 1.457rem + 1.714vw, 3rem)`).
- Odstęp między sekcjami: jeden token `--f-sec` (`clamp(112px, 12vw, 208px)`).
- Kontener do 1920 px, margines `clamp(20px, 2.5vw, 56px)`, zaokrąglenie 6 px.
- Siatki „komórkowe” (logo, opinie, blog) mają cienkie linie 1 px i szary hover komórki.
- Przycisk główny: Magnes (pigułka z białym kółkiem ze zdjęciem, na hover kółko rośnie); drugi: obrys.

## Do zrobienia przed wdrożeniem

Zobacz `docs/do-zrobienia.md`: Cal.com, „Luty 2027” co miesiąc, opinia AMS to placeholder do podmiany, `cytat.mp4`, menu „Kontakt” → `#kontakt-razem`.
