# Trening – zasady wyglądu

Obowiązują od wersji 1.32. Nowe elementy korzystają z tych wartości, bez własnych rozmiarów i kolorów.

## Tekst: 7 rozmiarów
| Zmienna | Zwykły | Większy | Gdzie |
|---|---|---|---|
| `--f-xs` | 12 | 13,5 | podpisy, nagłówki tabeli serii |
| `--f-s` | 14 | 16 | opisy, tekst pomocniczy |
| `--f-m` | 16 | 18 | tekst podstawowy, przyciski, pola |
| `--f-l` | 18 | 20 | nazwa ćwiczenia, liczby w seriach |
| `--f-xl` | 21 | 23 | nagłówki sekcji |
| `--f-xxl` | 28 | 31 | duże liczby, następna seria |
| `--f-h` | 32 | 35 | tytuł ekranu |

„Większy tekst” (Ustawienia → Wygląd) ustawia `data-big` na `<html>` i podmienia tylko te zmienne. Wyjątki ze stałym rozmiarem: opisy wykresów (SVG) i dolny pasek.

## Zaokrąglenia: 4 stopnie
`--r-xs` 8 etykieta, `--r-s` 12 pole i przełącznik, `--r-m` 16 karta i przycisk, `--r-l` 24 panel i okno. Poza skalą: `999px` (pigułka), `50%` (koło), 2–3 px (cienkie paski) i 10 px w środku przełącznika (12 minus margines).

## Kolor
- `--btn` – tło pod białym tekstem (kontrast co najmniej 4,5:1). Nie używać `--acc` jako tła pod tekstem.
- `--acc` – linki, ramki, wykresy i paski postępu.
- `--ok` zrobione, `--bad` usuwanie i spadek, `--warn` ostrzeżenie, `--prs` tylko rekord.
- `--mut` tekst pomocniczy, `--ph` podpowiedź w polu, `--edge` obrys pustego przycisku.
- Każdy tekst co najmniej 4,5:1 w obu motywach.

## Elementy
- Cel dotyku co najmniej 44 px (przyciski wewnątrz przełącznika 42 px).
- Wybór jednej z kilku opcji: `.per` lub `.mchips`, zaznaczenie `--seg`. Jeden styl w całej aplikacji.
- Lista dotykalna: `<button class="li">`, nigdy klikany `div`.
- Przycisk z samą ikoną i pole bez podpisu muszą mieć `aria-label`.
- Ustawienia: wiersz `sRow()` z nazwą i bieżącą wartością, szczegóły po dotknięciu.
- Usuwanie zapisanych danych zawsze pyta (`ask`).
- Sprawdzać przy szerokości 320 px, także z większym tekstem.
- `--ok` pod ptaszkiem: czarny znak w ciemnym motywie, biały w jasnym.
- Dolne menu jest prawie kryjące, a `#fade` wygasza treść tuż nad nim.
- Nazwa bieżącego ćwiczenia jest na karcie; pasek u góry pokazuje ją tylko po przewinięciu (`wstUp`).
- Partie mięśni: `pTiles()` – nazwa i podpis, wybór tylko tłem `--sel`, bez ptaszków, liczników i ramek.
- Wybrana opcja (kafelek, cel, liczba): tło `--sel`, bez ramki. Przełącznik widoku: `--seg`.
- Przycisk `.btn`: `--r-m`, 50 px; w wierszu karty 44 px.
- Podtytuł (`.ob-q`, `.ctitle`, `.wgh`, `.hgrp`, `.ept`): 14 px, 600, `--mut`.
- Strzałka `chv()`: `d` rozwija, `u` zwija, `r` otwiera ekran. Ikony: `ico()`, bez emoji.
- Zamykanie: „Gotowe”, gdy zmiany są zapisane, „Anuluj”, gdy przepadną. Krzyżyk tylko usuwa.
- Usuwanie całości na dole ekranu (`.btn.bad`). Film zawsze niebieski.
- Kafelek z liczbą: liczba z jednostką, pod nią opis małą literą, na końcu zmiana.
- Dane rozdziela „·”, a liczbę z jednostką łączy twarda spacja.
