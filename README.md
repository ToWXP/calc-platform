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
| `#/index` | index de termeni |
| `#/cauta?q=chmod` | căutare |

Tasta `/` duce la căutare, `Esc` întoarce la cuprins.

## Modificarea textului

Tot textul e în `src/chaptersData.js`. Câmpul `content` al unei secțiuni se scrie așa:

```text
Un paragraf stă lipit de marginea din stânga.

• element de listă
• termen — explicație
  - element de sub-listă

1. pas numerotat

  ls -l              → rând cu o comandă și explicația ei (minimum două spații în față)

| Cap | Cap |
|---|---|
| celulă | celulă, cu \\| pentru o bară verticală |

~~~bash
echo "cod redat exact cum e scris"
~~~
```

Rândurile indentate puse imediat sub un element de listă țin de acel element. În JavaScript, `\` și `` ` `` din text se scriu `\\` și `` \` ``.

O comandă nouă primește font de cod și buton de copiere dacă e trecută în `src/content/commands.js`.

Termenii din `keyTerms` duc singuri la secțiunea potrivită. Dacă un termen apare în text sub altă formă, se adaugă în `WORDING` din `src/lib/search.js`.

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
