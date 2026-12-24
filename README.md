# USO

Rezumatele materiei **Utilizarea Sistemelor de Operare**, pe capitole. Site static, făcut cu React și Vite.

Live: **[ToWXP.github.io/calc-platform](https://ToWXP.github.io/calc-platform)**

## Capitole

| # | Capitol |
|---|---------|
| 0 | Introducere |
| 1 | Interfața cu utilizatorul |
| 2 | Utilizarea sistemului de fișiere |
| 3 | Pachete software |
| 4 | Procese |
| 5 | Utilizatori |
| 6 | Dezvoltarea aplicațiilor |
| 7 | Interfața linie de comandă |
| 8 | Componente hardware |
| 9 | Pornirea sistemului |
| 10 | Administrarea stocării |
| 11 | Rețelistică și Internet |
| 12 | Securitatea sistemului |
| 13 | Automatizarea sarcinilor |
| 14 | Mașini virtuale |
| 15 | Sisteme încorporate |

## Adrese

| Adresă | Pagină |
|---|---|
| `#/` | cuprins |
| `#/capitol-4` | capitolul 4 |
| `#/capitol-4/sectiunea-3` | secțiunea 4.3 |
| `#/capitol-4/exercitii` | exercițiile capitolului 4 |
| `#/capitol-4/intrebari` | întrebările capitolului 4 |
| `#/recapitulare?capitol=4` | recapitulare, din toate capitolele sau dintr-unul |
| `#/comenzi?q=tar&capitol=2` | comenzile explicate în capitole |
| `#/index` | index de termeni |
| `#/cauta?q=chmod` | căutare |
| `#/date` | notele și datele cititorului |

Tasta `?` arată scurtăturile de tastatură.

## Datele cititorului

Secțiunile bifate, notele și programarea întrebărilor stau numai în `localStorage`, la cheia `uso-date` (`src/lib/store.js`). Dacă textul salvat e deteriorat, se copiază la `uso-date-deteriorate` și se pornește de la zero. Din pagina `#/date` se pot exporta, importa și șterge.

La recapitulare, o întrebare are o treaptă de la 1 la 6 și revine după 1, 3, 7, 16, 35 sau 90 de zile (`src/lib/repeat.js`). „Știam” o urcă o treaptă, „Cu greu” o lasă pe loc, „Nu știam” o duce la prima.

O secțiune e recunoscută după număr, iar o întrebare după textul ei. O secțiune nouă se adaugă deci la sfârșitul capitolului, iar o întrebare reformulată se ia de la capăt.

## Modificarea textului

Fiecare capitol e un fișier din `src/chapters`, de la `00.md` la `15.md`. Capitolele se încarcă separat, la cerere; cuprinsul se face singur din ele, la build.

```text
---
titlu: Procese
rezumat: O frază despre capitol.
termeni: proces | PID | daemon
---

## 1. Titlul secțiunii

Un paragraf stă lipit de marginea din stânga. Codul se scrie `așa`, iar [4.3] face legătura cu secțiunea 4.3.

### Subtitlu

> Atenție: un avertisment, pentru comenzi care distrug date.

• element de listă
• termen — explicație
  - element de sub-listă

1. pas numerotat

  ls -l              → rând cu o comandă și explicația ei (minimum două spații în față)

| Cap | Cap |
|---|---|
| celulă | celulă, cu \| pentru o bară verticală |

~~~bash
echo "cod redat exact cum e scris"
~~~

~~~terminal
$ uname -m
x86_64
~~~

## Exerciții

### Titlul exercițiului
Cerința.

Rezolvare:
Rezolvarea, care stă ascunsă până e cerută.

## Întrebări

? Întrebarea
= Răspunsul
```

Rândurile indentate puse imediat sub un element de listă țin de acel element. Într-un bloc `~~~terminal`, rândurile care încep cu `$ ` sunt comenzi, iar butonul de copiere le ia numai pe ele.

O comandă nouă primește font de cod, buton de copiere și loc în pagina „Comenzi” dacă e trecută în `src/content/commands.js`.

Termenii cheie duc singuri la secțiunea potrivită. Dacă un termen apare în text sub altă formă, se adaugă în `WORDING` din `src/lib/search.js`.

## Rulare locală

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```

Se publică pe ramura `gh-pages`. Adresa de bază, `/calc-platform/`, e setată în `vite.config.js`.

## Fonturi

Playfair Display, Source Serif 4 și JetBrains Mono sunt incluse în `src/fonts` (licența SIL Open Font License, în `src/fonts/OFL.txt`).
