const e=`---
titlu: Utilizatori
rezumat: Gestiunea utilizatorilor și grupurilor, autentificare, sistemul de permisiuni rwx, chmod/chown și biți speciali.
termeni: utilizator | grup | root | UID | GID | sudo | su | chmod | chown | chgrp | permisiuni | rwx | SUID | SGID | sticky bit | umask | /etc/passwd | /etc/shadow | /etc/group | ACL
---

## 1. Utilizatori de sistem

Un sistem de operare modern este multi-utilizator: permite existența mai multor conturi pe același sistem și rularea simultană a proceselor aparținând diferiților utilizatori.

Tipuri de utilizatori:
• Utilizator obișnuit — cont cu drepturi limitate (poate crea fișiere doar în /home/username)
• root — superutilizatorul, UID=0, are drepturi complete asupra sistemului
• Utilizatori de sistem — conturi pentru servicii/daemoni (www-data pentru Apache, nobody etc.)

Fișierele de bază:
• /etc/passwd — lista utilizatorilor: username:x:UID:GID:comentariu:home:shell
  Exemplu: student:x:1000:1000:Student USO:/home/student:/bin/bash
• /etc/shadow — parolele criptate (accesibil doar root)
• /etc/group — lista grupurilor: groupname:x:GID:membri

Gestiunea utilizatorilor:
  useradd -m -s /bin/bash username   → creare utilizator cu home și shell
  userdel -r username                 → ștergere utilizator + directorul home
  usermod -aG sudo username           → adaugă utilizatorul la grupul sudo
  passwd username                     → schimbă parola unui utilizator
  id username                         → afișează UID, GID și grupurile

### Cine ești, pentru sistem

Kernelul nu lucrează cu nume, ci cu numere. Numele există doar în \`/etc/passwd\`, ca să fie ușor de citit.
~~~terminal
$ id
uid=1000(student) gid=1000(student) groups=1000(student),4(adm),27(sudo),46(plugdev)
~~~

\`gid\` e grupul primar, cel pe care îl primesc fișierele create de tine. \`groups\` le conține și pe cele suplimentare, care îți dau drepturi în plus: \`sudo\` (administrare), \`adm\` (citirea log-urilor), \`plugdev\` (stick-uri). Dacă ștergi un cont, fișierele lui rămân cu numărul vechi, iar ls afișează direct numărul: \`-rw-r--r-- 1 1003 1003\`.

Pe Debian și Ubuntu, UID-urile de la 1 la 999 sunt pentru conturile de sistem, iar oamenii primesc numere de la 1000 în sus.

### Cele două fișiere, câmp cu câmp

\`/etc/passwd\` e citibil de toți, pentru că orice program trebuie să poată afla ce nume are un UID. \`x\` din câmpul al doilea spune că parola e în \`/etc/shadow\`:
~~~terminal
$ sudo grep student /etc/shadow
student:$6$Zk1vQ0pT$8sXr...:20161:0:99999:7:::
~~~

În ordine: numele, hash-ul parolei, ziua ultimei schimbări (numărată de la 1 ianuarie 1970), numărul minim și maxim de zile între schimbări, cu câte zile înainte apare avertismentul. \`$6$\` arată algoritmul (SHA-512; versiunile noi folosesc yescrypt, \`$y$\`), urmează un text aleator numit salt și apoi hash-ul. Un \`!\` sau \`*\` în locul hash-ului înseamnă că nu se poate intra cu parolă. De ce se păstrează un hash și nu parola: [12.3].

Conturile de sistem au ca shell \`/usr/sbin/nologin\`, deci nu se poate deschide o sesiune cu ele, chiar dacă cineva le-ar afla parola.

### useradd sau adduser

useradd există pe toate distribuțiile și face doar ce îi ceri: fără \`-m\` nu creează directorul home pe Debian și Ubuntu, fără \`-s\` pune shell-ul implicit din \`/etc/default/useradd\` (pe Ubuntu, \`/bin/sh\`), iar contul rămâne fără parolă utilizabilă până la passwd. adduser, pe Debian și Ubuntu, e un script care întreabă ce lipsește și face totul într-un pas. Pentru lucru interactiv e mai comod adduser, pentru scripturi useradd.

  sudo adduser ana                → cont nou, cu întrebări (Debian/Ubuntu)
  sudo adduser ana proiect        → adaugă un cont existent într-un grup (Debian/Ubuntu)
  sudo groupadd proiect           → grup nou
  sudo gpasswd -d ana proiect     → scoate utilizatorul din grup
  sudo passwd -l ana              → blochează parola; cheile SSH merg în continuare
  sudo usermod --expiredate 1 ana → face contul expirat, deci blochează orice autentificare
  sudo chage -l ana               → când expiră parola și contul
  getent passwd ana               → caută contul oriunde e definit, inclusiv într-un director de rețea
  who                             → cine e conectat acum
  last                            → ultimele conectări

### Capcana lui usermod -G

> Atenție: \`usermod -G docker ana\`, fără \`-a\`, înlocuiește toate grupurile suplimentare. Dacă ana era în grupul sudo, tocmai a pierdut dreptul de administrare. Scrie mereu \`-aG\`.

Grupurile se citesc la autentificare. După \`usermod -aG\`, comanda \`id ana\` arată deja grupul nou, dar \`id\` fără argument, în sesiunea deschisă, nu. Ieși și intră din nou în cont sau folosește \`newgrp proiect\` pentru un shell cu grupul nou.

## 2. sudo și su

su (switch user) — schimbă utilizatorul curent:
  su utilizator     → schimbă în utilizatorul specificat (necesită parola lui)
  su -              → schimbă în root cu mediu complet (necesită parola root)
  su - utilizator   → cu mediu complet al utilizatorului

sudo (superuser do) — execută o comandă cu privilegii root:
  sudo comandă      → execută cu privilegii root (necesită parola utilizatorului curent)
  sudo -i           → sesiune root interactivă
  sudo -l           → afișează comenzile permise utilizatorului
  sudo -u user cmd  → execută comanda ca alt utilizator

/etc/sudoers — configurează accesul sudo (editare cu visudo):
  student ALL=(ALL:ALL) ALL    → student poate folosi orice comandă ca root
  %sudo ALL=(ALL:ALL) ALL     → toți membrii grupului sudo pot folosi sudo

Diferența cheie: su necesită parola utilizatorului țintă; sudo necesită parola utilizatorului curent și este auditat în log-uri (/var/log/auth.log).

### De ce sudo e preferat lui \`su\`

Pe Ubuntu root nu are parolă, deci \`su -\` nu merge cu setările implicite; pentru o sesiune de root se folosește \`sudo -i\`. Avantajele lui sudo țin de administrarea în echipă: nimeni nu trebuie să știe parola lui root, dreptul se poate retrage unei singure persoane, se poate limita la anumite comenzi, iar jurnalul spune cine ce a rulat:
~~~terminal
$ sudo grep sudo /var/log/auth.log | tail -1
Mar 14 11:02:09 uso sudo:  student : TTY=pts/0 ; PWD=/home/student ; USER=root ; COMMAND=/usr/bin/apt update
~~~

După o parolă corectă, sudo nu mai întreabă o vreme în același terminal (15 minute pe Debian și Ubuntu). \`sudo -k\` uită imediat autentificarea.

### sudo și redirectarea

~~~terminal
$ sudo echo 'nameserver 1.1.1.1' > /etc/test.conf
bash: /etc/test.conf: Permission denied
$ echo 'nameserver 1.1.1.1' | sudo tee /etc/test.conf
nameserver 1.1.1.1
~~~

Prima comandă eșuează pentru că \`>\` e treaba shell-ului tău, care deschide fișierul înainte să pornească sudo. În a doua, cel care scrie în fișier e \`tee\`, pornit cu drepturi de root. \`tee -a\` adaugă la sfârșit în loc să suprascrie, iar \`> /dev/null\` după \`tee\` ascunde repetarea pe ecran.

La fel se explică de ce \`sudo cd /root\` nu ajută: cd e comandă internă a shell-ului. Folosește \`sudo ls /root\` sau \`sudo -i\`.

### Editarea lui sudoers

> Atenție: nu deschide \`/etc/sudoers\` cu un editor obișnuit. O greșeală de sintaxă te poate lăsa fără sudo. \`sudo visudo\` verifică fișierul înainte să-l salveze.

Regulile proprii se pun mai bine într-un fișier separat, care nu se atinge la actualizări: \`sudo visudo -f /etc/sudoers.d/web\`.
~~~
#cine  de unde = (ca cine) ce
ana    ALL = (root) /usr/bin/systemctl restart nginx
~~~

ana poate reporni nginx și nimic altceva. Calea trebuie să fie completă și cea reală (\`type -a systemctl\`). Nu da astfel drepturi pentru editoare, \`less\`, \`find\` sau interpretoare: din ele se poate porni un shell, care va fi shell de root.

Mesajul \`student is not in the sudoers file. This incident will be reported.\` înseamnă că nu ești în grupul sudo (pe Fedora, \`wheel\`) sau că ai fost adăugat, dar nu te-ai autentificat din nou.

## 3. Permisiuni rwx

Fiecare fișier sau director are trei seturi de permisiuni:
• u (user/owner) — proprietarul fișierului
• g (group) — grupul asociat fișierului
• o (others) — toți ceilalți utilizatori

Permisiunile sunt: r (read=4), w (write=2), x (execute=1)

Afișare cu ls -l:
~~~
-rwxr-xr-x 1 student student 4096 ian 1 script.sh
drwxr-x--- 2 student student 4096 ian 1 director/
~~~

Interpretare: primul caracter = tipul (- fișier, d director, l symlink)
Următoarele 9 = permisiunile (3 pentru user, 3 pentru group, 3 pentru others)

Reprezentare numerică (octală):
  rwx = 7 (4+2+1)
  rw- = 6 (4+2+0)
  r-x = 5 (4+0+1)
  r-- = 4 (4+0+0)
  --- = 0

Exemple frecvente:
  755 = rwxr-xr-x (executabil/director standard)
  644 = rw-r--r-- (fișier normal)
  600 = rw------- (privat, numai proprietarul citește/scrie)
  700 = rwx------ (director privat)

### Pe directoare, literele înseamnă altceva

| | Fișier | Director |
|---|---|---|
| r | citești conținutul | vezi lista de nume |
| w | modifici conținutul | adaugi, ștergi și redenumești intrări (împreună cu \`x\`) |
| x | îl rulezi | treci prin el și ajungi la ce conține |

De aici două consecințe care par greșite la început:
• Poți șterge un fișier în care nu ai voie să scrii, dacă ai \`w\` și \`x\` pe directorul lui. Ștergerea modifică directorul, nu fișierul.
• Un director cu \`x\`, dar fără \`r\`, se poate traversa dacă știi numele: \`cat dir/note.txt\` merge, \`ls dir\` nu.

### Cum decide kernelul

Se verifică o singură categorie, prima care se potrivește:
1. Ești proprietarul? Contează doar primele trei litere.
2. Nu, dar ești în grupul fișierului? Contează doar următoarele trei.
3. Altfel, ultimele trei.

Categoriile nu se adună. Pentru \`----r--r-- student student\`, proprietarul nu poate citi fișierul, deși toți ceilalți pot. (Își poate da însă singur dreptul, cu chmod.) root trece peste verificarea pentru \`r\` și \`w\`; pentru execuție are nevoie de cel puțin un \`x\`.

### Un exemplu citit până la capăt

~~~terminal
$ ls -ld /srv/proiect
drwxr-x--- 3 ana proiect 4096 mar 14 09:30 /srv/proiect
$ ls -l /srv/proiect/plan.txt
-rw-rw-r-- 1 ana proiect 812 mar 14 09:31 /srv/proiect/plan.txt
~~~

• ana citește și modifică fișierul.
• Un membru al grupului \`proiect\` trece prin director (\`r-x\`), apoi poate citi și scrie în fișier (\`rw-\`). Nu poate crea fișiere noi în director, pentru că îi lipsește \`w\` acolo.
• Oricine altcineva e oprit la director (\`---\`). Faptul că fișierul are \`r\` pentru ceilalți nu ajută la nimic.

  stat -c '%A %a %U:%G %n' fișier  → permisiunile în ambele notații, proprietarul și grupul
  namei -l /srv/proiect/plan.txt   → permisiunile fiecărui director din cale

## 4. chmod, chown, chgrp și umask

chmod — modifică permisiunile:
  chmod 755 fișier             → notație numerică
  chmod u+x fișier             → adaugă execuție pentru proprietar
  chmod go-w fișier            → elimină scriere pentru grup și alții
  chmod a+r fișier             → adaugă citire pentru toți (a=all)
  chmod -R 755 director/       → recursiv pentru tot directorul

chown — schimbă proprietarul:
  chown user fișier            → schimbă proprietarul
  chown user:group fișier      → schimbă proprietarul și grupul
  chown -R user:group dir/     → recursiv

chgrp — schimbă grupul:
  chgrp group fișier

umask — definește permisiunile implicite la crearea fișierelor:
• Fișiere noi: 666 - umask
• Directoare noi: 777 - umask

  umask 022 → fișiere = 644 (666-022), directoare = 755 (777-022) [standard]
  umask 027 → fișiere = 640, directoare = 750 [mai restrictiv]

umask se setează în ~/.bashrc sau /etc/profile.

### Notația simbolică sau cea numerică

Cifrele înlocuiesc toate permisiunile, literele modifică doar ce spui. \`chmod 755\` e bun când știi exact cum trebuie să arate fișierul; \`chmod u+x\` când vrei doar să adaugi un drept.
  chmod u=rw,g=r,o= fișier    → stabilește exact fiecare categorie (aici, 640)
  chmod u+rwX,go+rX -R dir/   → \`X\` adaugă execuție doar directoarelor și fișierelor care o aveau deja
  chmod --reference=a.txt b.txt  → copiază permisiunile lui a.txt

### De ce -R cu o cifră strică lucruri

\`chmod -R 755 proiect/\` face executabile și documentele, iar \`chmod -R 644 proiect/\` scoate \`x\` de pe directoare și nu mai poți intra în ele. Directoarele și fișierele au nevoie de valori diferite:
~~~bash
find proiect -type d -exec chmod 755 {} +
find proiect -type f -exec chmod 644 {} +
~~~

> Atenție: \`chmod -R 777\` și \`chown -R\` date asupra lui \`/\`, \`/etc\` sau \`/usr\` strică sistemul: sudo refuză să mai pornească, SSH ignoră cheile, iar reparația înseamnă de obicei reinstalare. Verifică de două ori calea.

777 nu e o rezolvare nici pentru fișierele tale: oricine, inclusiv un serviciu compromis, le poate modifica. Dacă un server web nu poate citi un fișier, problema e de obicei proprietarul, grupul sau un director fără \`x\` pe drum.

Doar root poate schimba proprietarul unui fișier. Grupul îl poate schimba și proprietarul, dar numai cu unul din grupurile lui.

### umask e o mască, nu o scădere

Regula „666 minus umask” dă rezultatul corect pentru 022 și 027, dar operația adevărată e ștergerea biților din mască. Se vede la \`umask 033\`: scăderea ar da 633, adică \`rw--wx-wx\`, dar un fișier nou nu primește niciodată execuție prin umask. Rezultatul corect e 644.
~~~terminal
$ umask 027
$ touch raport; mkdir date
$ ls -ld raport date
drwxr-x--- 2 student student 4096 mar 14 12:01 date
-rw-r----- 1 student student    0 mar 14 12:01 raport
~~~

Programele creează fișierele fără execuție, cerând 666. De aceea un script nou nu pornește fără \`chmod +x\`, oricare ar fi umask-ul. Un umask dat în terminal ține până la închiderea lui.

## 5. Biți speciali: SUID, SGID și Sticky Bit

Biți speciali adaugă comportament suplimentar față de permisiunile standard:

SUID (Set User ID) — 4xxx:
• Pe fișiere executabile: procesul rulează cu privilegiile proprietarului, nu ale utilizatorului care îl lansează
• Exemplu: /usr/bin/passwd are SUID root → utilizatorul obișnuit poate schimba parola, deși passwd modifică /etc/shadow (accesibil doar root)
• ls -l afișează: -rwsr-xr-x (s în loc de x pentru user)

  chmod 4755 fișier sau chmod u+s fișier

SGID (Set Group ID) — 2xxx:
• Pe fișiere executabile: procesul rulează cu grupul proprietarului
• Pe directoare: fișierele noi create în director moștenesc grupul directorului (nu grupul primar al utilizatorului)

  chmod 2775 director sau chmod g+s director

Sticky Bit — 1xxx:
• Pe directoare: utilizatorii pot șterge/redenumi DOAR propriile fișiere, chiar dacă au permisiune w pe director
• Exemplu clasic: /tmp are sticky bit setat (rwxrwxrwt)
• ls -l afișează: drwxrwxrwt (t în loc de x pentru others)

  chmod 1777 /tmp sau chmod o+t director

### Cum arată în practică

~~~terminal
$ ls -l /usr/bin/passwd
-rwsr-xr-x 1 root root 59640 mar 22  2019 /usr/bin/passwd
$ ls -ld /tmp /var/mail
drwxrwxrwt 15 root root 4096 mar 14 12:05 /tmp
drwxrwsr-x  2 root mail 4096 apr 26  2018 /var/mail
~~~

\`s\` și \`t\` ocupă locul lui \`x\`. Dacă literele sunt mari (\`S\`, \`T\`), bitul special e pus, dar execuția lipsește, ceea ce e de obicei o greșeală: \`chmod 4644\` dă \`-rwSr--r--\`.

### Un director comun pentru o echipă

SGID pe director rezolvă o problemă concretă: fișierele create de colegi au grupul primar al fiecăruia și ceilalți nu le pot modifica.
~~~bash
sudo groupadd proiect
sudo usermod -aG proiect ana
sudo usermod -aG proiect ion
sudo mkdir /srv/proiect
sudo chown root:proiect /srv/proiect
sudo chmod 2770 /srv/proiect
~~~

Ce creează ana în \`/srv/proiect\` are acum grupul \`proiect\`. Mai rămâne umask-ul: cu 022, fișierul iese \`rw-r--r--\`, deci ion îl poate citi, dar nu modifica. Fie membrii folosesc \`umask 002\`, fie se pune o listă de acces implicită ([5.6]). Subdirectoarele noi moștenesc și ele SGID.

### De ce e SUID un risc

Un program SUID al lui root rulează ca root, oricine l-ar porni. O greșeală în el dă drepturi de root oricui. Kernelul Linux ignoră SUID la scripturi, tocmai pentru că sunt ușor de păcălit. Lista programelor de acest fel e scurtă și merită cunoscută:
~~~bash
find / -xdev -type f -perm -4000 2>/dev/null
~~~

Un fișier SUID apărut în \`/tmp\` sau în \`/home\` e un semnal de alarmă. Partițiile montate cu opțiunea \`nosuid\` ([10.4]) ignoră bitul.

## 6. „Permission denied” și listele de acces

### Pașii de verificare

1. Cine sunt? \`id\`. Dacă ai fost adăugat de curând într-un grup, sesiunea veche nu știe.
2. Unde se oprește? \`namei -l /cale/completă\` arată permisiunile fiecărui director. Caută primul fără \`x\` pentru categoria ta.
3. Ce e la capăt? \`ls -l\` pentru fișier, \`ls -ld\` pentru director.
4. E un script? Îi trebuie \`x\`, iar interpretorul din prima linie trebuie să existe. Fără \`x\` îl poți porni cu \`bash script.sh\`.
5. Are \`+\` la sfârșitul permisiunilor? Există o listă de acces: \`getfacl fișier\`.
6. Totul pare corect? Uită-te la opțiunile de montare: \`findmnt -T /cale\`. Cu \`noexec\` nu se pot rula programe de pe partiția aceea, cu \`ro\` nu se poate scrie („Read-only file system”).

Exemplu:
~~~terminal
$ cat /srv/proiect/doc/plan.txt
cat: /srv/proiect/doc/plan.txt: Permission denied
$ namei -l /srv/proiect/doc/plan.txt
f: /srv/proiect/doc/plan.txt
drwxr-xr-x root root    /
drwxr-xr-x root root    srv
drwxr-x--- root proiect proiect
drwxr-xr-x ana  proiect doc
-rw-r--r-- ana  proiect plan.txt
~~~

Fișierul e citibil de oricine, dar \`proiect\` îi lasă să treacă doar pe root și pe membrii grupului. Soluția e adăugarea în grup, nu \`chmod 777\`.

### Liste de acces (ACL)

Cele trei categorii nu ajung dacă vrei să dai acces unei singure persoane, fără să creezi un grup. O listă de acces adaugă reguli pentru utilizatori și grupuri anume:
  setfacl -m u:ion:r plan.txt         → ion poate citi
  setfacl -m g:audit:rx dir/          → grupul audit poate intra și lista
  setfacl -d -m g:proiect:rwX dir/    → regulă implicită pentru ce se creează de acum în director
  setfacl -x u:ion plan.txt           → scoate regula
  setfacl -b plan.txt                 → scoate toate regulile
  getfacl plan.txt                    → afișează lista

~~~terminal
$ getfacl plan.txt
# file: plan.txt
# owner: ana
# group: proiect
user::rw-
user:ion:r--
group::r--
mask::r--
other::---
~~~

\`mask\` e limita superioară pentru grupuri și pentru regulile suplimentare: cu \`mask::r--\`, o regulă \`rw-\` are efect doar ca \`r--\`. Un chmod asupra grupului schimbă de fapt masca, ceea ce explică de ce o regulă „nu mai merge” după un chmod.

## Exerciții

### Din litere în cifre
Scrie în octal: \`rwxr-x---\`, \`rw-rw-r--\`, \`r-x--x--x\`, \`rwsr-xr-x\`, \`rwxrwxrwt\`. Apoi verifică două dintre ele.
Rezolvare:
750, 664, 511, 4755, 1777. Verificarea se face pe un fișier de probă:
~~~terminal
$ touch proba && chmod 4755 proba && stat -c '%A %a' proba
-rwsr-xr-x 4755
~~~

### Cine poate ce?
~~~
drwxr-x--x 2 ana   cadre  4096 mar 14 09:00 /srv/note
-rw-r----- 1 ana   cadre   311 mar 14 09:01 /srv/note/a.txt
-rw-r--r-- 1 ana   cadre    95 mar 14 09:02 /srv/note/b.txt
~~~
Dan nu e în grupul cadre. Poate lista directorul? Poate citi \`a.txt\`? Dar \`b.txt\`? Mihai e în cadre: poate șterge \`a.txt\`?
Rezolvare:
Dan intră la „ceilalți”: pe director are doar \`x\`. Nu poate lista (lipsește \`r\`), nu poate citi \`a.txt\` (\`---\`), dar poate citi \`b.txt\` dacă îi știe numele: \`cat /srv/note/b.txt\` merge.
Mihai nu poate șterge: pentru ștergere i-ar trebui \`w\` pe director, iar grupul are \`r-x\`.

### Director comun
Creează \`/srv/lab\`, în care membrii grupului \`lab\` pot crea și citi fișiere, fișierele noi primesc grupul \`lab\`, nimeni nu poate șterge fișierele altuia, iar restul nu au acces.
Rezolvare:
~~~terminal
$ sudo groupadd lab
$ sudo mkdir /srv/lab
$ sudo chgrp lab /srv/lab
$ sudo chmod 3770 /srv/lab
$ ls -ld /srv/lab
drwxrws--T 2 root lab 4096 mar 14 12:30 /srv/lab
~~~
3 = 2 (SGID, pentru grup) + 1 (sticky, pentru ștergere). \`T\` e mare fiindcă ceilalți nu au \`x\`, ceea ce e intenționat aici.

### Repară permisiunile
Cineva a dat \`chmod -R 777 site/\`. Adu directoarele la 755, fișierele la 644, iar scripturile \`.sh\` la 755.
Rezolvare:
~~~bash
find site -type d -exec chmod 755 {} +
find site -type f -exec chmod 644 {} +
find site -type f -name '*.sh' -exec chmod 755 {} +
~~~
Ordinea ultimelor două contează. Varianta scurtă, \`chmod -R u=rwX,go=rX site/\`, nu ajută aici: după 777 toate fișierele au \`x\`, deci \`X\` l-ar păstra peste tot.

### sudo doar cât trebuie
Scrie regula sudoers prin care ion poate reporni serviciul \`ssh\` și îi poate vedea starea, fără să i se ceară parola, dar nimic altceva.
Rezolvare:
~~~
ion ALL = (root) NOPASSWD: /usr/bin/systemctl restart ssh, /usr/bin/systemctl status ssh --no-pager
~~~
Se scrie cu \`sudo visudo -f /etc/sudoers.d/ion\`. Verificarea: \`sudo -l -U ion\`. Pe Ubuntu 18.04 calea e \`/bin/systemctl\`. \`--no-pager\` nu e un moft: fără el, \`status\` își afișează ieșirea în \`less\`, din care se poate porni un shell de root.

## Întrebări

? Ce UID are root și ce îl face special?
= UID 0. Kernelul nu verifică numele, ci numărul: orice cont cu UID 0 are drepturi depline.
? De ce e \`/etc/passwd\` citibil de toți, iar \`/etc/shadow\` nu?
= Programele au nevoie de \`/etc/passwd\` ca să lege UID-uri de nume. Hash-urile parolelor stau în \`/etc/shadow\`, citibil doar de root, ca să nu poată fi încercate parole pe ele.
? Ce se întâmplă dacă uiți \`-a\` la \`usermod -aG\`?
= Utilizatorul e scos din toate grupurile suplimentare care nu sunt în listă, inclusiv din sudo.
? Ce parolă cere sudo și ce parolă cere \`su\`?
= sudo o cere pe a ta, \`su\` pe a contului în care vrei să intri.
? De ce dă eroare \`sudo echo text > /etc/fisier\`?
= Redirectarea o face shell-ul tău, fără drepturi de root, înainte să pornească sudo. Se folosește \`echo text | sudo tee /etc/fisier\`.
? Ce înseamnă \`x\` pe un director?
= Dreptul de a trece prin el și de a ajunge la fișierele din interior. Fără \`x\`, nici un fișier cu permisiuni 777 nu e accesibil.
? Poți șterge un fișier pe care nu ai drept de scriere?
= Da, dacă ai \`w\` și \`x\` pe directorul care îl conține și directorul nu are sticky bit (sau fișierul ori directorul e al tău).
? Ce permisiuni are un fișier nou cu \`umask 027\`? Dar un director?
= 640 fișierul, 750 directorul.
? Ce face SUID și de ce are nevoie \`passwd\` de el?
= Programul rulează cu drepturile proprietarului fișierului. passwd trebuie să scrie în \`/etc/shadow\`, unde doar root are voie.
? Ce rol are sticky bit pe \`/tmp\`?
= Toți pot crea fișiere, dar fiecare le poate șterge sau redenumi doar pe ale lui.
? Ce diferență e între \`s\` și \`S\` în \`ls -l\`?
= \`s\`: bitul special și execuția sunt puse amândouă. \`S\`: bitul special e pus, dar lipsește dreptul de execuție.
`;export{e as default};
