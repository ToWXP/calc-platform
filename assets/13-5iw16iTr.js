const e=`---
titlu: Automatizarea sarcinilor
rezumat: Shell scripting Bash: variabile, structuri condiționale, bucle, funcții, case, cron jobs, systemd timers și automatizare avansată.
termeni: script | shebang | bash | variabilă | if | elif | else | for | while | until | break | continue | funcție | case | cron | crontab | at | systemd timer | $? | $1 | $@ | $# | chmod +x | set -e | local | readonly
---

## 1. Introducere în scripting și noțiuni de bază

Automatizarea înseamnă executarea acțiunilor fără intervenția unei persoane. Scriptingul = automatizare prin comenzi scrise într-un fișier (script).

Diferența script vs. program:
• Un script este interpretat direct de un shell sau interpretor (bash, python)
• Un program este compilat în cod mașină executabil direct
• Diferența devine neclară modern (Python e interpretat dar extrem de complex)

Crearea și rularea unui script Bash:
  #!/bin/bash              → shebang — indică interpretorul
  # Acesta este un comentariu
  echo 'Hello, World!'    → comanda

  chmod +x script.sh       → faci scriptul executabil
  ./script.sh              → rulare din directorul curent
  bash script.sh           → rulare explicit cu bash (fără chmod +x)

Variabile:
  NUME='Ana'               → definire (fără spații în jurul =)
  echo $NUME               → accesare
  VARSTA=25
  echo "Salut, $NUME! Ai $VARSTA ani."
  read -p 'Introdu numele: ' INPUT    → citire input de la utilizator
  readonly PI=3.14         → variabilă constantă

Argumentele scriptului:
  $0 = numele scriptului
  $1 $2 ... = argumentele poziționale
  $@ = toate argumentele
  $# = numărul de argumente
  $? = codul de ieșire al ultimei comenzi (0=succes)

### De la comenzi la script

Un script bun începe în terminal. Încerci comenzile una câte una, apoi le pui în fișier și înlocuiești valorile fixe cu argumente. Pentru o copie datată a unui director:
~~~bash
#!/bin/bash
# copie.sh: arhivează directorul primit ca argument
sursa=$1
arhiva="$(basename "$sursa")-$(date +%F).tar.gz"
tar -czf "$arhiva" "$sursa"
echo "Am creat $arhiva"
~~~

\`$(date +%F)\` dă data în forma \`2025-03-14\`, care se ordonează corect alfabetic. Varianta întărită a scriptului e în [13.6].

Un script pe care îl folosești des se pune în \`~/bin\` sau \`~/.local/bin\`. Pe Ubuntu, aceste directoare intră în PATH la următoarea autentificare, dacă există.

### "$@" sau $*

~~~bash
#!/bin/bash
# arg.sh
echo "am primit $# argumente"
for a in "$@"; do echo "[$a]"; done
echo "fără ghilimele:"
for a in $*; do echo "[$a]"; done
~~~
~~~terminal
$ ./arg.sh "Ana Maria" Ion
am primit 2 argumente
[Ana Maria]
[Ion]
fără ghilimele:
[Ana]
[Maria]
[Ion]
~~~

\`"$@"\` păstrează argumentele așa cum au fost date. Folosește-l mereu când le dai mai departe altei comenzi. De la al zecelea argument se scrie cu acolade: \`\${10}\`.

### De ce nu pornește scriptul

| Mesaj | Cauză | Rezolvare |
|---|---|---|
| \`Permission denied\` | lipsește dreptul de execuție | \`chmod +x script.sh\` |
| \`command not found\` pentru \`script.sh\` | directorul curent nu e în PATH | \`./script.sh\` |
| \`/bin/bash^M: bad interpreter\` (versiunile noi: \`required file not found\`) | fișier salvat pe Windows, cu sfârșit de rând CRLF | \`sed -i 's/\\r$//' script.sh\` |
| \`[[: not found\` sau \`Syntax error: "(" unexpected\` | rulat cu \`sh\` în loc de Bash | \`#!/bin/bash\` și \`./script.sh\` |
| \`unexpected end of file\` | un \`if\`, \`for\` sau o ghilimea neînchise | \`bash -n script.sh\` |

### Depanarea

  bash -n script.sh     → verifică sintaxa, fără să ruleze
  bash -x script.sh     → afișează fiecare comandă, după înlocuirea variabilelor
  shellcheck script.sh  → găsește greșeli obișnuite și le explică (pachetul shellcheck)

~~~terminal
$ bash -x prag.sh
+ X=3
+ '[' 3 -gt 2 ']'
+ echo mare
mare
~~~

Pentru o singură porțiune, pune \`set -x\` înainte și \`set +x\` după ea.

## 2. Structuri condiționale

if-elif-else:
~~~bash
if [ condiție ]; then
  comenzi
elif [ altă_condiție ]; then
  comenzi
else
  comenzi
fi
~~~

Operatori de test cu [ ]:
  Numeric: -eq (=), -ne (≠), -lt (<), -gt (>), -le (≤), -ge (≥)
  String: = (egal), != (diferit), -z (șir gol), -n (șir nevid)
  Fișiere: -f (fișier există), -d (director există), -r (citibil), -w (scriibil), -x (executabil), -s (nenull)
  Combinator: ! (NOT), -a (AND), -o (OR)

Exemplu:
~~~bash
if [ -f "$FISIER" ]; then
  echo "Fișierul există"
elif [ -d "$FISIER" ]; then
  echo "E un director"
else
  echo "Nu există"
fi
~~~

[[ ]] — varianta extinsă (mai sigură, suportă regex):
~~~bash
if [[ $VARSTA -gt 18 && $TARA == 'RO' ]]; then
  echo "Adult din România"
fi
if [[ $EMAIL =~ ^[a-z]+@[a-z]+\\.[a-z]+$ ]]; then
  echo "Email valid"
fi
~~~

(( )) — pentru expresii aritmetice:
  if (( VARSTA > 18 )); then echo 'Major'; fi

### if verifică un cod de ieșire

\`[\` nu e o paranteză, ci o comandă, cu argumente despărțite de spații. De aici erorile:
~~~terminal
$ if [1 -eq 1]; then echo da; fi
[1: command not found
$ X=""
$ [ $X = da ] && echo da
bash: [: =: unary operator expected
~~~

În al doilea caz variabila vidă a dispărut, iar comanda a rămas \`[ = da ]\`. Cu ghilimele, \`[ "$X" = da ]\`, e corect. Și mai înșelător, \`[ -f $FISIER ]\` cu variabila goală devine \`[ -f ]\`, care e adevărat.

Pentru că \`if\` se uită doar la codul de ieșire, orice comandă poate sta în locul testului:
~~~bash
if grep -q '^ana:' /etc/passwd; then
    echo 'există contul ana'
fi
if ! ping -c 1 -W 2 192.168.1.1 > /dev/null; then
    echo 'routerul nu răspunde' >&2
fi
~~~

Forma \`comandă; if [ $? -eq 0 ]\` face același lucru mai lung și se strică dacă adaugi un \`echo\` între ele.

### Text sau număr

~~~terminal
$ [[ 10 > 9 ]] && echo da || echo nu
nu
$ [ 10 -gt 9 ] && echo da || echo nu
da
$ (( 10 > 9 )) && echo da || echo nu
da
~~~

În \`[[ ]]\`, \`>\` compară alfabetic, iar „1” vine înaintea lui „9”. Cu \`[ ]\` e și mai rău: \`[ 10 > 9 ]\` creează un fișier numit \`9\`. Pentru numere folosește \`-gt\` sau \`(( ))\`.

Zerourile din față schimbă baza: \`$((08 + 1))\` dă \`value too great for base\`, pentru că 08 e citit în octal. Pentru luni și zile, scrie \`$((10#$luna + 1))\`.

### Care dintre ele?

| | Când |
|---|---|
| \`[ ]\` | scripturi care trebuie să meargă și cu sh |
| \`[[ ]]\` | orice script Bash: nu taie variabilele, are \`&&\`, \`\\|\\|\`, \`=~\` și modele |
| \`(( ))\` | numere |

În \`[ ]\`, \`-a\` și \`-o\` sunt considerate depășite; scrie \`[ ... ] && [ ... ]\`.

La \`=~\`, expresia se scrie fără ghilimele, altfel e comparată literal. Părțile dintre paranteze ajung în \`BASH_REMATCH\`:
~~~bash
if [[ $EMAIL =~ ^([a-z]+)@([a-z.]+)$ ]]; then
    echo "\${BASH_REMATCH[1]} la \${BASH_REMATCH[2]}"    # ana la upb.ro
fi
~~~

În \`[[ ]]\`, \`==\` compară cu un model de globbing: \`[[ $f == *.txt ]]\`.

## 3. Bucle

for — iterare peste o listă sau un interval:
  for i in 1 2 3 4 5; do echo $i; done
  for i in {1..10}; do echo $i; done
  for i in {0..20..2}; do echo $i; done    → pas de 2
  for fisier in *.txt; do cat "$fisier"; done
  for ((i=0; i<10; i++)); do echo $i; done  → stil C

while — repetare cât timp condiția e adevărată:
~~~bash
while [ $CONTOR -lt 10 ]; do
  echo $CONTOR
  CONTOR=$((CONTOR + 1))
done

# Citire linie cu linie dintr-un fișier:
while IFS= read -r linie; do
  echo "Linie: $linie"
done < fișier.txt
~~~

until — repetare cât timp condiția e FALSĂ:
~~~bash
until [ $CONTOR -ge 10 ]; do
  echo $CONTOR
  CONTOR=$((CONTOR+1))
done
~~~

break și continue:
  break        → ieșire imediată din buclă
  continue     → sare la iterația următoare
  break 2      → ieșire din 2 bucle imbricate

Bucle utile:
~~~bash
# Procesare output comandă linie cu linie:
ps aux | while read linie; do echo "Proces: $linie"; done
~~~

### Nu parcurge ieșirea lui ls

\`for f in $(ls *.txt)\` taie numele la spații. Folosește direct modelul: \`for f in *.txt\`. Dacă nu se potrivește nimic, bucla rulează o dată cu textul \`*.txt\`. Două soluții:
~~~bash
for f in *.txt; do
    [[ -e $f ]] || continue
    echo "$f"
done

shopt -s nullglob      # un model fără potriviri dispare
~~~

### Intervale cu variabile

\`{1..$N}\` nu merge, pentru că acoladele se desfac înaintea variabilelor; rezultatul e textul \`{1..3}\`. Folosește \`for ((i=1; i<=N; i++))\` sau \`$(seq 1 "$N")\`.

### Variabila care se pierde

~~~terminal
$ n=0; printf 'a\\nb\\n' | while read -r l; do n=$((n+1)); done; echo $n
0
$ n=0; while read -r l; do n=$((n+1)); done < <(printf 'a\\nb\\n'); echo $n
2
~~~

În primul caz, \`while\` e la capătul unui pipe, deci rulează într-un proces copil, iar \`n\` din shell-ul principal nu se schimbă. \`< <(comandă)\` îi dă aceeași intrare fără pipe.

### Citirea corectă a unui fișier

În \`while IFS= read -r linie\`, \`IFS=\` păstrează spațiile de la început, iar \`-r\` păstrează \`\\\`. Dacă fișierul nu se termină cu un sfârșit de rând, ultima linie se pierde; forma completă e:
~~~bash
while IFS= read -r linie || [[ -n $linie ]]; do
    echo "$linie"
done < fisier.txt
~~~

Cu alt separator, \`read\` împarte pe câmpuri:
~~~bash
while IFS=: read -r nume _ uid _ _ home shell; do
    (( uid >= 1000 )) && echo "$nume are $home și $shell"
done < /etc/passwd
~~~

> Atenție: o comandă din buclă care citește de la intrare, cum e ssh, consumă restul fișierului, iar bucla se oprește după prima linie. Dă-i intrare goală: \`ssh "$gazda" uptime < /dev/null\`.

Pentru sute de mii de linii, o buclă Bash e foarte lentă: pornește procese la fiecare pas. Același lucru în awk durează o clipă.

### Vectori

~~~bash
gazde=(web1 web2 "db principal")
gazde+=(backup)
echo "\${#gazde[@]}"            # 4
for g in "\${gazde[@]}"; do echo "$g"; done
~~~

Vectorii sunt felul corect de a ține o listă de nume cu spații sau de a construi opțiuni: \`opt=(-a -v); rsync "\${opt[@]}" sursa/ dest/\`.

## 4. Funcții și case

Funcții — blocuri de cod reutilizabile:
~~~bash
function salut() {
  echo "Salut, $1!"
}
# sau echivalent:
salut() {
  local VAR_LOCALA='valoare'    # local = vizibilă doar în funcție
  echo "Parametru: $1"
  return 0                      # returnează codul de ieșire
}
~~~

  salut 'Ana'     → apel funcție

Returnarea valorilor (prin echo + substituție de comandă):
~~~bash
obtine_data() {
  echo $(date +%Y-%m-%d)
}
DATA=$(obtine_data)
echo "Data: $DATA"
~~~

case — switch echivalent:
~~~bash
case $OPTIUNE in
  'start')
    echo 'Pornire serviciu...'
    ;;
  'stop' | 'quit')      # mai multe valori cu |
    echo 'Oprire serviciu...'
    ;;
  [0-9]*)               # pattern glob
    echo 'Ai introdus un număr'
    ;;
  *)
    echo 'Opțiune necunoscută'
    ;;
esac
~~~

Script complet cu funcții:
~~~bash
#!/bin/bash
set -euo pipefail    # oprire la erori, variabile nedefinite, erori pipe

verificare_root() {
  if [[ $EUID -ne 0 ]]; then
    echo 'Scriptul trebuie rulat ca root!' >&2
    exit 1
  fi
}
verificare_root
~~~

### return nu întoarce o valoare

\`return\` dă un cod de ieșire între 0 și 255, bun pentru „a mers sau nu”. Rezultatul se scrie cu \`echo\` și se prinde cu \`$( )\`. De aceea o funcție care întoarce astfel o valoare trebuie să-și trimită mesajele pe stderr:
~~~bash
gaseste_config() {
    local f
    for f in ./app.conf ~/.app.conf /etc/app.conf; do
        if [[ -r $f ]]; then echo "$f"; return 0; fi
    done
    echo 'nu am găsit nicio configurare' >&2
    return 1
}

if conf=$(gaseste_config); then
    echo "folosesc $conf"
fi
~~~

Variabilele dintr-o funcție sunt globale dacă nu scrii \`local\`, deci o funcție poate schimba din greșeală un \`i\` al buclei care a chemat-o.

### Ce face și ce nu face set -euo pipefail

• \`-e\` oprește scriptul la prima comandă care eșuează.
• \`-u\` tratează o variabilă nedefinită ca eroare: \`NEDEF: unbound variable\`.
• \`pipefail\` propagă eroarea din interiorul unui pipe ([7.4]).

\`-e\` nu se aplică în condiții (\`if\`, \`&&\`, \`||\`), ceea ce e intenționat. Are însă o scăpare:
~~~bash
local x=$(comanda_care_esueaza)    # eroarea se pierde: local a reușit
local x; x=$(comanda_care_esueaza) # așa se oprește
~~~

\`grep\` se termină cu 1 când nu găsește nimic, deci cu \`-e\` oprește scriptul; dacă e un rezultat acceptabil, scrie \`grep ... || true\`.

### Curățenie la ieșire

~~~bash
temp=$(mktemp)
trap 'rm -f "$temp"' EXIT
~~~

Codul din \`trap ... EXIT\` rulează oricum s-ar termina scriptul: normal, cu eroare sau la Ctrl+C. mktemp creează un fișier cu nume unic, pe care îl poate citi doar proprietarul. Un nume fix ca \`/tmp/date.txt\` se poate ciocni cu al altei rulări sau poate fi pregătit dinainte de altcineva.

### Opțiuni pentru script

getopts citește opțiuni scurte. Litera urmată de \`:\` primește o valoare:
~~~bash
verbos=0
iesire=raport.txt
while getopts ':vo:' opt; do
    case $opt in
        v) verbos=1 ;;
        o) iesire=$OPTARG ;;
        *) echo "Opțiune greșită: -$OPTARG" >&2; exit 2 ;;
    esac
done
shift $((OPTIND - 1))      # rămân doar argumentele obișnuite
~~~

În modelele din \`case\` se folosește globbing, nu regex: \`*.tar.gz)\`, \`[Yy]*)\`. Primul model care se potrivește câștigă, deci \`*)\` stă la sfârșit.

## 5. cron, at și automatizare avansată

cron — planificator de task-uri periodice:
  crontab -e    → editează cron jobs ale utilizatorului curent
  crontab -l    → listează cron jobs
  crontab -r    → șterge toate cron jobs

Formatul crontab:

| Minute | Oră | ZiLună | Lună | ZiSăptămână | Comandă | Când rulează |
|---|---|---|---|---|---|---|
| 0 | 2 | * | * | 0 | /backup.sh | duminică la 2:00 |
| */15 | * | * | * | * | /check.sh | la fiecare 15 minute |
| 0 | 9 | 1 | * | * | /raport.sh | în prima zi a lunii la 9:00 |
| 30 | 8 | * | * | 1-5 | /reminder.sh | luni-vineri la 8:30 |
| @reboot | | | | | /startup.sh | la fiecare boot |
| @daily | | | | | /cleanup.sh | o dată pe zi |

/etc/cron.d/ — cron jobs sistem. /etc/cron.daily/, /etc/cron.hourly/ etc.

at — execuție unică la o oră specificată:
  at 14:30                → programează un job la 14:30 (introduci comenzile, Ctrl+D la final)
  at now + 2 hours        → peste 2 ore
  atq                     → listează job-urile planificate
  atrm JOB_NR             → șterge un job

systemd timers — alternativă robustă la cron:
  Se creează un fișier .service + un fișier .timer corespunzător.
  Avantaje față de cron: log-uri în journald, dependențe, retry la eșec.

Automatizare avansată:
• ansible — automatizare infrastructură prin YAML playbooks
• puppet/chef — configuration management
• expect — automatizare sesiuni interactive (SSH, ftp)
• supervisor — monitorizare și restart automat procese
• GNU parallel — execuție paralelă eficientă
  parallel cmd ::: arg1 arg2 arg3

### Merge în terminal, nu merge în cron

E cea mai frecventă problemă și are mereu aceleași cauze:

| Cauză | Rezolvare |
|---|---|
| PATH e foarte scurt (\`/usr/bin:/bin\`) | cale completă la comenzi sau o linie \`PATH=...\` la începutul crontab-ului |
| \`~/.bashrc\` nu e citit | setează variabilele în script |
| directorul curent e home, nu cel al scriptului | căi absolute sau \`cd "$(dirname "$0")"\` |
| \`%\` în comandă înseamnă rând nou | \`\\%\`, de exemplu \`date +\\%F\`, sau pune comanda într-un script |
| ieșirea se trimite prin mail, pe care nu îl citește nimeni | redirecteaz-o într-un fișier |

O linie bine scrisă:
~~~
30 2 * * * /home/ana/bin/backup.sh >> /home/ana/backup.log 2>&1
~~~

Poți imita mediul cron înainte de a aștepta până la 2:30: \`env -i HOME="$HOME" PATH=/usr/bin:/bin /bin/sh -c '/home/ana/bin/backup.sh'\`. Dacă a pornit sau nu se vede cu \`journalctl -u cron\` (pe Fedora, \`crond\`).

> Atenție: \`crontab -r\` șterge totul fără să întrebe, iar \`r\` e lângă \`e\` pe tastatură. Păstrează o copie: \`crontab -l > ~/crontab.txt\`.

### Două detalii ale formatului

• Dacă sunt completate și ziua lunii, și ziua săptămânii, e destul să se potrivească una. \`0 9 13 * 5\` rulează în fiecare vineri și în fiecare 13, nu doar în vinerile de 13.
• În \`/etc/crontab\` și \`/etc/cron.d/\`, după cele cinci câmpuri urmează utilizatorul: \`0 3 * * * root /usr/local/bin/x\`. În \`crontab -e\` nu.

Fișierele din \`/etc/cron.daily\` trebuie să fie executabile și, pe Debian și Ubuntu, să nu aibă punct în nume: \`backup.sh\` e ignorat fără niciun mesaj, \`backup\` merge. \`run-parts --test /etc/cron.daily\` arată ce s-ar rula.

### Să nu pornească de două ori

Dacă o sarcină durează mai mult decât intervalul ei, următoarea pornește peste ea. flock ține un lacăt cât timp rulează comanda:
~~~
*/5 * * * * flock -n /tmp/sincronizare.lock /home/ana/bin/sincronizare.sh
~~~
Cu \`-n\`, a doua instanță renunță imediat.

### Un timer systemd complet

\`/etc/systemd/system/copie.service\`:
~~~ini
[Unit]
Description=Copie de rezervă

[Service]
Type=oneshot
User=ana
ExecStart=/home/ana/bin/backup.sh /home/ana/Documente /mnt/backup
~~~
\`/etc/systemd/system/copie.timer\`:
~~~ini
[Unit]
Description=Copie de rezervă în fiecare noapte

[Timer]
OnCalendar=*-*-* 02:30
Persistent=true
RandomizedDelaySec=10m

[Install]
WantedBy=timers.target
~~~
~~~bash
sudo systemctl daemon-reload
sudo systemctl enable --now copie.timer
systemctl list-timers copie.timer
sudo systemctl start copie.service      # o rulare de probă, acum
journalctl -u copie.service -n 20
~~~

Se activează timerul, nu serviciul. \`Persistent=true\` rulează la pornire ce s-a pierdut cât calculatorul era oprit, ceea ce cron nu face. Expresiile de timp se verifică cu \`systemd-analyze calendar 'Mon..Fri 08:30'\`, care afișează următoarea rulare.

### Ce alegi

| Situație | Folosești |
|---|---|
| ceva simplu, periodic, pe un server mereu pornit | cron |
| un laptop, dependențe, jurnal, limite de resurse | timer systemd |
| o singură dată, mai târziu | \`at\` |
| un program care trebuie să ruleze mereu | serviciu systemd ([9.5]) |
| aceeași configurare pe multe calculatoare | Ansible |

## 6. Un script de copie, scris cu grijă

Scriptul de mai jos adună tot ce s-a discutat. Arhivează un director, verifică arhiva și păstrează doar ultimele copii.
~~~bash
#!/bin/bash
# Arhivează un director și păstrează ultimele N copii.
# Folosire: backup.sh [-n copii] sursă destinație
set -euo pipefail

copii=7
while getopts ':n:h' opt; do
    case $opt in
        n) copii=$OPTARG ;;
        h) echo "Folosire: \${0##*/} [-n copii] sursă destinație"; exit 0 ;;
        *) echo "Opțiune greșită: -$OPTARG" >&2; exit 2 ;;
    esac
done
shift $((OPTIND - 1))

if (( $# != 2 )); then
    echo "Folosire: \${0##*/} [-n copii] sursă destinație" >&2
    exit 2
fi
sursa=\${1%/}
dest=\${2%/}

[[ -d $sursa ]] || { echo "Nu există directorul $sursa" >&2; exit 1; }
[[ $copii =~ ^[1-9][0-9]*$ ]] || { echo "Număr de copii greșit: $copii" >&2; exit 2; }
mkdir -p "$dest"

nume=$(basename "$sursa")
arhiva="$dest/$nume-$(date +%F_%H%M%S).tar.gz"
temp=$(mktemp "$dest/.$nume.XXXXXX")
trap 'rm -f "$temp"' EXIT

tar -czf "$temp" -C "$(dirname "$sursa")" "$nume"
tar -tzf "$temp" > /dev/null
mv "$temp" "$arhiva"
echo "Gata: $arhiva ($(du -h "$arhiva" | cut -f1))"

# cele mai noi întâi; de la copia N+1 încolo se șterg
mapfile -t vechi < <(ls -1t "$dest/$nume"-*.tar.gz | tail -n "+$((copii + 1))")
for f in "\${vechi[@]}"; do
    rm -- "$f"
    echo "Șters: $f"
done
~~~

~~~terminal
$ ./backup.sh -n 2 note copii
Gata: copii/note-2025-03-14_022931.tar.gz (12K)
Șters: copii/note-2025-03-12_023004.tar.gz
$ ./backup.sh nimic copii; echo $?
Nu există directorul nimic
1
~~~

De ce e scris așa:
• Arhiva se face sub un nume temporar și primește numele final abia după verificare. O copie întreruptă nu poate fi confundată cu una bună. \`mv\` în același director e instantaneu.
• \`tar -C\` intră în directorul părinte, deci arhiva conține \`note/\`, nu \`home/ana/note/\`.
• Copiile vechi se șterg la sfârșit, după ce cea nouă există.
• Codurile de ieșire diferă: 2 pentru folosire greșită, 1 pentru o problemă la rulare. Cron sau alt script le poate deosebi.
• Mesajele de eroare merg pe stderr, deci \`> log\` nu le ascunde.

Ce nu rezolvă: copiile stau pe același calculator dacă destinația nu e un disc extern sau un server. Pentru a trimite mai departe, \`rsync -a copii/ lab:copii/\` ([11.5]). Pentru date multe, programe ca restic sau borg păstrează doar diferențele și criptează.

### Când să nu mai folosești Bash

Dacă scriptul trece de vreo sută de linii, are nevoie de structuri de date, de JSON sau de calcule cu zecimale, treci la Python. Bash e bun la pornit și legat programe, nu la calculat: \`$((7 / 2))\` dă 3.

## Exerciții

### Numără pe tipuri
Scrie un script care primește un director și afișează câte fișiere, câte directoare și câte legături simbolice conține, recursiv. Fără argument, folosește directorul curent.
Rezolvare:
~~~bash
#!/bin/bash
dir=\${1:-.}
if [[ ! -d $dir ]]; then
    echo "$dir nu e director" >&2
    exit 1
fi
echo "Fișiere:    $(find "$dir" -type f | wc -l)"
echo "Directoare: $(find "$dir" -mindepth 1 -type d | wc -l)"
echo "Legături:   $(find "$dir" -type l | wc -l)"
~~~
\`\${1:-.}\` înseamnă „primul argument sau \`.\`”. \`-mindepth 1\` nu numără directorul însuși.

### Repară scriptul
Scriptul ar trebui să șteargă arhivele mai vechi de 30 de zile, dar are cel puțin cinci probleme. Găsește-le.
~~~bash
#!/bin/sh
DIR = $1
cd $DIR
for f in $(ls *.tar.gz)
do
  if [[ $(find $f -mtime +30) ]]
  then rm $f
  fi
done
~~~
Rezolvare:
1. \`DIR = $1\` are spații, deci încearcă să ruleze comanda \`DIR\`.
2. \`cd $DIR\` fără argument duce în home, iar dacă directorul nu există, bucla șterge din directorul curent. Trebuie \`cd "$DIR" || exit 1\`.
3. \`[[ ]]\` nu există în \`sh\`.
4. \`$(ls ...)\` și \`$f\` fără ghilimele se strică la nume cu spații.
5. Nu se verifică dacă argumentul lipsește.

Toată treaba se poate face cu o singură comandă:
~~~bash
#!/bin/bash
dir=\${1:?Folosire: $0 director}
find "$dir" -maxdepth 1 -name '*.tar.gz' -mtime +30 -print -delete
~~~

### Supraveghează discul
Scrie un script care afișează un avertisment pentru fiecare partiție ocupată peste un prag dat (implicit 80%) și se termină cu codul 1 dacă a găsit vreuna. Programează-l din oră în oră.
Rezolvare:
~~~bash
#!/bin/bash
prag=\${1:-80}
cod=0
while read -r procent punct; do
    if (( \${procent%\\%} > prag )); then
        echo "$punct e plin în proporție de $procent"
        cod=1
    fi
done < <(df --output=pcent,target -x tmpfs -x devtmpfs -x squashfs | tail -n +2)
exit "$cod"
~~~
~~~
0 * * * * /home/ana/bin/disc.sh 85 >> /home/ana/disc.log 2>&1
~~~
\`\${procent%\\%}\` scoate semnul \`%\`. Cu \`df | while ...\` în locul lui \`< <(...)\`, variabila \`cod\` ar rămâne 0.

### Citește programarea
Spune când rulează: \`0 */6 * * *\`, \`15 14 1 * *\`, \`*/10 8-17 * * 1-5\`, \`0 0 1,15 * *\`.
Rezolvare:
1. la 0:00, 6:00, 12:00 și 18:00, în fiecare zi
2. la 14:15, în prima zi a lunii
3. din 10 în 10 minute, între 8:00 și 17:50, de luni până vineri
4. la miezul nopții, pe 1 și pe 15 ale fiecărei luni

### Un meniu
Scrie un script care afișează un meniu cu trei opțiuni (spațiu pe disc, memorie, ieșire) și îl reia până când se alege ieșirea.
Rezolvare:
~~~bash
#!/bin/bash
while true; do
    printf '\\n1) Disc\\n2) Memorie\\n3) Ieșire\\n'
    read -rp 'Alege: ' op || exit 0
    case $op in
        1) df -h / ;;
        2) free -h ;;
        3) exit 0 ;;
        *) echo 'Alege 1, 2 sau 3.' ;;
    esac
done
~~~
\`read ... || exit 0\` oprește bucla la Ctrl+D. Fără el, scriptul ar afișa meniul la nesfârșit.

## Întrebări

? Ce rol are prima linie, \`#!/bin/bash\`?
= Îi spune kernelului ce interpretor să pornească atunci când fișierul e rulat direct.
? Ce diferență e între \`"$@"\` și \`$*\`?
= \`"$@"\` păstrează fiecare argument întreg, chiar dacă are spații. \`$*\` fără ghilimele le taie la spații.
? De ce dă eroare \`[ $X = da ]\` când X e vidă?
= Variabila dispare și rămâne \`[ = da ]\`. Cu ghilimele, \`[ "$X" = da ]\`, șirul vid rămâne un argument.
? Ce afișează \`[[ 10 > 9 ]] && echo da\` și de ce?
= Nimic: comparația e alfabetică, iar „1” e înaintea lui „9”. Pentru numere: \`(( 10 > 9 ))\` sau \`-gt\`.
? O variabilă modificată în \`cmd | while read ...\` își pierde valoarea. De ce?
= Bucla rulează într-un proces copil, din cauza pipe-ului. Se folosește \`while ... done < <(cmd)\`.
? Ce face \`set -euo pipefail\`?
= Oprește scriptul la prima eroare, la folosirea unei variabile nedefinite și când eșuează orice comandă dintr-un pipe.
? La ce folosește \`trap '...' EXIT\`?
= Rulează o comandă de curățenie oricum s-ar termina scriptul, de exemplu ștergerea fișierelor temporare.
? Un script merge în terminal, dar nu în cron. Primele două lucruri de verificat?
= PATH-ul, mult mai scurt în cron, și căile relative. Apoi ieșirea de eroare, redirectată într-un fișier.
? Când rulează \`0 9 13 * 5\`?
= La 9:00 în fiecare vineri și în fiecare zi de 13: când ambele câmpuri de zi sunt completate, ajunge unul.
? Ce avantaj are un timer systemd cu \`Persistent=true\` față de cron?
= Rulează la pornire sarcina ratată cât calculatorul a fost oprit.
? Cum întoarce o funcție Bash un text?
= Îl scrie cu \`echo\`, iar apelantul îl prinde cu \`$(funcție)\`. \`return\` dă doar un cod între 0 și 255.
? De ce \`bash -n\` înainte de a rula un script?
= Verifică sintaxa fără să execute nimic.
`;export{e as default};
