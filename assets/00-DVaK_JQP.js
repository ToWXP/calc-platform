const e=`---
titlu: Introducere
rezumat: Introducere în lumea sistemelor de calcul, a sistemului de operare și a ecosistemului Linux/GNU.
termeni: sistem de calcul | sistem de operare | kernel | hardware | software | open source | distribuție Linux | GNU/Linux | Unix | system call | dual-boot | mașină virtuală
---

## 1. Ce este un sistem de calcul?

Un sistem de calcul (computer system) este un echipament care preia, prelucrează și redă informație. Definiția este destul de relaxată pentru a include o gamă largă de dispozitive: de la servere cu mii de procesoare până la smartwatch-uri.

Un sistem de calcul este compus din:
• Hardware (componente fizice): procesor, memorie, disc, periferice
• Software (programe): sistemul de operare + aplicații

Exemple de sisteme de calcul pe care le folosim zilnic: laptop, smartphone, smart TV, ruter Wi-Fi, consolă de jocuri, asistent vocal (Google Home), computer de bord auto.

### Între hardware și software: firmware-ul

Multe componente au propriul program, scris într-o memorie de pe placă: UEFI-ul de pe placa de bază, programul controlerului unui SSD, cel al plăcii Wi-Fi. Acesta e firmware-ul. E software, dar vine cu dispozitivul, pornește înaintea sistemului de operare și se schimbă rar, printr-o actualizare specială. Capitolul 9 arată cum firmware-ul plăcii de bază pornește sistemul de operare.

### Ce ai în fața ta

Pe un Linux, componentele sistemului de calcul se văd din terminal:
  lscpu     → procesorul: model, nuclee, arhitectură
  free -h   → memoria RAM, folosită și liberă
  lsblk     → discurile și partițiile
  uname -m  → arhitectura: x86_64 pe PC-uri, aarch64 pe Raspberry Pi și pe multe telefoane

Arhitectura contează la instalarea programelor: un executabil făcut pentru x86_64 nu pornește pe aarch64. Mesajul e \`cannot execute binary file: Exec format error\`.

## 2. Sistemul de operare (SO)

Sistemul de operare este componenta software centrală a unui sistem de calcul. El gestionează resursele hardware și facilitează folosirea acestora de către aplicații.

Rolurile principale ale sistemului de operare:
• Abstractizare hardware — oferă o interfață uniformă aplicațiilor, indiferent de specificul hardware
• Portabilitate — aceeași aplicație (ex: Firefox, Vim) rulează nemodificată pe configurații hardware diferite
• Mediere — asigură accesul echitabil al mai multor aplicații la resursele hardware
• Securitate/Izolare — fiecare aplicație rulează izolat de celelalte; o aplicație nu accesează neautorizat resursele alteia

Componenta centrală a SO se numește kernel (nucleu). Kernel-ul abstractizează hardware-ul expunând aplicațiilor o interfață numită interfața de apeluri de sistem (system call interface).

### Spațiul kernel și spațiul utilizator

Procesorul rulează codul în moduri cu drepturi diferite. Kernelul rulează în modul privilegiat și are acces direct la memorie, disc și placă de rețea. Aplicațiile rulează în modul utilizator și nu pot atinge hardware-ul: dacă încearcă, procesorul oprește instrucțiunea și kernelul termină programul (mesajul cunoscut e \`Segmentation fault\`).

Tot ce iese din memoria proprie a unei aplicații trece deci prin kernel, printr-un apel de sistem. Se poate vedea cu \`strace\`, care afișează apelurile făcute de un program. Aici cerem doar apelurile despre un anumit fișier, iar dintre ele au rămas cele patru care contează:
~~~terminal
$ strace -P /etc/hostname cat /etc/hostname
openat(AT_FDCWD, "/etc/hostname", O_RDONLY) = 3
read(3, "uso\\n", 131072)                = 4
uso
read(3, "", 131072)                     = 0
close(3)                                = 0
~~~

Se citește așa:
1. \`openat\` cere kernelului să deschidă fișierul. Kernelul verifică permisiunile și răspunde cu numărul 3, descriptorul fișierului. Numerele 0, 1 și 2 erau deja ocupate de intrare, ieșire și erori (vezi [7.4]).
2. \`read\` cere date din descriptorul 3 și primește 4 octeți: „uso” și sfârșitul de rând.
3. Al doilea \`read\` întoarce 0, adică s-a terminat fișierul.
4. \`close\` eliberează descriptorul.

Programul \`cat\` nu știe dacă fișierul e pe un SSD, pe un stick sau pe un server din rețea. Asta înseamnă abstractizare: aceleași patru apeluri, orice ar fi dedesubt.

### Ce nu face parte din kernel

Shell-ul, interfața grafică, managerul de pachete și comenzile ca ls sunt programe obișnuite, care rulează în spațiul utilizator. De aceea o interfață grafică blocată se poate reporni fără să repornești calculatorul, în timp ce o eroare gravă în kernel (kernel panic) oprește totul.

## 3. Tipuri de sisteme de operare

Clasificare după scopul sistemului de calcul:

• SO generaliste (server/desktop/laptop): Microsoft Windows, Apple macOS, distribuții GNU/Linux, FreeBSD
• SO pentru dispozitive mobile: Android, Apple iOS
• SO specializate: pentru echipamente de rețea (Cisco IOS, Juniper JunOS, DD-WRT), pentru smartwatch-uri (Apple watchOS, Wear OS), pentru smart TV (Tizen, webOS), pentru console de jocuri (Sony Orbis OS, Microsoft Xbox OS)

Sistemele de operare sunt interconectate: GNU/Linux, Android, DD-WRT, Wear OS, Tizen și webOS au toate la bază kernelul Linux. macOS, iOS, watchOS și tvOS Apple au la bază sistemul Darwin (bazat pe BSD).

### De ce o aplicație nu merge pe orice sistem

Android și Ubuntu au amândouă kernel Linux, dar o aplicație Android nu pornește direct pe Ubuntu. Un program are nevoie de trei lucruri care să se potrivească:
• arhitectura procesorului pentru care a fost compilat
• apelurile de sistem ale kernelului
• bibliotecile și serviciile de deasupra kernelului (la Android, mediul ART și bibliotecile Google; la Ubuntu, glibc, GTK, systemd)

Între Windows și Linux nu se potrivește nici al doilea punct. WSL 2 ocolește problema rulând un kernel Linux adevărat într-o mașină virtuală ușoară, iar Wine o ocolește altfel, traducând apelurile Windows în apeluri Linux.

## 4. Lumea Linux

Linux este un sistem de operare open source creat de Linus Torvalds în 1991, bazat pe Unix. Denumirea Linux se referă tehnic doar la kernel; sistemul complet se numește GNU/Linux.

De ce Linux?
• Cod sursă deschis (open source) — oricine poate examina, modifica și contribui
• Rulează pe o gamă imensă de dispozitive: servere, desktop-uri, Android, smart TV, rutere, sisteme embedded
• Comunitate mare de dezvoltatori (inclusiv Intel, Samsung, IBM, Microsoft contribuie la kernel)
• Ideal pentru educație tehnică

GNU/Linux vs Unix: Unix a fost creat la Bell Labs în anii 1970 de Dennis Ritchie și Ken Thompson. Linux este un sistem de tip Unix, scris de la zero. BSD (FreeBSD, NetBSD, OpenBSD) derivă din codul original Unix.

### Cum afli ce sistem ai

Kernelul și distribuția au versiuni separate și se întreabă separat:
~~~terminal
$ uname -r
4.15.0-213-generic
$ cat /etc/os-release
NAME="Ubuntu"
VERSION="18.04.6 LTS (Bionic Beaver)"
ID=ubuntu
ID_LIKE=debian
PRETTY_NAME="Ubuntu 18.04.6 LTS"
~~~

\`ID_LIKE=debian\` spune că distribuția face parte din familia Debian, deci instrucțiunile cu apt se potrivesc. Când cauți pe Internet rezolvarea unei probleme, aceste două răspunsuri sunt primele informații de dat.

### Ce înseamnă licența liberă

„Open source” nu înseamnă „fără condiții”. Kernelul Linux are licența GPL versiunea 2: oricine îl poate modifica, dar cine distribuie o versiune modificată trebuie să ofere și codul ei sursă. De aceea producătorii de rutere și telefoane publică sursele kernelului pe care îl folosesc. BSD are o licență mai permisivă, care îngăduie includerea codului într-un produs închis, cum a făcut Apple cu Darwin. Licențele sunt comparate în [6.5].

## 5. Distribuții Linux

O distribuție Linux este un cumul de componente software: kernel Linux + aplicații GNU + alte aplicații + interfață grafică + manager de pachete, toate împachetate și configurate împreună.

Distribuții cunoscute:

| Distribuție | Familie | Pachete | Lansări |
|---|---|---|---|
| Debian | Debian | .deb (apt) | nefixat |
| Ubuntu | Debian | .deb (apt) | 6 luni |
| Fedora | RedHat | .rpm (dnf) | 6 luni |
| Mint | Debian | .deb (apt) | nefixat |
| Arch | Arch | pacman | rolling |
| CentOS | RedHat | .rpm (dnf) | aliniat RHEL |
| Kali | Debian | .deb (apt) | rolling |

Instalarea Linux: se descarcă un fișier ISO → se creează un stick USB bootabil (cu Unetbootin etc.) → se bootează de pe stick → se urmează pașii de instalare. Mașina virtuală de suport a cursului rulează Ubuntu 18.04.

### Versiuni fixe, LTS și rolling

Coloana „Lansări” din tabel spune cât de des se schimbă sistemul sub tine:
• Lansări fixe (Ubuntu, Fedora, Debian): între două versiuni primești mai ales reparații și actualizări de securitate, programele rămân la aceeași versiune mare.
• LTS (Long Term Support): Ubuntu scoate din doi în doi ani, în aprilie, o versiune întreținută cinci ani (22.04, 24.04, 26.04). Pe servere și în laboratoare se aleg de obicei acestea.
• Rolling (Arch, Kali): nu există versiuni, programele noi sosesc continuu. Ai mereu ultima variantă, dar o actualizare poate cere intervenția ta.

Ubuntu 18.04 din mașina virtuală a cursului a ieșit din suportul standard în 2023. Pentru exerciții e bun în continuare, dar pe un calculator legat la Internet pentru lucrul de zi cu zi se instalează o versiune întreținută. CentOS Linux s-a încheiat (versiunea 8 în 2021, versiunea 7 în 2024). Locul lui a fost luat de Rocky Linux și AlmaLinux, compatibile cu RHEL.

### Patru feluri de a avea Linux la îndemână

| Variantă | Potrivită când | Limite |
|---|---|---|
| Mașină virtuală (cap. 14) | înveți și vrei să poți reveni la o stare anterioară | mai lentă, fără acces direct la placa video |
| WSL 2 | ești pe Windows și ai nevoie mai ales de terminal | pornirea și hardware-ul nu sunt cele ale unui PC obișnuit |
| Stick live | încerci o distribuție sau repari un sistem | modificările se pierd la oprire, dacă nu ai configurat persistență |
| Dual-boot | folosești Linux zilnic, cu toată puterea hardware-ului | trebuie repartiționat discul, rulează un singur sistem odată |

> Atenție: scrierea unui ISO pe stick șterge tot ce era pe stick, iar instalarea cu opțiunea „Erase disk” șterge tot discul. Copiază înainte datele care contează.

După descărcarea unui ISO, verifică suma de control. Compari rezultatul cu valoarea publicată pe site-ul distribuției:
~~~terminal
$ sha256sum -c SHA256SUMS --ignore-missing
ubuntu-24.04.1-desktop-amd64.iso: OK
~~~

## Exerciții

### Fișa sistemului tău
Află cu câte o comandă: distribuția și versiunea, versiunea kernelului, arhitectura, modelul procesorului și cantitatea de RAM.
Rezolvare:
~~~terminal
$ grep PRETTY_NAME /etc/os-release
PRETTY_NAME="Ubuntu 18.04.6 LTS"
$ uname -r
4.15.0-213-generic
$ uname -m
x86_64
$ lscpu | grep 'Model name'
Model name:          Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz
$ free -h | grep Mem
Mem:           3.8G        1.2G        1.4G         36M        1.2G        2.3G
~~~
La memorie contează prima coloană după \`Mem:\`, totalul. Valorile tale vor fi altele. Într-o mașină virtuală vezi memoria dată mașinii, nu pe cea a calculatorului gazdă.

### Program sau kernel?
Spune pentru fiecare dacă rulează în spațiul utilizator sau în kernel: Firefox, driverul plăcii de rețea, Bash, planificatorul de procese, comanda ls, implementarea sistemului de fișiere ext4.
Rezolvare:
În spațiul utilizator: Firefox, Bash, ls. În kernel: driverul plăcii de rețea, planificatorul, ext4.
Poți verifica pe jumătate din terminal: ce e program are un fișier executabil (\`type -a bash ls\`), iar driverele încărcate ca module se văd cu lsmod.

### Urmărește apelurile de sistem
Rulează \`strace -c ls /etc\`. Ce afișează tabelul? Care apel e folosit cel mai des și la ce crezi că folosește? (Dacă lipsește: \`sudo apt install strace\`.)
Rezolvare:
\`-c\` nu arată apelurile unul câte unul, ci un rezumat: de câte ori a fost folosit fiecare (coloana \`calls\`), câte au eșuat (\`errors\`) și ce parte din timp au luat.
Numerele diferă de la un sistem la altul. În frunte apar de obicei \`mmap\`, \`openat\`, \`read\` și \`close\`. Cele mai multe nu țin de listarea directorului, ci de încărcarea bibliotecilor de care are nevoie ls. Listarea propriu-zisă se face cu \`getdents64\` (\`getdents\` pe sisteme mai vechi), care apare de două ori: o dată cu rezultatele și o dată ca să afle că s-au terminat.

## Întrebări

? Ce este un apel de sistem și de ce o aplicație nu citește direct de pe disc?
= Cererea prin care o aplicație îi cere kernelului o operație. Aplicația rulează în modul utilizator, fără acces la hardware; kernelul verifică drepturile și face operația în locul ei. Așa rămân aplicațiile izolate și nu trebuie să cunoască modelul discului.
? La ce se referă, strict vorbind, numele „Linux”?
= La kernel. Sistemul complet, cu utilitarele GNU, se numește GNU/Linux, iar o distribuție îi adaugă manager de pachete, interfață grafică și configurări.
? Android are kernel Linux. De ce nu pornește o aplicație Android pe Ubuntu?
= Kernelul e doar o parte din ce îi trebuie. Lipsesc bibliotecile și mediul de execuție Android, iar de multe ori diferă și arhitectura procesorului.
? Numește cele patru roluri principale ale sistemului de operare.
= Abstractizare hardware, portabilitate, mediere (împărțirea resurselor între aplicații) și securitate sau izolare.
? Ce alegi pentru un server care trebuie să meargă ani de zile fără surprize: o versiune LTS sau o distribuție rolling?
= LTS. Primește actualizări de securitate câțiva ani fără schimbarea versiunilor mari ale programelor. La rolling, orice actualizare poate schimba comportamentul unui serviciu.
? Care e diferența dintre dual-boot și mașină virtuală?
= La dual-boot sistemele stau pe partiții diferite și pornește unul singur, cu tot hardware-ul la dispoziție. În mașina virtuală Linux rulează ca o aplicație peste sistemul existent, amândouă deodată, cu resurse împărțite.
`;export{e as default};
