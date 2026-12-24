const e=`---
titlu: Procese
rezumat: Gestionarea proceselor: creare, stări, monitorizare, priorități, semnale, foreground/background, pipe-uri și daemoni.
termeni: proces | PID | PPID | fork | exec | Running | Sleeping | Zombie | ps | top | htop | pgrep | semnal | SIGTERM | SIGKILL | nice | renice | daemon | systemd | pipe | foreground | background | job control
---

## 1. Ce este un proces? Programe vs. Procese

Un proces este o aplicație în execuție în sistemul de operare, folosind resursele sistemului (procesor, memorie, sistem de fișiere) pentru a realiza o acțiune.

Diferența program vs. proces:
• Program = fișier executabil stocat pe disc (cod inert)
• Proces = programul încărcat în memorie și în execuție (entitate activă)

Când pornim o aplicație, se creează un proces prin:
1. fork() — creează un proces copil identic cu shell-ul (syscall)
2. exec() — înlocuiește imaginea procesului copil cu executabilul comenzii

Atributele unui proces:
• PID (Process ID) — identificator unic al procesului
• PPID (Parent Process ID) — PID-ul procesului părinte
• UID (User ID) — utilizatorul care a pornit procesul
• GID (Group ID) — grupul utilizatorului
• Starea curentă (Running, Sleeping, Zombie etc.)
• Prioritatea (nice value)
• Resursele folosite (memorie, timp CPU)

### Ce se întâmplă când scrii ls și apeși Enter

1. Bash caută executabilul în directoarele din PATH și găsește \`/bin/ls\`.
2. Bash cheamă \`fork()\`. Acum există două procese Bash aproape identice, cu PID-uri diferite.
3. Copilul pregătește redirectările, dacă există (\`>\`, \`|\`), apoi cheamă \`exec()\`. Programul din memoria lui e înlocuit cu ls; PID-ul rămâne același.
4. Părintele așteaptă cu \`wait()\`. De aceea promptul nu apare până nu se termină ls. Cu \`&\` la sfârșitul comenzii, părintele nu mai așteaptă.
5. ls se termină cu un cod de ieșire. Bash îl citește, îl pune în \`$?\` și afișează promptul.

Despărțirea în doi pași are un rost: între \`fork()\` și \`exec()\` copilul poate schimba unde merge ieșirea, fără ca programul pornit să știe. Așa funcționează toate redirectările din [7.4].

Se poate vedea cine e părintele cui:
~~~terminal
$ echo $$
2417
$ ps -o pid,ppid,stat,cmd
  PID  PPID STAT CMD
 2417  2409 Ss   bash
 2731  2417 R+   ps -o pid,ppid,stat,cmd
~~~

\`$$\` e PID-ul shell-ului. ps are alt PID, iar PPID-ul lui e cel al shell-ului care l-a pornit.

### Ce moștenește copilul

Copilul primește o copie a variabilelor de mediu, directorul curent, umask-ul și fișierele deschise ale părintelui. E o copie: ce schimbă copilul nu se vede la părinte. De aceea un script care face \`cd\` nu îți schimbă directorul din terminal, iar o variabilă setată într-un script dispare odată cu el.

### Procese și fire de execuție

Un proces poate avea mai multe fire de execuție (threads), care împart aceeași memorie și lucrează în paralel. Două procese nu își văd memoria una alteia. Browserele folosesc un proces separat pentru fiecare grup de pagini tocmai ca o pagină blocată să nu le strice pe celelalte. Firele unui proces se văd cu \`ps -T -p PID\` sau în \`top\`, apăsând \`H\`.

## 2. Stările unui proces

Un proces poate fi în una din următoarele stări:

| Stare | Simbol | Descriere |
|---|---|---|
| Running | R | Procesul rulează activ pe CPU sau este în coada de execuție |
| Sleeping (Interruptible) | S | Procesul așteaptă un eveniment (ex: input de la utilizator) |
| Sleeping (Uninterruptible) | D | Blocat așteptând I/O disc, nu poate fi oprit |
| Stopped | T | Procesul a fost suspendat (Ctrl+Z sau SIGSTOP) |
| Zombie | Z | Procesul s-a terminat, dar părintele nu a citit codul de ieșire |
| Idle | I | Idle kernel thread |

Ciclu de viață:
1. Creare (fork/exec)
2. Execuție (Running/Sleeping alternativ)
3. Terminare (normală cu exit() sau forțată cu SIGKILL)
4. Procesul devine Zombie până când părintele îi citește codul de ieșire prin wait()

### Coloana STAT din ps

Prima literă e starea din tabel. Celelalte aduc detalii:

| Semn | Înseamnă |
|---|---|
| \`s\` | lider de sesiune, de obicei shell-ul unui terminal sau un daemon |
| \`+\` | în prim-planul terminalului |
| \`l\` | are mai multe fire de execuție |
| \`<\` | prioritate ridicată (nice negativ) |
| \`N\` | prioritate redusă (nice pozitiv) |

\`Ss\` e deci un proces adormit care conduce o sesiune, iar \`R+\` unul care rulează în prim-plan. Pe un sistem normal aproape toate procesele sunt în \`S\`: așteaptă ceva și nu consumă procesor.

### Zombie: de ce apar și ce faci cu ei

Un zombie nu mai rulează și nu ocupă memorie. A rămas doar rândul lui din tabela de procese, cu codul de ieșire pe care părintele nu l-a cerut încă. \`kill -9\` nu are efect: procesul e deja mort.
~~~terminal
$ ps -eo pid,ppid,stat,cmd | awk '$3 ~ /^Z/'
 3120  3098 Z    [convert] <defunct>
~~~

Vinovat e părintele (aici, 3098), care nu apelează \`wait()\`. Dacă îl repornești, zombie-ul e preluat de procesul 1, care îi citește codul și îl șterge. Unul sau doi sunt o curiozitate; sute, în creștere, arată o eroare într-un program și pot epuiza PID-urile.

Situația inversă e procesul orfan: părintele a murit, copilul rulează mai departe. E preluat de procesul 1 (sau de \`systemd --user\`) și continuă normal.

### Starea D

Un proces în \`D\` așteaptă răspunsul unui dispozitiv, de obicei un disc sau un server de fișiere din rețea, și nu reacționează la semnale până nu primește răspunsul. O clipă în \`D\` e normală. Dacă rămâne așa minute întregi, caută problema la disc sau la rețea, nu la proces: \`dmesg | tail\` arată erorile de disc.

## 3. Monitorizarea proceselor

Comenzi pentru vizualizarea proceselor:

• ps aux — afișează toate procesele cu: utilizator, PID, %CPU, %MEM, VSZ, RSS, stare, comandă
  ps -ef  — format alternativ mai detaliat (include PPID)
  ps -u student — procesele unui utilizator specific

• top — monitor interactiv în timp real (afișare la 3 secunde):
  Taste: q (quit), k (kill process), r (renice), P (sort CPU), M (sort MEM), 1 (per-core CPU)

• htop — versiunea îmbunătățită a top (bare colorate, navigare cu săgețile, kill mai ușor)

• pgrep nume — caută PID-ul după numele comenzii
  pgrep -u student — procesele unui utilizator
  pgrep -l firefox — PID + nume

• pstree — afișează ierarhia proceselor ca arbore (vizualizează relația părinte-copil)

• /proc/PID/ — directorul cu informații despre fiecare proces:
  /proc/PID/status    → stare detaliată
  /proc/PID/cmdline   → comanda cu argumentele
  /proc/PID/maps      → zonele de memorie

### Coloanele din ps aux

~~~terminal
$ ps aux --sort=-%mem | head -4
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
student   2204  6.3 14.8 3312460 598212 ?      Sl   09:12   4:31 /usr/lib/firefox/firefox
student   1650  2.1  7.2 2915044 291876 tty2   Sl+  09:10   1:30 /usr/bin/gnome-shell
mysql      912  0.2  4.4 1154128 178320 ?      Sl   09:09   0:11 /usr/sbin/mysqld
~~~

• \`RSS\` e memoria aflată acum în RAM, în KiB: firefox ocupă aproximativ 584 MB. Pe aceasta te bazezi.
• \`VSZ\` e tot ce a rezervat programul, inclusiv ce nu a folosit niciodată. Un VSZ uriaș nu e un semn de problemă.
• \`%CPU\` în ps e media de la pornirea procesului, nu valoarea de acum. Pentru „acum” folosește top.
• \`TTY\` e terminalul de care ține procesul. \`?\` înseamnă că nu are, cum se întâmplă la daemoni.
• \`TIME\` e timpul de procesor consumat, nu cât a trecut de la pornire.

Suma RSS a tuturor proceselor depășește memoria folosită cu adevărat, pentru că bibliotecile comune sunt numărate la fiecare.

\`ps aux\` și \`ps -ef\` arată aceleași procese în două stiluri, BSD și UNIX. Pentru exact coloanele dorite:
  ps -eo pid,ppid,user,stat,%cpu,%mem,cmd --sort=-%cpu  → coloane alese, ordonate după procesor
  ps -fp 912                 → un singur proces, după PID
  ps -ef --forest            → arborele, desenat în lista de comenzi
  pgrep -af python           → PID și linia de comandă completă
  pstree -p student          → arborele proceselor unui utilizator, cu PID-uri

### Căutarea cu grep se găsește pe sine

~~~terminal
$ ps aux | grep sshd
root       845  0.0  0.1  72300  5644 ?        Ss   09:09   0:00 /usr/sbin/sshd -D
student   2790  0.0  0.0  13136  1064 pts/0    S+   10:21   0:00 grep sshd
~~~

Al doilea rând e chiar comanda grep. Un script care numără astfel rândurile va crede mereu că programul rulează. \`pgrep sshd\` nu are problema aceasta.

### Primele rânduri din \`top\`

~~~terminal
$ top
top - 10:42:11 up  1:33,  1 user,  load average: 3.12, 2.40, 1.10
Tasks: 214 total,   2 running, 211 sleeping,   0 stopped,   1 zombie
%Cpu(s): 62.5 us,  8.1 sy,  0.0 ni,  4.2 id, 25.0 wa,  0.0 hi,  0.2 si,  0.0 st
KiB Mem :  4028480 total,   212340 free,  2590112 used,  1226028 buff/cache
~~~

• \`load average\` e numărul mediu de procese care rulează, așteaptă procesorul sau sunt în starea D, pe ultimul minut, pe 5 și pe 15. Se compară cu numărul de nuclee (\`nproc\`): 3.12 pe 4 nuclee e în regulă, pe un nucleu înseamnă coadă. Aici crește: 1.10, 2.40, 3.12.
• \`us\` e timp în programe, \`sy\` în kernel, \`id\` liber, iar \`wa\` e timp în care procesorul stă pentru că așteaptă discul. Un \`wa\` mare spune că nu procesorul e problema.
• \`st\`, într-o mașină virtuală, e timpul luat de gazdă pentru altcineva.
• \`free\` mic nu înseamnă memorie plină. Linux folosește RAM-ul liber drept cache pentru disc și îl dă înapoi la nevoie. Contează \`available\` din \`free -h\`.

Un proces poate arăta 380% la procesor: 100% înseamnă un nucleu întreg.

### Alte ferestre spre același proces

  ls -l /proc/912/cwd        → directorul curent al procesului
  ls -l /proc/912/fd         → fișierele deschise
  tr '\\0' ' ' < /proc/912/cmdline  → linia de comandă, cu spații în loc de octeți nuli
  sudo lsof -p 912           → fișiere, biblioteci și conexiuni deschise
  sudo lsof /mnt/date        → cine folosește un disc (util la „target is busy”, [10.4])

## 4. Priorități (nice/renice) și Semnale (kill)

Priorități:
Valoarea nice variază de la -20 (prioritate maximă) la +19 (prioritate minimă, implicit 0). Procesele cu nice mic primesc mai mult timp de CPU.

  nice -n 10 comandă           → pornire cu prioritate redusă (nice=10)
  renice -n 5 -p PID           → modificare prioritate proces activ
  renice -n -5 -p PID          → doar root poate seta valori negative

Semnale — mecanismul de comunicare între procese (sau de la kernel la procese):

| Semnal | Număr | Efect |
|---|---|---|
| SIGHUP | 1 | Hangup — reîncarcă configurația (pentru daemoni) |
| SIGINT | 2 | Ctrl+C — întrerupe procesul |
| SIGKILL | 9 | Terminare forțată, nu poate fi ignorat |
| SIGTERM | 15 | Cerere de terminare elegantă (implicit la kill) |
| SIGSTOP | 19 | Suspendare (nu poate fi ignorat) |
| SIGCONT | 18 | Reluare după suspendare |

Trimiterea semnalelor:
  kill PID            → trimite SIGTERM (15) la PID
  kill -9 PID         → termină forțat (SIGKILL)
  kill -SIGTERM PID   → echivalent cu kill PID
  pkill -9 firefox    → trimite semnal după numele procesului
  killall firefox     → trimite SIGTERM tuturor proceselor cu acel nume

### Ce înseamnă o treaptă de \`nice\`

\`nice\` contează doar când mai multe procese se bat pe același procesor. Un program cu \`nice\` 19 pe un calculator liber merge la viteză maximă. Când există concurență, o diferență de o treaptă schimbă raportul cu aproximativ 1,25. Zece trepte dau cam 9 la 1.

Un utilizator obișnuit poate doar să mărească \`nice\`, nu să-l micșoreze la loc:
~~~terminal
$ renice -n 5 -p 2731
2731 (process ID) old priority 0, new priority 5
$ renice -n 0 -p 2731
renice: failed to set priority for 2731 (process ID): Permission denied
~~~

\`nice\` privește procesorul. Dacă o copie de rezervă face discul să răspundă greu, pornește-o cu \`ionice -c 3 comandă\`, care îi dă acces la disc doar când e liber (depinde de planificatorul de disc folosit).

### Cum oprești corect un proces

SIGTERM ajunge la program, care își poate salva datele, șterge fișierele temporare și închide conexiunile. SIGKILL nu ajunge la program: kernelul îl scoate direct. De aceea ordinea e:
1. \`kill PID\` și aștepți câteva secunde.
2. Verifici cu \`ps -p PID\`.
3. Dacă rulează în continuare, \`kill -9 PID\`.

O bază de date oprită cu \`-9\` trebuie să-și verifice fișierele la pornire, iar un editor pierde textul nesalvat.

Un proces oprit de un semnal lasă codul de ieșire 128 plus numărul semnalului:
~~~terminal
$ sleep 100 &
[1] 3310
$ kill -9 3310
$ wait 3310; echo $?
[1]+  Killed                  sleep 100
137
~~~

137 e 128 + 9, iar 143 e 128 + 15 (SIGTERM). Când un program moare singur cu 137, cauza e adesea kernelul, care a rămas fără memorie și a ales un proces de oprit (OOM killer). Se verifică cu \`sudo dmesg | grep -i 'out of memory'\`.

### Când \`kill\` nu are efect

| Ce vezi | Explicație |
|---|---|
| \`Operation not permitted\` | procesul e al altui utilizator; e nevoie de sudo |
| \`No such process\` | s-a terminat deja sau PID-ul e greșit |
| rămâne după SIGTERM | programul îl tratează sau e ocupat; așteaptă, apoi \`-9\` |
| rămâne și după SIGKILL, stare \`D\` | așteaptă un dispozitiv; vezi [4.2] |
| rămâne și după SIGKILL, stare \`Z\` | e deja mort; problema e la părinte |
| reapare cu alt PID | e pornit la loc de systemd; folosește \`systemctl stop\` |

> Atenție: \`pkill\` și \`killall\` se potrivesc după nume. \`pkill\` caută și fragmente, deci \`pkill java\` oprește orice proces cu „java” în nume. Verifică întâi cu \`pgrep -af java\`. Cu \`-x\` cere numele exact.

  kill -l            → lista tuturor semnalelor
  kill -0 PID        → nu trimite nimic, verifică doar dacă procesul există și ai drepturi asupra lui
  kill -STOP PID     → îngheață procesul
  kill -CONT PID     → îl dezgheață
  timeout 30 comandă → oprește comanda dacă durează peste 30 de secunde (cod 124)

SIGHUP are două sensuri. La închiderea terminalului îi anunță pe copii, iar cei mai mulți se opresc. Daemonii nu au terminal, așa că îl folosesc prin convenție ca să-și recitească fișierul de configurare; pentru servicii, \`systemctl reload nume\` face asta corect.

## 5. Foreground, Background, Job Control și Daemoni

Job control — gestionarea execuției proceselor în terminal:

  comandă &           → pornire direct în background
  Ctrl+Z              → suspendă procesul curent (îl trimite în Stopped)
  bg                  → reia un proces suspendat în background
  fg                  → aduce procesul din background în foreground
  fg %2               → aduce job-ul cu numărul 2 în foreground
  jobs                → listează toate job-urile din sesiunea curentă
  disown -h %1        → detașează job-ul de terminal (nu va fi oprit la închiderea terminalului)

  nohup comandă &       → rulează comanda imună la SIGHUP (terminalul se poate închide)

Pipe-uri — comunicare între procese prin stdout→stdin:
  ls -la | grep '.txt' | sort | head -5

Pipe-ul este un buffer în memorie; procesele rulează concurent.

Daemoni — procese de sistem care rulează în fundal, fără terminal:
• Nu au terminal asociat (terminal de control = ?)
• Pornite de sistem la boot
• Exemple: sshd (SSH), httpd (Apache), crond (cron), NetworkManager
• Pe sistemele moderne gestionați de systemd
  systemctl start/stop/restart/status serviciu
  systemctl enable/disable serviciu   → pornire automată la boot
  systemctl list-units --type=service  → toate serviciile

### Un exemplu complet

~~~terminal
$ sleep 300
^Z
[1]+  Stopped                 sleep 300
$ bg
[1]+ sleep 300 &
$ sleep 500 &
[2] 3402
$ jobs
[1]-  Running                 sleep 300 &
[2]+  Running                 sleep 500 &
$ kill %1
$ fg %2
sleep 500
^C
~~~

\`[2] 3402\` conține numărul job-ului și PID-ul. \`%2\` e valabil doar în shell-ul acesta, PID-ul e valabil peste tot. \`+\` marchează job-ul la care se referă \`fg\` și \`bg\` fără argument, iar \`-\` pe următorul.

Un proces din background care vrea să citească de la tastatură e oprit imediat și apare în \`jobs\` ca \`Stopped\`. Adu-l în față cu fg. Ieșirea, în schimb, continuă să apară pe ecran, amestecată cu ce scrii; redirecteaz-o într-un fișier.

### Să continue după deconectare

  nohup ./calcul.sh > calcul.log 2>&1 &   → pornire imună la SIGHUP, cu ieșirea într-un fișier
  disown -h %1                            → pentru un job pornit deja
  tmux                                    → o sesiune la care te poți întoarce
  tmux attach                             → revenirea la sesiune, chiar din altă conexiune SSH

Diferența: după \`nohup\` nu mai poți vorbi cu programul, doar îi citești fișierul. În tmux totul rămâne cum l-ai lăsat. Te desprinzi cu Ctrl+B, apoi \`d\`. Fără redirectare, nohup scrie în \`nohup.out\`.

### Pipe-ul în mișcare

Toate procesele dintr-un pipe pornesc deodată. Dacă cititorul e mai lent, bufferul (64 KiB implicit pe Linux) se umple și kernelul îl adoarme pe cel care scrie. Dacă cititorul termină primul, cel care scrie primește SIGPIPE și se oprește. Așa se explică de ce \`yes | head -2\` se termină, deși yes ar scrie la nesfârșit:
~~~terminal
$ yes | head -2
y
y
~~~

### Un serviciu, pe scurt

~~~terminal
$ systemctl status ssh
● ssh.service - OpenBSD Secure Shell server
   Loaded: loaded (/lib/systemd/system/ssh.service; enabled; vendor preset: enabled)
   Active: active (running) since Fri 2025-03-14 09:09:21 EET; 1h 24min ago
 Main PID: 845 (sshd)
~~~

\`enabled\` se referă la pornirea automată la boot, \`active\` la acum. Sunt independente: un serviciu poate fi activ și neactivat pentru boot sau invers. \`systemctl enable --now nume\` le face pe amândouă. Fișierele de serviciu și jurnalul sunt în [9.5].

## 6. Calculatorul merge greu: pașii

Întrebarea de început e ce resursă s-a terminat: procesor, memorie, disc sau rețea. Fiecare pas de mai jos exclude una.

1. \`uptime\` sau primul rând din \`top\`: load average față de \`nproc\`. Dacă e mic, calculatorul nu e încărcat, iar problema e într-un singur program sau în rețea.
2. Rândul \`%Cpu(s)\` din top. \`us\` mare înseamnă un program care calculează: apasă \`P\` și vezi care. \`wa\` mare înseamnă disc: treci la pasul 4.
3. \`free -h\`. Dacă \`available\` e aproape zero și swap-ul e folosit intens, memoria e problema: în \`top\` apasă \`M\`. \`vmstat 1\` arată în coloanele \`si\` și \`so\` cât se mută între RAM și swap; valori mari, continue, înseamnă că sistemul se sufocă.
4. \`iostat -x 1\` (pachetul sysstat): coloana \`%util\` aproape de 100 arată un disc ocupat. \`sudo iotop\` arată procesul vinovat.
5. \`df -h\`: o partiție la 100% produce erori ciudate, de la „nu pot salva” la servicii care nu pornesc.
6. \`journalctl -p err -b\`: erorile de la pornirea curentă.

### Exemplu

~~~terminal
$ uptime
 11:20:43 up  2:12,  1 user,  load average: 9.87, 8.40, 4.02
$ nproc
4
$ ps -eo pid,user,%cpu,%mem,stat,cmd --sort=-%cpu | head -4
  PID USER     %CPU %MEM STAT CMD
 4102 student  40.3  0.1 R+   ./simulare
 4103 student  39.8  0.1 R+   ./simulare
 4104 student  39.6  0.1 R+   ./simulare
~~~

Load 9.87 pe 4 nuclee înseamnă că mai mult de jumătate din procese stau la coadă. Vinovatul e un program de calcul pornit de mai multe ori: fiecare copie primește doar 40% dintr-un nucleu, pentru că împart cele patru nuclee cu restul. Nu e o eroare. Soluția nu e \`kill -9\`, ci să-i scazi prioritatea, ca restul să răspundă: \`renice -n 15 -p $(pgrep simulare)\`. Data viitoare îl pornești cu \`nice -n 15\`.

Dacă interfața grafică nu mai răspunde deloc, treci într-o consolă text (Ctrl+Alt+F3, vezi [1.1]) sau conectează-te prin SSH și fă aceiași pași de acolo.

## Exerciții

### Familia procesului
Pornește \`sleep 200\` în background, află PID-ul lui fără să te uiți la ce a afișat shell-ul, apoi arată că părintele e shell-ul tău.
Rezolvare:
~~~terminal
$ sleep 200 &
[1] 3521
$ pgrep -x sleep
3521
$ ps -o pid,ppid,stat,cmd -p $(pgrep -nx sleep)
  PID  PPID STAT CMD
 3521  2417 S    sleep 200
$ echo $$
2417
~~~
\`-n\` alege cel mai nou proces cu numele acesta, util dacă sunt mai multe. PID-ul ultimului proces pornit în background se află și direct, din \`$!\`.

### Fabrică un zombie
Rulează comanda de mai jos, așteaptă două secunde și găsește zombie-ul. Încearcă să-l oprești cu \`kill -9\`. Cum scapi de el?
~~~bash
bash -c 'sleep 1 & exec sleep 60' &
~~~
Rezolvare:
~~~terminal
$ ps -o pid,ppid,stat,cmd --ppid $!
  PID  PPID STAT CMD
 3605  3604 Z    [sleep] <defunct>
$ kill -9 3605
$ ps -o pid,ppid,stat,cmd --ppid $!
  PID  PPID STAT CMD
 3605  3604 Z    [sleep] <defunct>
$ kill $!
~~~
\`exec\` înlocuiește \`bash\` cu \`sleep 60\`, care nu știe că are un copil și nu îi citește codul de ieșire. Semnalul nu are pe cine opri. După \`kill $!\` dispare părintele, zombie-ul trece la procesul 1 și e curățat.

### Cât valorează zece trepte de nice
Pornește pe același nucleu două procese care consumă tot ce pot, unul cu \`nice\` 0 și unul cu \`nice\` 10. Ce procente arată \`top\`?
Rezolvare:
~~~bash
taskset -c 0 yes > /dev/null &
taskset -c 0 nice -n 10 yes > /dev/null &
top -d 2 -p "$(pgrep -d, -x yes)"
kill %1 %2
~~~
Aproximativ 90% și 10%. \`taskset -c 0\` le ține pe nucleul 0; altfel fiecare ar primi propriul nucleu și ambele ar arăta 100%, oricât ar fi nice. Pornește-le din același terminal, pentru că Ubuntu împarte procesorul întâi între sesiuni și abia apoi după nice.

### Oprire politicoasă
Scrie un script care, la SIGTERM, afișează „salvez” și se termină cu codul 0. Compară \`kill\` cu \`kill -9\`.
Rezolvare:
~~~bash
#!/bin/bash
trap 'echo salvez; exit 0' TERM
echo "PID: $$"
while true; do sleep 1; done
~~~
La \`kill PID\` apare „salvez”, în cel mult o secundă: Bash rulează codul din \`trap\` după ce se termină \`sleep\`-ul curent. La \`kill -9 PID\` nu apare nimic, pentru că SIGKILL nu poate fi prins.

### Cine ține fișierul deschis?
Deschide un fișier cu \`less\`, iar din alt terminal află ce proces îl folosește.
Rezolvare:
~~~terminal
$ lsof ~/note.txt
COMMAND  PID    USER   FD   TYPE DEVICE SIZE/OFF    NODE NAME
less    3770 student    4r   REG    8,1     9340 1310772 /home/student/note.txt
~~~
Coloana \`FD\` arată descriptorul 4, deschis pentru citire (\`r\`). Cu un editor s-ar putea să nu apară nimic: multe citesc fișierul în memorie și îl închid.

## Întrebări

? Ce fac, pe rând, \`fork()\` și \`exec()\`?
= \`fork()\` creează un proces copil, copie a părintelui, cu alt PID. \`exec()\` înlocuiește programul din procesul copil cu altul, păstrând PID-ul.
? De ce un script care conține \`cd /tmp\` nu schimbă directorul din terminalul tău?
= Scriptul rulează într-un proces copil, cu propria copie a directorului curent. Modificarea dispare când se termină copilul.
? Ce este un proces zombie și cum scapi de el?
= Un proces terminat al cărui cod de ieșire nu a fost citit de părinte. Nu poate fi oprit cu \`kill\`; dispare când părintele apelează \`wait()\` sau când părintele se termină.
? Care e diferența dintre SIGTERM și SIGKILL?
= SIGTERM (15) e o cerere pe care programul o poate trata ca să se închidă curat. SIGKILL (9) e executat de kernel, nu poate fi prins sau ignorat și nu lasă timp pentru salvare.
? Ce coloană din \`ps aux\` arată memoria RAM folosită efectiv?
= \`RSS\`, în KiB. \`VSZ\` e memoria virtuală rezervată, mult mai mare.
? Load average e 4.0. E mult?
= Depinde de numărul de nuclee. Pe 8 nuclee, sistemul e pe jumătate liber; pe unul singur, trei procese așteaptă mereu.
? Un program s-a terminat cu codul 137. Ce s-a întâmplat?
= A fost oprit de semnalul 9 (128 + 9). Fie i l-a trimis cineva, fie kernelul l-a oprit din lipsă de memorie.
? Ce face Ctrl+Z și cum continui programul în fundal?
= Îl suspendă cu SIGTSTP (starea T). \`bg\` îl continuă în background, \`fg\` îl aduce înapoi în prim-plan.
? Un utilizator obișnuit dă \`renice -n -5\`. Ce se întâmplă?
= Primește „Permission denied”. Doar root poate micșora valoarea nice, adică mări prioritatea.
? De ce se termină comanda \`yes | head -2\`?
= \`head\` iese după două linii, iar la următoarea scriere yes primește SIGPIPE și se oprește.
? Diferența dintre „enabled” și „active” la un serviciu?
= \`enabled\` înseamnă că pornește la boot, \`active\` că rulează acum. Una nu o implică pe cealaltă.
`;export{e as default};
