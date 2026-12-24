const e=`---
titlu: Utilizarea sistemului de fișiere
rezumat: Organizarea ierarhică a fișierelor, căi absolute/relative, comenzi esențiale, căutare, arhivare și tipuri de sisteme de fișiere.
termeni: sistem de fișiere | director | fișier | cale absolută | cale relativă | ls | cd | pwd | cp | mv | rm | find | grep | tar | ext4 | symlink | permisiuni
---

## 1. Noțiuni de bază

Sistemul de fișiere organizează cantități mari de informații într-o structură ierarhică, permițând găsirea unui fișier printre milioane sau miliarde de altele.

Definiții:
• Fișier (file) — formă de organizare digitală a informațiilor, sub forma unei înșiruiri de octeți. Există fișiere de utilizator (poze, documente) și fișiere de sistem (configurații, log-uri).
• Director (folder/directory) — colecție de fișiere și subdirectoare, identificată printr-un nume. Tehnic, directoarele sunt tot fișiere speciale care conțin o listă de nume de fișiere.

Criterii pentru alegerea unui sistem de fișiere:
• Asigurarea integrității datelor (journaling)
• Separarea resurselor între utilizatori
• Securizarea datelor prin permisiuni
• Volumul gestionat (fișiere mari / număr mare de fișiere)
• Comprimarea fișierelor
• Gestiunea erorilor prin reversibilitate

### Numele nu spune ce e în fișier

În Linux extensia e doar o convenție. Un fișier \`poza.jpg\` poate conține text, iar un executabil nu are de obicei nicio extensie. Tipul adevărat se află din primii octeți, cu \`file\`:
~~~terminal
$ file raport.pdf poza.jpg /bin/ls
raport.pdf: PDF document, version 1.5
poza.jpg:   ASCII text
/bin/ls:    ELF 64-bit LSB shared object, x86-64, dynamically linked
~~~

Aici \`poza.jpg\` e de fapt text: probabil o pagină de eroare salvată de browser în locul imaginii.

Alte trei reguli care îi surprind pe cei veniți din Windows:
• Literele mari contează: \`Raport.txt\` și \`raport.txt\` sunt fișiere diferite și pot sta în același director.
• Un nume care începe cu punct e ascuns. Nu e o permisiune, ci o convenție: ls nu-l afișează fără \`-a\`. Așa stau configurările personale, de exemplu \`~/.bashrc\`.
• Într-un nume e permis orice caracter în afară de \`/\`. Spațiile sunt permise, dar complică lucrul în shell (vezi [2.4]).

### Ce face jurnalul

Dacă se oprește curentul în mijlocul unei scrieri, structura de pe disc poate rămâne pe jumătate modificată. Un sistem de fișiere cu jurnal (ext4, XFS, NTFS) notează întâi ce urmează să schimbe, apoi face schimbarea. La pornire recitește jurnalul și termină sau anulează operația. Jurnalul protejează structura sistemului de fișiere. Nu recuperează un document nesalvat și nu înlocuiește o copie de rezervă.

## 2. Structura ierarhică și directoare importante

Fișierele sunt organizate într-un arbore ierarhic cu rădăcina / (root).

Directoare importante în Linux:

| Director | Conținut |
|---|---|
| / | Rădăcina ierarhiei |
| /home | Directoarele home ale utilizatorilor (/home/student) |
| /etc | Fișiere de configurare sistem |
| /var | Date variabile (log-uri, baze de date, mail) |
| /tmp | Fișiere temporare (șterse la restart) |
| /bin, /usr/bin | Executabile de bază ale sistemului |
| /sbin, /usr/sbin | Executabile de administrare |
| /dev | Fișiere de dispozitive (discuri, tastatură etc.) |
| /proc | Pseudo-sistem de fișiere cu info despre procese și kernel |
| /boot | Kernel-ul și fișierele de boot |
| /lib, /usr/lib | Biblioteci partajate |
| /mnt, /media | Puncte de montare pentru dispozitive externe |

### Unde caut?

| Am nevoie de | Mă uit în |
|---|---|
| setările unui serviciu, pentru tot sistemul | \`/etc/nume-serviciu/\` |
| setările mele pentru o aplicație | \`~/.config/nume/\` sau \`~/.nume\` |
| mesajele unui serviciu | \`/var/log/\` și journalctl |
| documentația unui pachet | \`/usr/share/doc/nume/\` |
| programe instalate de mână, nu prin pachete | \`/usr/local/bin\`, \`/opt\` |
| ce știe kernelul acum | \`/proc\`, \`/sys\` |
| fișiere de rulare ale serviciilor (PID, socket) | \`/run\` |

Regula din spate: \`/usr\` e al distribuției și se rescrie la actualizări, \`/etc\` e al administratorului și e păstrat, \`/var\` crește în timpul funcționării, \`/home\` e al utilizatorilor. O modificare făcută de mână în \`/usr/bin\` sau \`/usr/lib\` se pierde la următoarea actualizare a pachetului.

Directorul home al lui root nu e în \`/home\`, ci e \`/root\`. Nu-l confunda cu \`/\`, rădăcina.

Pe distribuțiile noi, \`/bin\`, \`/sbin\` și \`/lib\` sunt legături simbolice către directoarele cu același nume din \`/usr\`:
~~~terminal
$ ls -ld /bin
lrwxrwxrwx 1 root root 7 apr 22  2024 /bin -> usr/bin
~~~

### Fișiere care nu sunt pe disc

În \`/dev\` și \`/proc\`, „fișierul” e o ușă către kernel:
  cat /proc/meminfo            → starea memoriei, calculată în momentul citirii
  cat /proc/loadavg            → încărcarea sistemului în ultimele 1, 5 și 15 minute
  comandă > /dev/null          → aruncă ieșirea comenzii
  head -c 16 /dev/urandom      → 16 octeți aleatori

Dimensiunea lor apare 0 la \`ls -l\`, deși cat afișează conținut, pentru că textul e produs la cerere.

### /tmp și /var/tmp

Pe Ubuntu \`/tmp\` se golește la pornire. Pe alte sisteme poate fi un tmpfs, adică ținut în RAM, sau curățat periodic. Ce trebuie să supraviețuiască unei reporniri se pune în \`/var/tmp\` sau, mai bine, în directorul tău.

## 3. Căi absolute și relative

Orice fișier sau director este identificat printr-o cale (path).

Calea absolută pornește întotdeauna din rădăcina /:
  /home/student/documente/raport.txt

Calea relativă pornește din directorul curent:
  documente/raport.txt  (dacă suntem în /home/student)
  ./documente/raport.txt  (. = directorul curent)
  ../alt_user/fisier.txt  (.. = directorul părinte)

Comanda pwd (print working directory) afișează calea absolută a directorului curent.

Legături simbolice (symlinks): fișiere care fac referire la alt fișier/director, create cu ln -s target link_name. Sunt echivalentul scurtăturilor din Windows.

### Cum ajunge kernelul la fișier

O cale se parcurge de la stânga la dreapta, director cu director. Pentru \`../ion/note.txt\`, din \`/home/ana\`:
1. \`..\` înseamnă directorul părinte: \`/home\`
2. \`ion\` se caută în lista din \`/home\`: \`/home/ion\`
3. \`note.txt\` se caută în lista din \`/home/ion\`

La fiecare pas îți trebuie drept de trecere prin director (bitul \`x\`, vezi [5.3]). De aceea poți primi „Permission denied” deși fișierul de la capăt e citibil.

Mesajele de eroare spun la ce pas s-a oprit căutarea:

| Mesaj | Înseamnă |
|---|---|
| \`No such file or directory\` | un nume din cale nu există; verifică literele mari și directorul curent |
| \`Not a directory\` | ai pus \`/\` după numele unui fișier obișnuit |
| \`Is a directory\` | comanda voia un fișier (de exemplu cat pe un director) |
| \`Permission denied\` | există, dar nu ai drepturi asupra lui sau asupra unui director din cale |

### Absolută sau relativă?

Folosește căi absolute în scripturi, în cron și în fișiere de configurare, unde nu știi din ce director se pornește. Folosește căi relative în interiorul unui proiect, ca să meargă și după ce îl muți sau îl dai altcuiva.

\`~\` nu face parte din cale. Shell-ul îl înlocuiește cu directorul home înainte să pornească programul, și doar dacă nu e între ghilimele:
~~~terminal
$ ls "~/Documente"
ls: cannot access '~/Documente': No such file or directory
$ ls ~/Documente
note.txt  raport.txt
~~~

În ghilimele se scrie \`"$HOME/Documente"\`.

  realpath fișier   → calea absolută, cu legăturile simbolice urmate până la capăt
  basename cale     → ultima parte: din \`/home/ana/note.txt\`, \`note.txt\`
  dirname cale      → restul: \`/home/ana\`

## 4. Comenzi esențiale

Comenzi de navigare și listare:
• ls — listare conținut director. ls -l (format lung cu permisiuni), ls -a (inclusiv fișiere ascunse), ls -lh (dimensiuni human-readable), ls -R (recursiv)
• cd director — schimbă directorul curent. cd ~ sau cd (merge la home). cd - (merge la directorul anterior)
• pwd — afișează directorul curent

Comenzi de gestionare fișiere și directoare:
• mkdir director — creare director. mkdir -p cale/lungă (creează și părinții lipsă)
• touch fișier — creare fișier gol / actualizare timestamp
• cp sursă destinație — copiere. cp -r (recursiv pentru directoare)
• mv sursă destinație — mutare sau redenumire
• rm fișier — ștergere fișier. rm -r director (recursiv). rm -rf (forțat, fără confirmare — ATENȚIE!)
• cat fișier — afișare conținut. less/more fișier — afișare paginată
• head -n N / tail -n N — primele/ultimele N linii. tail -f — urmărire log în timp real
• wc -l / -w / -c — numărare linii/cuvinte/octeți

### Cum se citește ls -l

~~~terminal
$ ls -l
total 16
drwxr-xr-x 2 student student 4096 mar 10 09:12 poze
-rw-r--r-- 1 student student 9340 mar 12 18:40 raport.txt
lrwxrwxrwx 1 student student   10 mar 12 18:41 ultimul -> raport.txt
~~~

De la stânga la dreapta, pentru \`raport.txt\`:
1. \`-\` e tipul (fișier obișnuit; \`d\` director, \`l\` legătură simbolică), urmat de permisiuni ([5.3]).
2. \`1\` e numărul de legături hard ([2.7]).
3. Proprietarul și grupul.
4. Dimensiunea în octeți. La un director e dimensiunea listei de nume, nu a conținutului; pentru conținut folosește \`du -sh poze\`.
5. Data ultimei modificări. Pentru fișiere mai vechi de șase luni apare anul în locul orei.

Linia \`total 16\` e spațiul ocupat de fișierele din listă, nu numărul lor.

Combinații utile:
  ls -lt | head     → cele mai recent modificate fișiere
  ls -lhS           → după mărime, cele mai mari întâi
  ls -ld director   → directorul însuși, nu conținutul lui
  ls -A             → și fișierele ascunse, fără \`.\` și \`..\`

### Unde greșesc cp și mv

Rezultatul depinde de destinație. Dacă \`backup\` există ca director, \`cp a.txt backup\` pune o copie înăuntru; dacă nu există, creează un fișier numit \`backup\`. Scrie destinația cu \`/\` la sfârșit (\`cp a.txt backup/\`) și vei primi o eroare în loc de o surpriză atunci când directorul lipsește.

cp și mv suprascriu fără să întrebe:
  cp -i sursă dest   → întreabă înainte de suprascriere
  cp -n sursă dest   → nu suprascrie niciodată
  cp -a sursă dest   → recursiv, cu păstrarea datelor, permisiunilor și legăturilor; bun pentru copii de rezervă
  cp -u sursă dest   → copiază doar ce e mai nou decât la destinație

mv în interiorul aceluiași sistem de fișiere e instantaneu, oricât de mare e fișierul, pentru că se schimbă doar numele. Între două discuri copiază tot, apoi șterge originalul.

### rm nu are coș de gunoi

> Atenție: ce ștergi cu rm nu se mai recuperează prin mijloace obișnuite. Înainte de un \`rm\` cu \`*\`, rulează aceeași expresie cu ls și uită-te la listă.

Cel mai periculos e un spațiu în plus. \`rm -rf /tmp/test *\` șterge \`/tmp/test\` și apoi tot din directorul curent. În scripturi, \`rm -rf "$DIR/"*\` cu variabila goală devine \`rm -rf /*\`; se scrie \`"\${DIR:?}/"*\`, care oprește comanda dacă \`DIR\` nu are valoare.

  rm -i *.txt     → întreabă pentru fiecare fișier
  rm -I *.txt     → întreabă o singură dată, dacă sunt mai mult de trei fișiere sau se șterge recursiv
  rmdir director  → șterge doar un director gol, deci nu poate face pagube

### Nume cu spații sau cu liniuță

Shell-ul desparte argumentele la spații:
~~~terminal
$ touch 'cu spatiu.txt'
$ rm cu spatiu.txt
rm: cannot remove 'cu': No such file or directory
rm: cannot remove 'spatiu.txt': No such file or directory
$ rm 'cu spatiu.txt'
~~~

Un nume care începe cu \`-\` e luat drept opțiune. \`--\` spune că opțiunile s-au terminat; la fel de bine merge \`./\` în față:
~~~bash
rm -- -fisier
rm ./-fisier
~~~

## 5. Căutare fișiere

find — caută recursiv în sistemul de fișiere după criterii:
  find /cale -name 'pattern'      → după nume
  find /cale -type f               → doar fișiere
  find /cale -type d               → doar directoare
  find /cale -mtime -7             → modificate în ultimele 7 zile
  find /cale -size +100M           → mai mari de 100MB
  find /cale -name '*.log' -exec rm {} \\;  → execută comandă pe fiecare rezultat

locate 'pattern' — căutare rapidă folosind o bază de date indexată (actualizată periodic de updatedb). Mai rapid dar poate fi depășit.

grep 'text' fișier — caută conținut în fișiere:
  grep -r 'text' director/  → recursiv în director
  grep -i 'text'            → case-insensitive
  grep -n 'text'            → afișează numărul liniei
  grep -l 'text' *.txt      → afișează doar numele fișierelor

### Criterii combinate

Condițiile puse una după alta înseamnă „și”. \`-o\` înseamnă „sau”, iar \`!\` neagă:
  find ~ -type f -name '*.pdf' -size +10M        → PDF-uri de peste 10 MB
  find . -name '*.jpg' -o -name '*.png'          → jpg sau png
  find . -type f ! -name '*.txt'                 → tot ce nu e .txt
  find /var/log -type f -mmin -60                → modificate în ultima oră
  find . -maxdepth 1 -type d                     → doar directoarele de pe primul nivel
  find . -type d -empty                          → directoare goale
  find ~ -user root                              → fișiere rămase ale lui root în directorul tău

La \`-mtime\`, unitatea e de 24 de ore, iar fracția se ignoră: \`-mtime -7\` înseamnă acum mai puțin de 7 zile, \`-mtime +7\` înseamnă acum cel puțin 8 zile, \`-mtime 7\` doar între 7 și 8 zile.

### Ghilimelele din -name nu sunt decorative

Fără ele, shell-ul înlocuiește \`*.txt\` cu fișierele din directorul curent înainte să pornească \`find\`:
~~~terminal
$ find . -name *.txt
find: paths must precede expression: \`b.txt'
find: possible unquoted pattern after predicate \`-name'?
$ find . -name '*.txt'
./a.txt
./b.txt
~~~

Mai rău e cazul în care în directorul curent se află un singur \`.txt\`: comanda merge, dar caută doar numele acela și pare că restul nu există.

### Să faci ceva cu rezultatele

  find . -name '*.log' -exec ls -lh {} \\;   → pornește câte un ls pentru fiecare fișier
  find . -name '*.log' -exec ls -lh {} +    → pune toate numele într-un singur ls, mult mai repede
  find . -name '*.tmp' -delete              → șterge ce a găsit

> Atenție: \`-delete\` se pune ultimul. Scris înaintea lui \`-name\`, șterge tot, pentru că expresia se evaluează de la stânga la dreapta. Rulează întâi comanda fără \`-delete\` și citește lista.

Mesajele \`Permission denied\` de la o căutare din \`/\` se ascund cu \`2>/dev/null\`, de exemplu \`find / -name sshd_config 2>/dev/null\`.

### Ce unealtă folosesc?

| Caut | Folosesc |
|---|---|
| un fișier după nume, dată sau mărime | \`find\` |
| un fișier după nume, repede, pe tot discul | locate |
| un text din interiorul fișierelor | grep |
| unde e programul care rulează când scriu o comandă | \`type -a\` |
| ce pachet a adus un fișier | \`dpkg -S\` ([3.3]) |

Dacă locate nu găsește un fișier abia creat, baza de date e mai veche decât el; \`sudo updatedb\` o reface.

Un exemplu din practică: în ce fișier de configurare e scris portul 8080?
~~~terminal
$ grep -rn '8080' /etc/nginx/
/etc/nginx/sites-available/test:3:    listen 8080;
~~~
Se citește: fișierul, numărul liniei, linia.

## 6. Arhivare, compresie și tipuri de sisteme de fișiere

Arhivare și compresie:
• tar -czf arhiva.tar.gz director/ — creare arhivă comprimată (c=create, z=gzip, f=fișier)
• tar -xzf arhiva.tar.gz            — extragere arhivă
• tar -tzf arhiva.tar.gz            — listare conținut fără extragere
• zip -r arhiva.zip director/       — creare arhivă ZIP
• unzip arhiva.zip                  — extragere ZIP
• gzip fișier / gunzip fișier.gz    — compresie/decompresie individuală

Tipuri de sisteme de fișiere:

| FS | SO | Caracteristici |
|---|---|---|
| ext4 | Linux | Journaling, performanță bună, standard Linux |
| Btrfs | Linux | Snapshot-uri, compresie, modern |
| XFS | Linux | Fișiere mari, performanță I/O |
| NTFS | Windows | Permisiuni, jurnal, compatibil read/write pe Linux |
| FAT32 | Universal | Fără permisiuni, max 4GB/fișier |
| exFAT | Universal | FAT îmbunătățit, fișiere mari |
| tmpfs | Linux | Sistem de fișiere în RAM (volatil) |

### Ce face tar de fapt

tar lipește mai multe fișiere într-unul singur și păstrează numele, datele și permisiunile. Compresia e un pas separat, făcut de gzip, bzip2 sau xz. De aceea există nume cu două extensii: \`.tar.gz\` e o arhivă tar trecută prin gzip.

~~~terminal
$ tar -czf proiect.tar.gz proiect/
$ tar -tzf proiect.tar.gz
proiect/
proiect/doc/
proiect/doc/note.txt
proiect/src/
proiect/src/main.c
$ tar -xzf proiect.tar.gz -C /tmp
~~~

  tar -xf arhiva.tar.xz                      → la extragere tar recunoaște singur compresia
  tar -xzf a.tar.gz -C /tmp                  → extrage în alt director, care trebuie să existe
  tar -xzf a.tar.gz proiect/doc/note.txt     → extrage un singur fișier
  tar -czf a.tar.gz --exclude='*.o' proiect  → sare peste fișierele obiect

### Greșeli obișnuite

• \`f\` trebuie să fie ultima literă din grup, pentru că numele arhivei vine imediat după ea. \`tar -cfz arhiva.tar.gz dir\` creează o arhivă numită \`z\`.
• Arhiva se scrie înaintea surselor. \`tar -czf note.txt arhiva.tar.gz\` ar suprascrie \`note.txt\`.
• Unele arhive nu au un director la rădăcină și împrăștie sute de fișiere unde te afli. Uită-te cu \`-t\` înainte de \`-x\`.
• gzip înlocuiește fișierul: după \`gzip note.txt\` rămâne doar \`note.txt.gz\`. Cu \`gzip -k\` se păstrează și originalul.

### Ce compresie aleg

| Format | Viteză | Mărime | Folosit pentru |
|---|---|---|---|
| gzip (\`-z\`) | mare | medie | schimb de fișiere, log-uri; există peste tot |
| bzip2 (\`-j\`) | mică | mai mică | arhive vechi |
| xz (\`-J\`) | mică la comprimare | cea mai mică | surse și pachete descărcate de mulți |
| zstd (\`--zstd\`) | foarte mare | ca gzip sau mai mică | copii de rezervă mari; cere tar 1.31 sau mai nou |

Fișierele deja comprimate (jpg, mp4, zip) nu se mai micșorează. Pentru cineva cu Windows, zip e alegerea sigură, dar nu păstrează proprietarul fișierelor.

### Pe stick

FAT32 nu păstrează permisiuni, nu știe de legături simbolice și refuză fișiere de 4 GB sau mai mari, cu mesajul „File too large”, chiar dacă stick-ul e gol. Dacă duci un proiect Linux pe un astfel de stick, pune-l întâi într-o arhivă tar. Ce sistem de fișiere are fiecare partiție montată vezi cu \`df -T\`.

## 7. Inode-uri și legături

Un fișier are două părți: conținutul, împreună cu descrierea lui, și numele. Descrierea se numește inode și ține proprietarul, permisiunile, dimensiunea, datele și locul blocurilor de pe disc. Numele stă în director, lângă numărul inode-ului. Prin urmare, același conținut poate avea mai multe nume.

~~~terminal
$ echo salut > original.txt
$ ln original.txt hard.txt
$ ln -s original.txt soft.txt
$ ls -li *.txt
1310772 -rw-r--r-- 2 student student  6 mar 14 10:02 hard.txt
1310772 -rw-r--r-- 2 student student  6 mar 14 10:02 original.txt
1310775 lrwxrwxrwx 1 student student 12 mar 14 10:03 soft.txt -> original.txt
~~~

Prima coloană e numărul inode-ului. \`hard.txt\` și \`original.txt\` au același număr: sunt două nume egale ale aceluiași fișier, iar coloana a treia spune că sunt 2. \`soft.txt\` are inode-ul lui și conține doar textul \`original.txt\`, de 12 caractere, de unde și dimensiunea 12.

După \`rm original.txt\`:
~~~terminal
$ cat hard.txt
salut
$ cat soft.txt
cat: soft.txt: No such file or directory
~~~

rm șterge un nume, nu un conținut. Conținutul dispare când a dispărut ultimul nume și niciun program nu-l mai ține deschis. Legătura simbolică a rămas ruptă, pentru că numele spre care trimite nu mai există.

| | Legătură hard (\`ln\`) | Legătură simbolică (\`ln -s\`) |
|---|---|---|
| Trimite la | inode | o cale, ca text |
| Merge între partiții | nu | da |
| Merge pentru directoare | nu | da |
| Dacă originalul e șters | conținutul rămâne | legătura se rupe |
| Se recunoaște | număr mai mare ca 1 în \`ls -l\` | \`l\` la început și \`->\` |

### Capcana căilor relative

Textul dintr-o legătură simbolică se interpretează pornind din directorul legăturii, nu din directorul în care erai când ai creat-o. \`ln -s note.txt /tmp/n\` creează \`/tmp/n -> note.txt\`, adică o trimitere la \`/tmp/note.txt\`. Folosește o cale absolută sau opțiunea \`-r\`, care calculează calea relativă corectă:
  ln -s "$PWD/note.txt" /tmp/n  → cale absolută
  ln -sr note.txt /tmp/n        → cale relativă calculată corect
  readlink /tmp/n               → arată ce scrie în legătură
  find . -xtype l               → găsește legăturile rupte

La \`ln -s\` ordinea argumentelor e ca la cp: întâi ce există, apoi ce se creează.

### Unde le întâlnești

\`/etc/alternatives\` ține legături care aleg versiunea implicită a unui program, iar \`systemctl enable\` nu face altceva decât să creeze o legătură simbolică ([9.5]). Legăturile hard sunt folosite de programele de copii de rezervă: un fișier nemodificat între două zile ocupă spațiu o singură dată ([13.5]).

O consecință care apare la disc plin: dacă ștergi un log uriaș pe care un serviciu îl ține deschis, spațiul nu se eliberează până la repornirea serviciului. Cum se găsesc astfel de fișiere e arătat în [10.5].

## Exerciții

### Structura unui proiect
Creează cu cât mai puține comenzi structura \`proiect/src\`, \`proiect/doc\`, \`proiect/teste\`, cu fișierele goale \`main.c\` și \`utils.c\` în \`src\`. Afișează rezultatul recursiv.
Rezolvare:
~~~terminal
$ mkdir -p proiect/{src,doc,teste}
$ touch proiect/src/{main,utils}.c
$ ls -R proiect
proiect:
doc
src
teste

proiect/doc:

proiect/src:
main.c
utils.c

proiect/teste:
~~~
\`{src,doc,teste}\` e desfăcut de shell în trei argumente ([7.5]), iar \`-p\` creează și directorul părinte.

### Căi echivalente
Ești în \`/home/ana/facultate/uso\`. Scrie calea relativă până la \`/home/ana/poze/mare.jpg\` și până la \`/etc/hosts\`. Verifică una dintre ele fără să schimbi directorul.
Rezolvare:
\`../../poze/mare.jpg\` și \`../../../../etc/hosts\`. Se numără directoarele urcate: \`uso\`, \`facultate\`, apoi \`ana\` și \`home\` pentru a doua cale. Verificarea se face cu \`realpath\`, care afișează calea absolută rezultată:
~~~terminal
$ realpath ../../../../etc/hosts
/etc/hosts
~~~

### Curățenie în Descărcări
Găsește în \`~/Downloads\` fișierele de peste 50 MB nemodificate de mai mult de 30 de zile. Afișează-le cu dimensiuni ușor de citit. Abia apoi scrie comanda care le-ar șterge cu confirmare.
Rezolvare:
~~~bash
find ~/Downloads -type f -size +50M -mtime +30 -exec ls -lh {} +
find ~/Downloads -type f -size +50M -mtime +30 -exec rm -i {} \\;
~~~
\`-size +50M\` înseamnă strict peste 50 MiB, iar \`-mtime +30\` înseamnă cel puțin 31 de zile. \`rm -i\` întreabă pentru fiecare fișier.

### Arhivă fără fișiere inutile
Arhivează directorul \`proiect\` fără fișierele \`.o\`, verifică lista fără să extragi, apoi extrage în \`/tmp/verificare\`.
Rezolvare:
~~~bash
tar -czf proiect.tar.gz --exclude='*.o' proiect/
tar -tzf proiect.tar.gz
mkdir -p /tmp/verificare
tar -xzf proiect.tar.gz -C /tmp/verificare
diff -r proiect /tmp/verificare/proiect
~~~
Ultima comandă compară cele două directoare. Afișează doar liniile \`Only in proiect: ...\` pentru fișierele \`.o\` lăsate afară.

### Legătura ruptă
Creează o legătură simbolică din \`/tmp\` către un fișier din directorul tău folosind doar numele fișierului. De ce nu merge și cum o repari?
Rezolvare:
~~~terminal
$ cd ~ && echo test > note.txt
$ ln -s note.txt /tmp/legatura
$ cat /tmp/legatura
cat: /tmp/legatura: No such file or directory
$ readlink /tmp/legatura
note.txt
$ ln -sf "$HOME/note.txt" /tmp/legatura
$ cat /tmp/legatura
test
~~~
Legătura conține textul \`note.txt\`, căutat în \`/tmp\`. \`-f\` înlocuiește legătura greșită.

## Întrebări

? Ce cale desemnează \`.\`, ce cale desemnează \`..\` și ce înseamnă \`~\`?
= \`.\` e directorul curent, \`..\` e părintele lui. \`~\` e o prescurtare a shell-ului pentru directorul home, înlocuită înainte să pornească programul.
? De ce trebuie pus între apostrofuri modelul din \`find . -name '*.txt'\`?
= Altfel shell-ul îl înlocuiește cu numele care se potrivesc din directorul curent, iar \`find\` primește altceva decât un model.
? Ștergi un fișier care are și o legătură hard. Ce se întâmplă cu conținutul?
= Rămâne, accesibil prin celălalt nume. Conținutul se eliberează când dispare ultima legătură hard și niciun proces nu-l mai are deschis.
? De ce o legătură hard nu poate trece pe altă partiție?
= Trimite la un număr de inode, iar numerele au sens doar în interiorul aceluiași sistem de fișiere.
? Ce afișează a doua coloană din \`ls -l\`?
= Numărul de legături hard, adică de nume ale aceluiași inode.
? Care e diferența dintre \`find\` și grep?
= \`find\` caută fișiere după nume, tip, dată sau mărime. grep caută text în conținutul fișierelor.
? De ce „tar -cfz arhiva.tar.gz dir” nu face ce pare?
= După \`f\` urmează numele arhivei, deci tar creează o arhivă numită \`z\` și ia \`arhiva.tar.gz\` drept fișier de arhivat.
? Copiezi un fișier de 5 GB pe un stick FAT32 de 32 GB și primești „File too large”. De ce?
= FAT32 nu acceptă fișiere de 4 GB sau mai mari, oricât spațiu liber ar fi. Se formatează exFAT sau se împarte fișierul.
? În ce director cauți configurarea unui serviciu și în care log-urile lui?
= Configurarea în \`/etc\`, log-urile în \`/var/log\` sau cu journalctl.
? Ce protejează jurnalul unui sistem de fișiere?
= Structura lui: după o oprire bruscă poate fi adus repede într-o stare coerentă. Nu protejează conținutul nesalvat și nu ține loc de copie de rezervă.
`;export{e as default};
