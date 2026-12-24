const e=`---
titlu: Interfața linie de comandă
rezumat: Shell Bash avansat: facilități interactive, redirectare I/O, pipe-uri, variabile, expandări, globbing, expresii regulate și procesarea textului.
termeni: Bash | Zsh | stdin | stdout | stderr | redirectare | pipe | variabilă | export | $PATH | $? | globbing | regex | grep | sed | awk | find | Tab completion | Readline | Ctrl+R | subshell | expandare | PS1
---

## 1. Tipuri de interfețe și shell-ul Bash

Aplicațiile și sistemele oferă trei tipuri de interfețe:
• GUI (Graphical User Interface) — elemente WIMP, pe desktop și mobile
• CLI (Command Line Interface) — prompt text, eficient și universal, preferat de utilizatorii tehnici
• WebUI — interfață accesibilă prin browser

Shell-ul este un interpretor de comenzi care rulează într-un terminal.

Tipuri de shell:
• Bash (Bourne Again SHell) — shell-ul implicit pe majoritatea distribuțiilor Linux
• Zsh — extensibil, popular cu Oh My Zsh, completare avansată
• Fish — syntax highlighting și autocomplete implicit
• Dash — shell POSIX minimal, mai rapid, folosit pentru script-uri
• sh — Bourne Shell original, sintaxă de bază

Promptul poate conține: username, hostname, directorul curent:
  student@uso:~$   → utilizator, mașină, director (~=home), caracter prompt

Fișiere de configurare Bash (încărcate în ordine):
1. /etc/profile (global, pentru toate shell-urile login)
2. ~/.bash_profile sau ~/.bashrc (personal)

### Ce fișier de configurare se citește

Depinde de cum a pornit shell-ul:

| Pornire | Exemplu | Citește |
|---|---|---|
| login | consolă text, SSH, \`su -\` | \`/etc/profile\`, apoi primul găsit dintre \`~/.bash_profile\`, \`~/.bash_login\`, \`~/.profile\` |
| interactiv, fără login | o fereastră nouă de terminal | \`/etc/bash.bashrc\` (Debian/Ubuntu) și \`~/.bashrc\` |
| script | \`bash script.sh\`, cron | niciunul |

Pe Ubuntu există \`~/.profile\`, care la rândul lui încarcă \`~/.bashrc\`. Dacă îți creezi singur un \`~/.bash_profile\`, \`~/.profile\` nu se mai citește și unele setări par să dispară.

Practic: aliasurile și promptul se pun în \`~/.bashrc\`, variabilele de mediu în \`~/.profile\`. Modificarea se vede în shell-urile noi; pentru cel curent, \`source ~/.bashrc\`.

Rândul „script” explică o problemă frecventă: un alias sau un PATH din \`~/.bashrc\` există în terminal, dar nu și în script sau în cron.

### \`bash\` sau sh

Pe Debian și Ubuntu, \`/bin/sh\` e dash, nu Bash. Un script care începe cu \`#!/bin/sh\` sau e pornit cu \`sh script.sh\` nu are \`[[ ]]\`, vectori sau \`{1..5}\`. Mesajul tipic e \`[[: not found\`. Dacă folosești facilități Bash, scrie \`#!/bin/bash\` și pornește-l cu \`./script.sh\` sau cu bash.

## 2. Facilități interactive: Tab, istoric, Readline

Tab Completion — la apăsarea Tab, shell-ul completează automat:
• Numele comenzii: typ<Tab> → type
• Fișiere și directoare: ls /etc/net<Tab> → ls /etc/network/
• Apăsarea Tab de două ori afișează toate variantele posibile

Istoricul comenzilor:
• Săgeată ↑/↓ sau Ctrl+P/Ctrl+N — navigare în istoric
• Ctrl+R — reverse search interactiv (tastezi și caută în istoric)
• !! — refolosește ultima comandă (util pentru a adăuga sudo: sudo !!)
• !-3 — refolosește a 3-a comandă anterioară
• !ls — refolosește ultima comandă care a început cu ls
• history — afișează istoricul (~/.bash_history)

Combinații Readline (disponibile și în Python shell, MySQL etc.):

| Combinație | Efect |
|---|---|
| Ctrl+A | Salt la începutul liniei |
| Ctrl+E | Salt la sfârșitul liniei |
| Alt+B / Alt+F | Un cuvânt înapoi / înainte |
| Ctrl+U | Șterge până la începutul liniei |
| Ctrl+K | Șterge până la sfârșitul liniei |
| Alt+D | Șterge cuvântul din față |
| Alt+. | Completează cu ultimul argument al comenzii anterioare |
| Ctrl+C | SIGINT — oprește procesul curent |
| Ctrl+D | EOF — închide shell-ul (dacă linia e goală) |

### Cum le folosești împreună

O sesiune obișnuită: ai rulat o comandă lungă acum o oră și vrei s-o repeți cu alt fișier.
1. Ctrl+R și câteva litere din ea. Apăsarea repetată a lui Ctrl+R merge la potrivirile mai vechi.
2. Săgeata dreaptă sau Ctrl+E aduce comanda pe linie fără s-o ruleze. Enter ar rula-o direct.
3. Alt+B și Alt+D până la cuvântul de schimbat, scrii altul, Enter.

Dacă ai trecut de potrivirea bună, Ctrl+S ar trebui să meargă înapoi, dar terminalul o interceptează (vezi [1.5]); \`stty -ixon\` în \`~/.bashrc\` o eliberează.

Alte combinații care economisesc timp:
  Ctrl+W        → șterge cuvântul din stânga
  Ctrl+Y        → lipește ce ai șters cu Ctrl+U, Ctrl+K sau Ctrl+W
  Ctrl+L        → curăță ecranul
  Ctrl+X Ctrl+E → deschide linia în editor, util pentru comenzi lungi
  !$            → ultimul argument al comenzii anterioare
  ^vechi^nou    → repetă ultima comandă cu o înlocuire

De exemplu, \`mkdir proiecte/uso-tema1\` și apoi \`cd !$\`.

### Istoricul

Fiecare terminal își scrie istoricul în \`~/.bash_history\` la închidere, de aceea o comandă dată într-o fereastră nu apare în alta. O parolă scrisă din greșeală pe linia de comandă rămâne acolo:
  history -d 512              → șterge o intrare
  HISTCONTROL=ignoreboth      → nu reține duplicatele consecutive și comenzile care încep cu spațiu
  HISTSIZE=10000              → câte comenzi se țin

Pe Ubuntu \`ignoreboth\` e deja în \`~/.bashrc\`, deci un spațiu în fața comenzii o ține în afara istoricului.

### Ajutor, fără browser

  man ls              → manualul; \`/text\` caută, \`n\` merge mai departe, \`q\` iese
  man 5 passwd        → pagina despre fișierul passwd, nu despre comandă
  man -k arhiv        → caută în titlurile manualelor
  help cd             → ajutor pentru comenzile interne ale Bash
  comandă --help      → rezumatul opțiunilor

Numărul e secțiunea: 1 comenzi, 2 apeluri de sistem, 3 funcții C, 5 formate de fișiere, 8 administrare.

## 3. Funcționarea shell-ului: PATH, fork/exec, comenzi interne vs. externe

Variabila PATH:
Când introduci o comandă, shell-ul caută executabilul în directoarele din $PATH (separate prin :):
  /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

Pentru comanda ls, caută pe rând în fiecare director din PATH. Dacă nu găsește: command not found.
  which ls    → /bin/ls (afișează calea executabilului)
  type ls     → ls is /bin/ls (tipul comenzii: internă/externă/alias)

Crearea unui proces la rularea unei comenzi:
1. fork() — shell-ul creează un proces copil identic cu el
2. exec() — procesul copil înlocuiește imaginea sa cu executabilul comenzii
3. Shell-ul se blochează cu wait() așteptând terminarea procesului copil
4. La terminare, shell-ul citește codul de ieșire ($?): 0=succes, altă valoare=eroare
Pentru rulare în background (neblocant): comandă &

Comenzi interne vs. externe:

| Criteriu | Interne | Externe |
|---|---|---|
| Parte din shell | Da | Nu |
| Executabil dedicat | Nu | Da |
| Overhead | Redus | Mai mare |
| Exemple | cd, exit, echo, type, export | ls, ps, grep, find |

cd TREBUIE să fie internă: dacă ar fi externă, ar schimba directorul procesului copil, nu al shell-ului curent.

### Ordinea reală a căutării

Când scrii un nume, Bash se uită pe rând la: aliasuri, cuvinte cheie (\`if\`, \`for\`), funcții, comenzi interne, comenzi a căror cale o ține minte și abia apoi în PATH. \`type\` arată ce a găsit:
~~~terminal
$ type cd
cd is a shell builtin
$ type for
for is a shell keyword
$ type ls
ls is aliased to \`ls --color=auto'
$ type -a echo
echo is a shell builtin
echo is /usr/bin/echo
echo is /bin/echo
~~~

\`type -a\` e mai bun decât \`which\`, care știe doar de PATH. Când o comandă se comportă ciudat, începe cu el: poate ai un alias sau altă versiune, instalată în \`/usr/local/bin\`. Un alias se ocolește cu \`\\ls\` sau \`command ls\`.

### Modificarea lui PATH

~~~bash
export PATH="$HOME/bin:$PATH"
~~~

Ce e la început câștigă. Dacă uiți \`$PATH\` din dreapta (\`export PATH=$HOME/bin\`), nu mai merge nici ls: directoarele sistemului au dispărut din listă. Nu e nimic stricat; închide terminalul sau scrie \`export PATH=/usr/bin:/bin\`.

Directorul curent nu e în PATH, de aceea un program de lângă tine se pornește cu \`./program\`. E o măsură de siguranță: altfel, un fișier numit \`ls\` pus de cineva în \`/tmp\` s-ar executa când listezi directorul.

### Codul de ieșire

~~~terminal
$ grep -q root /etc/passwd; echo $?
0
$ grep -q nimeni_asa /etc/passwd; echo $?
1
$ ls /nimic; echo $?
ls: cannot access '/nimic': No such file or directory
2
$ lss; echo $?
lss: command not found
127
~~~

| Cod | Înseamnă |
|---|---|
| 0 | succes |
| 1 până la 125 | eșec, cu sensul dat de program; la grep, 1 e „nimic găsit”, iar 2 e eroare |
| 126 | fișierul există, dar nu poate fi executat |
| 127 | comandă negăsită |
| 128 + N | oprit de semnalul N ([4.4]) |

\`$?\` se schimbă după fiecare comandă, inclusiv după echo. Dacă ai nevoie de el mai târziu, salvează-l: \`rez=$?\`.

## 4. Redirectare I/O, pipe-uri și variabile

Descriptori de fișiere standard:
• stdin (0) — intrarea standard (implicit: tastatura)
• stdout (1) — ieșirea standard (implicit: terminalul)
• stderr (2) — ieșirea de erori (implicit: terminalul)

Redirectare:
  comandă > fișier        → stdout → fișier (suprascrie)
  comandă >> fișier       → stdout → fișier (append)
  comandă 2> erori.log    → stderr → fișier
  comandă 2>&1            → combină stderr cu stdout
  comandă > /dev/null     → aruncă output-ul
  comandă < fișier        → stdin din fișier
  ( ls ; ps ) > output    → subshell — redirectează output-ul mai multor comenzi

Înlănțuire și pipe:
  cmd1 | cmd2             → stdout al cmd1 devine stdin al cmd2
  cmd1 ; cmd2             → execuție secvențială (indiferent de rezultat)
  cmd1 && cmd2            → cmd2 se execută DOAR dacă cmd1 a reușit (exit 0)
  cmd1 || cmd2            → cmd2 se execută DOAR dacă cmd1 a eșuat

Variabile:
  VAR=valoare             → definire variabilă (fără spații în jurul =)
  echo $VAR sau \${VAR}    → accesare
  export VAR              → exportă ca variabilă de mediu (moștenită de procese copil)
  unset VAR               → ștergere variabilă
  env                     → afișează toate variabilele de mediu

Variabile predefinite importante:
$PATH, $HOME, $USER, $SHELL, $PWD, $? (cod ieșire), $$ (PID shell), $# (nr. argumente script), $1, $2... (argumente script), $@ (toate argumentele)

### Redirectările se citesc de la stânga la dreapta

\`2>&1\` înseamnă „fă descriptorul 2 o copie a ceea ce e acum descriptorul 1”. Contează deci ce era 1 în momentul acela:
~~~terminal
$ ls /nimic > tot.txt 2>&1
$ cat tot.txt
ls: cannot access '/nimic': No such file or directory
$ ls /nimic 2>&1 > tot.txt
ls: cannot access '/nimic': No such file or directory
~~~

În primul caz, 1 merge la fișier, apoi 2 îl urmează. În al doilea, 2 copiază ecranul, iar abia după aceea 1 e mutat în fișier. Bash are și forma scurtă \`&> tot.txt\`.

### Fișierul se golește înainte să pornească programul

\`sort lista.txt > lista.txt\` produce un fișier gol: shell-ul îl deschide pentru scriere, deci îl golește, și abia apoi pornește sort. Folosește \`sort -o lista.txt lista.txt\` sau un fișier temporar. Cu \`set -o noclobber\`, \`>\` refuză să suprascrie un fișier existent, iar \`>|\` o face intenționat.

### \`tee\`, here-document și fișiere „fabricate”

  make 2>&1 | tee build.log    → vezi ieșirea și o păstrezi în fișier
  comandă | tee -a jurnal.log  → adaugă la sfârșit
  wc -w <<< 'trei cuvinte aici'  → dă un text drept intrare
  diff <(sort a.txt) <(sort b.txt)  → compară două ieșiri fără fișiere temporare

Un here-document trimite mai multe rânduri la intrare:
~~~bash
cat > config.ini <<'EOF'
port=8080
cale=$HOME/date
EOF
~~~
Cu \`'EOF'\` între apostrofuri, textul rămâne neschimbat. Fără ele, \`$HOME\` ar fi înlocuit.

### Codul de ieșire al unui pipe

E cel al ultimei comenzi, deci o eroare de la început trece neobservată: \`false | true; echo $?\` afișează 0. În scripturi, \`set -o pipefail\` face ca pipe-ul să eșueze dacă eșuează orice parte a lui.

Pe pipe trece doar stdout. \`ls /nimic | grep No\` nu filtrează nimic, pentru că mesajul e pe stderr; \`ls /nimic 2>&1 | grep No\` da.

### && și || nu sunt if

\`cmd1 && cmd2 || cmd3\` pare „dacă, altfel”, dar cmd3 rulează și când cmd1 reușește, iar cmd2 eșuează. Pentru orice contează, scrie \`if\` ([13.2]). Forma sigură și utilă e cea simplă: \`cd proiect && make\`.

### Variabile: trei greșeli

~~~terminal
$ VAR = 3
VAR: command not found
$ nume="Ana Maria"
$ touch $nume
$ ls
Ana  Maria
$ fisier=raport
$ echo $fisier_vechi

$ echo \${fisier}_vechi
raport_vechi
~~~

1. Cu spații în jurul lui \`=\`, shell-ul crede că \`VAR\` e o comandă.
2. Fără ghilimele, valoarea e tăiată la spații. Regula simplă: scrie mereu \`"$nume"\`.
3. \`$fisier_vechi\` e altă variabilă, care nu există, deci e vidă. Acoladele arată unde se termină numele.

O variabilă neexportată există doar în shell-ul curent:
~~~terminal
$ X=1; bash -c 'echo "[$X]"'
[]
$ export X; bash -c 'echo "[$X]"'
[1]
$ LANG=C ls /nimic
ls: cannot access '/nimic': No such file or directory
~~~
Ultima formă setează variabila doar pentru comanda respectivă. \`LANG=C\` (sau \`LC_ALL=C\`) e utilă când vrei mesajul de eroare în engleză, ca să-l cauți.

## 5. Expandări, Globbing, Escaping și Expresii Regulate

Expandări shell (evaluate înainte de execuția comenzii):
  ~                       → valoarea $HOME
  lab{02,03,04}          → lab02 lab03 lab04 (expandare acolade)
  $((3 + 4))             → 7 (aritmetică)
  $(comandă) sau \`cmd\`  → substituție comandă (outputul devine argument)
  \${#VAR}                → numărul de caractere din VAR
  \${VAR/vechi/nou}       → înlocuire în VAR
  \${VAR#prefix}          → șterge prefix din VAR
  \${VAR%sufix}           → șterge sufix din VAR

Globbing (expandare căi cu caractere speciale):
  *     → orice șir de caractere (ex: ls *.txt)
  ?     → orice caracter o singură dată (ex: ls fișier?.c)
  [abc] → oricare din a, b sau c (ex: ls [Ff]isier*)

Escaping metacaractere:
  'text literal'  → totul literal, inclusiv $, *, !, etc.
  "text"          → literal, dar $ și expandările funcționează
  \\caracter       → escaped doar caracterul următor

Expresii regulate (regex) — pentru grep, sed, awk:
  .     → orice caracter
  *     → de oricâte ori caracterul anterior (inclusiv 0)
  +     → cel puțin o dată
  ?     → o dată sau niciodată
  ^     → început de linie
  $     → sfârșit de linie
  [a-z] → orice caracter din interval
  [^abc]→ orice caracter ÎN AFARĂ de a, b, c
  \\d    → cifră (în Perl regex: grep -P)

Personalizarea promptului cu $PS1:
  \\u = username
  \\h = hostname
  \\w = dir curent
  \\t = ora
  \\$ = caracter $

### Ce se întâmplă cu o linie înainte să pornească programul

Bash prelucrează linia în ordine: acolade, tildă, variabile, substituții și aritmetică, tăierea în cuvinte la spații, globbing, scoaterea ghilimelelor. Programul primește rezultatul. ls nu vede niciodată \`*.txt\`, ci lista de nume.

Cu \`echo\` în fața comenzii vezi exact ce va primi:
~~~terminal
$ echo rm *.txt
rm a.txt b.txt
$ echo fisier_{01..03}.txt
fisier_01.txt fisier_02.txt fisier_03.txt
$ echo *.xyz
*.xyz
~~~

Ultimul exemplu arată că un model fără potriviri rămâne scris ca atare. De aici mesaje ca \`rm: cannot remove '*.xyz'\`.

Acoladele nu verifică nimic pe disc, doar scriu variante, deci merg pentru nume care încă nu există. \`cp config.ini{,.bak}\` e o scurtătură pentru \`cp config.ini config.ini.bak\`.

### Ce păstrează ghilimelele

~~~terminal
$ X='doua  cuvinte'
$ echo $X
doua cuvinte
$ echo "$X"
doua  cuvinte
$ echo '$X'
$X
~~~

Fără ghilimele, cele două spații au dispărut: valoarea a fost tăiată în două argumente, iar \`echo\` le-a scris cu un singur spațiu între ele.

### Bucăți dintr-un nume

~~~terminal
$ F=raport.tar.gz
$ echo \${F%.gz} \${F%%.*} \${F#*.} \${F##*.} \${#F}
raport.tar raport tar.gz gz 13
~~~

\`%\` taie de la sfârșit, \`#\` de la început. Dublate, taie cât mai mult. Pe tastatura americană, \`#\` e la stânga lui \`$\`, iar \`%\` la dreapta, exact ca partea pe care o taie.
  \${VAR:-implicit}   → valoarea sau textul dat, dacă variabila lipsește ori e vidă
  \${VAR:?mesaj}      → oprește cu mesaj dacă variabila lipsește ori e vidă
  \${VAR//vechi/nou}  → înlocuiește toate aparițiile, nu doar prima

### Globbing nu e regex

\`*\` înseamnă „orice, oricât” în globbing și „caracterul dinainte, de oricâte ori” în regex. „Orice, oricât” se scrie \`.*\` în regex. \`grep '*.txt'\` nu caută fișiere, ci textul literal \`*.txt\`, cu orice caracter în locul punctului.

| Vreau | Globbing | Regex |
|---|---|---|
| se termină în .txt | \`*.txt\` | \`\\.txt$\` |
| un singur caracter oarecare | \`?\` | \`.\` |
| începe cu a sau b | \`[ab]*\` | \`^[ab]\` |

### Regex pas cu pas

O adresă de e-mail simplă, construită din bucăți: \`^\` începutul liniei, \`[a-z]+\` una sau mai multe litere, \`@\` el însuși, \`[a-z]+\` domeniul, \`\\.\` un punct adevărat, \`[a-z]+\` terminația, \`$\` sfârșitul:
~~~terminal
$ grep -E '^[a-z]+@[a-z]+\\.[a-z]+$' r.txt
ana@upb.ro
~~~

grep fără \`-E\` folosește regex de bază, unde \`+\`, \`?\`, \`|\`, \`( )\` și \`{ }\` trebuie precedate de \`\\\` ca să aibă sens special. Cel mai simplu e să scrii mereu \`grep -E\`. (\`egrep\` face același lucru, dar versiunile noi avertizează că e depășit.)

  grep -E '[0-9]{2}-[0-9]{2}-[0-9]{4}' f  → o dată de forma 12-03-2025
  grep -Eo '[0-9]+' f                     → doar partea potrivită, câte una pe linie
  grep -Ev '^(#|$)' /etc/ssh/sshd_config  → fără comentarii și linii goale
  grep -w ana f                           → cuvântul întreg, nu și „banana”
  grep -C 3 eroare jurnal.log             → cu trei linii înainte și după

Potrivirea e lacomă: \`".*"\` pe linia \`"a" și "b"\` prinde tot, de la prima ghilimea la ultima. Folosește \`"[^"]*"\`, adică orice în afară de ghilimele.

## 6. Procesare text și utilitare avansate

Filtre de text (stdin → prelucrare → stdout):
  grep 'pattern' fișier    → extrage liniile care conțin pattern
  cut -d: -f1 /etc/passwd  → extrage coloana 1 (separator :)
  sort fișier              → sortare. sort -n (numeric), -r (invers), -k2 (după coloana 2)
  uniq                     → elimină liniile duplicate consecutive (folosit după sort)
  wc -l / -w / -c         → numără linii/cuvinte/octeți
  tr 'a-z' 'A-Z'          → transformă minuscule în majuscule
  head -n 5 / tail -n 5   → primele/ultimele 5 linii

sed — prelucrare text prin substituire:
  sed 's/vechi/nou/g' fișier       → înlocuiește toate aparițiile
  sed -n '/start/,/end/p'          → afișează linii între două tipare
  sed '/pattern/d'                  → șterge liniile care conțin pattern

awk — limbaj de programare pentru filtrare text structurat:
  awk '{print $1, $3}' fișier      → afișează coloanele 1 și 3
  awk -F':' '{print $1}' /etc/passwd    → separator : coloana 1
  awk '$3 > 1000 {print $1}' fișier    → filtru numeric

find — căutare avansată cu exec:
  find /etc -name '*.conf' -exec cat {} \\;
  find . -type f | xargs ls -l

One-linere (combinații pipe):
  < /dev/urandom tr -d -c 'A-Za-z_0-9' | head -c 12    → generare parolă
  cat /etc/passwd | cut -d: -f1 | sort | uniq           → utilizatori sortați

### Un jurnal de server, întrebare cu întrebare

Fișierul \`acces.log\` are câte o cerere pe linie: adresa, data, cererea, codul de răspuns și numărul de octeți.
~~~
10.0.0.5 - - [12/Mar/2025:10:01:12] "GET /index.html" 200 5120
10.0.0.8 - - [12/Mar/2025:10:01:15] "GET /login" 200 1830
10.0.0.5 - - [12/Mar/2025:10:02:03] "GET /logo.png" 200 20480
10.0.0.9 - - [12/Mar/2025:10:02:41] "GET /admin" 403 312
10.0.0.9 - - [12/Mar/2025:10:02:44] "GET /admin" 403 312
10.0.0.8 - - [12/Mar/2025:10:03:10] "POST /login" 302 0
10.0.0.9 - - [12/Mar/2025:10:03:12] "GET /backup.zip" 404 153
10.0.0.5 - - [12/Mar/2025:10:04:55] "GET /note.pdf" 200 91022
~~~

Cine face cele mai multe cereri? Se construiește pas cu pas, uitându-te la ieșire după fiecare \`|\`:
~~~terminal
$ cut -d' ' -f1 acces.log | sort | uniq -c | sort -rn
      3 10.0.0.9
      3 10.0.0.5
      2 10.0.0.8
~~~
\`cut\` ia adresa, \`sort\` pune adresele egale una lângă alta, \`uniq -c\` le numără, \`sort -rn\` ordonează numeric, descrescător. Fără primul \`sort\`, \`uniq\` ar număra greșit, pentru că observă doar repetările vecine.

Ce cereri au eșuat și câți octeți a primit fiecare adresă?
~~~terminal
$ awk '$7 >= 400 {print $1, $6, $7}' acces.log
10.0.0.9 /admin" 403
10.0.0.9 /admin" 403
10.0.0.9 /backup.zip" 404
$ awk '{t[$1] += $8} END {for (ip in t) print t[ip], ip}' acces.log | sort -rn
116622 10.0.0.5
1830 10.0.0.8
777 10.0.0.9
~~~

awk taie singur linia la spații. În a doua comandă, \`t\` e un tabel cu adresa drept cheie, iar \`END\` rulează o singură dată, după ultima linie. Adresa 10.0.0.9 cere pagini interzise și arhive: cineva caută ce poate fura.

### Ce unealtă aleg

| Am de făcut | Folosesc |
|---|---|
| păstrez sau elimin linii întregi | grep |
| iau coloane separate de un caracter fix | \`cut\` |
| iau coloane separate de spații multiple, calculez | awk |
| înlocuiesc text | sed |
| înlocuiesc sau șterg caractere | tr |
| mai mult de trei condiții sau structuri complicate | un script Python |

\`cut\` numără fiecare spațiu, deci pe ieșirea lui \`ls -l\` sau \`ps\`, aliniată cu spații multiple, dă rezultate greșite. Acolo folosește awk.

### \`sort\` fără surprize

~~~terminal
$ printf '10\\n9\\n100\\n1\\n' | sort | tr '\\n' ' '
1 10 100 9
$ printf '10\\n9\\n100\\n1\\n' | sort -n | tr '\\n' ' '
1 9 10 100
~~~
Implicit se compară ca text. \`sort -h\` înțelege și mărimile scrise de du: \`du -sh * | sort -h\`. Pentru coloane: \`sort -t: -k3 -n /etc/passwd\` ordonează după UID.

### sed în fișier

sed scrie rezultatul pe ecran și lasă fișierul neatins. Verifică întâi, apoi adaugă \`-i\`:
  sed 's/^port=.*/port=8080/' c.conf         → vezi rezultatul
  sed -i.bak 's/^port=.*/port=8080/' c.conf  → modifică fișierul și păstrează originalul în c.conf.bak
  sed -n '10,20p' fișier                     → liniile 10 până la 20
  sed 's|/usr/bin|/opt/bin|g' fișier         → alt separator, util când textul conține \`/\`

\`-i\` fără sufix nu lasă copie.

### xargs și numele cu spații

xargs ia nume de la intrare și le pune ca argumente. Implicit taie la spații:
~~~terminal
$ find . -name '*.log' | xargs ls
ls: cannot access './x': No such file or directory
ls: cannot access 'y.log': No such file or directory
./z.log
$ find . -name '*.log' -print0 | xargs -0 ls
'./x y.log'   ./z.log
~~~

Perechea \`-print0\` și \`-0\` desparte numele prin octetul nul, care nu poate apărea într-un nume. Cu rm în loc de ls, diferența dintre cele două linii e un fișier șters din greșeală.
  xargs -n 1        → câte un argument la fiecare pornire
  xargs -P 4 -n 1   → patru procese deodată
  xargs -I{} mv {} vechi/{}  → pune numele oriunde în comandă
  xargs -r          → nu pornește comanda dacă intrarea e goală

Formele scurte din exemplele de mai sus: \`cut -d: -f1 /etc/passwd\` citește direct fișierul, deci \`cat\` nu e necesar, iar \`sort -u\` înlocuiește \`sort | uniq\`.

## Exerciții

### Unde merge ieșirea?
Scrie o comandă care caută în \`/etc\` fișierele \`*.conf\`, pune numele găsite în \`conf.txt\`, iar erorile în \`erori.txt\`. Apoi varianta care le pune pe toate în \`tot.txt\`.
Rezolvare:
~~~bash
find /etc -name '*.conf' > conf.txt 2> erori.txt
find /etc -name '*.conf' > tot.txt 2>&1
~~~
În a doua, ordinea contează: \`2>&1\` după redirectarea lui stdout.

### Top cinci comenzi
Afișează cele mai folosite cinci comenzi din istoricul tău.
Rezolvare:
~~~bash
history | awk '{print $2}' | sort | uniq -c | sort -rn | head -5
~~~
\`$1\` e numărul din istoric, \`$2\` numele comenzii. Comenzile date cu sudo apar toate ca „sudo”. Dacă ai \`HISTTIMEFORMAT\` setat, data mută coloanele.

### Curăță un fișier de configurare
Din \`/etc/ssh/ssh_config\`, afișează doar liniile active: fără comentarii (inclusiv cele cu spații în față) și fără linii goale.
Rezolvare:
~~~bash
grep -Ev '^[[:space:]]*(#|$)' /etc/ssh/ssh_config
~~~
\`[[:space:]]*\` acceptă spații sau Tab-uri la început, \`(#|$)\` înseamnă „urmează un comentariu sau sfârșitul liniei”, iar \`-v\` inversează selecția.

### Utilizatori adevărați
Din \`/etc/passwd\`, afișează numele și shell-ul conturilor cu UID de cel puțin 1000, fără \`nobody\`, ordonate alfabetic.
Rezolvare:
~~~terminal
$ awk -F: '$3 >= 1000 && $1 != "nobody" {print $1, $7}' /etc/passwd | sort
ana /bin/bash
student /bin/bash
~~~

### Redenumire în masă, întâi pe uscat
Ai \`poza (1).JPG\`, \`poza (2).JPG\` și așa mai departe. Redenumește-le în \`poza_1.jpg\`, \`poza_2.jpg\`. Afișează comenzile înainte să le execuți.
Rezolvare:
~~~bash
for f in poza\\ \\(*\\).JPG; do
    n=\${f#*\\(}
    n=\${n%\\)*}
    echo mv -- "$f" "poza_$n.jpg"
done
~~~
\`\${f#*\\(}\` taie totul până la prima paranteză, \`\${n%\\)*}\` taie de la ultima încolo; rămâne numărul. Dacă lista arată bine, scoate \`echo\`.

### Ce afișează?
Fără să rulezi, spune ce afișează fiecare linie, apoi verifică.
~~~bash
A=5; echo "$A" '$A' \\$A
echo {a,b}{1,2}
false && echo unu || echo doi; echo $?
echo "Sunt $(ls /etc | wc -l) intrări în /etc"
~~~
Rezolvare:
~~~
5 $A $A
a1 a2 b1 b2
doi
0
Sunt 214 intrări în /etc
~~~
Numărul din ultima linie e al sistemului tău. \`$?\` e 0 pentru că ultima comandă executată, \`echo doi\`, a reușit.

## Întrebări

? De ce trebuie să fie cd comandă internă?
= Un program extern rulează într-un proces copil și ar schimba doar directorul copilului.
? Ce diferență e între \`> f 2>&1\` și \`2>&1 > f\`?
= Prima trimite ambele ieșiri în fișier. În a doua, stderr rămâne pe ecran, pentru că a copiat stdout înainte de mutarea lui în fișier.
? De ce pui \`sort\` înainte de uniq?
= uniq observă doar liniile egale aflate una după alta. \`sort\` le aduce împreună.
? Ce înseamnă codurile de ieșire 0, 126 și 127?
= Succes; fișier găsit, dar care nu poate fi executat; comandă negăsită.
? Ce diferență e între apostrofuri și ghilimele?
= Între apostrofuri totul e literal. Între ghilimele se mai înlocuiesc variabilele și substituțiile, dar rezultatul nu e tăiat la spații.
? Ce înseamnă \`*\` în globbing și ce înseamnă în regex?
= În globbing, orice șir de caractere. În regex, caracterul dinainte repetat de zero sau mai multe ori.
? O variabilă setată în terminal nu se vede în scriptul pornit de acolo. De ce?
= Nu a fost exportată. \`export VAR\` o pune în mediul moștenit de procesele copil.
? Ce valoare are \`\${F%.*}\` pentru \`F=arhiva.tar.gz\`?
= \`arhiva.tar\`: \`%\` taie de la sfârșit cea mai scurtă potrivire a modelului \`.*\`.
? De ce golește \`sort f > f\` fișierul?
= Shell-ul deschide fișierul pentru scriere, deci îl golește, înainte să pornească sort. Varianta corectă e \`sort -o f f\`.
? Cum dai în siguranță lui xargs nume cu spații?
= \`find ... -print0 | xargs -0 comandă\`: numele sunt despărțite prin octetul nul.
? Ai adăugat un alias în \`~/.bashrc\`, dar în script nu există. De ce?
= Scripturile rulează într-un shell neinteractiv, care nu citește \`~/.bashrc\`. În plus, aliasurile nu se expandează implicit în scripturi.
`;export{e as default};
