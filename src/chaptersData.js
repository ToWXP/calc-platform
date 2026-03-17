export const chapters = [
  {
    id: "00",
    num: "0",
    label: "Introducere",
    icon: "🖥️",
    color: "#6B3A2A",
    summary: "Introducere în lumea sistemelor de calcul, a sistemului de operare și a ecosistemului Linux/GNU.",
    sections: [
      {
        title: "1. Ce este un sistem de calcul?",
        content: `Un sistem de calcul (computer system) este un echipament care preia, prelucrează și redă informație. Definiția este destul de relaxată pentru a include o gamă largă de dispozitive: de la servere cu mii de procesoare până la smartwatch-uri.

Un sistem de calcul este compus din:
• Hardware (componente fizice): procesor, memorie, disc, periferice
• Software (programe): sistemul de operare + aplicații

Exemple de sisteme de calcul pe care le folosim zilnic: laptop, smartphone, smart TV, ruter Wi-Fi, consolă de jocuri, asistent vocal (Google Home), computer de bord auto.`
      },
      {
        title: "2. Sistemul de operare (SO)",
        content: `Sistemul de operare este componenta software centrală a unui sistem de calcul. El gestionează resursele hardware și facilitează folosirea acestora de către aplicații.

Rolurile principale ale sistemului de operare:
• Abstractizare hardware — oferă o interfață uniformă aplicațiilor, indiferent de specificul hardware
• Portabilitate — aceeași aplicație (ex: Firefox, Vim) rulează nemodificată pe configurații hardware diferite
• Mediere — asigură accesul echitabil al mai multor aplicații la resursele hardware
• Securitate/Izolare — fiecare aplicație rulează izolat de celelalte; o aplicație nu accesează neautorizat resursele alteia

Componenta centrală a SO se numește kernel (nucleu). Kernel-ul abstractizează hardware-ul expunând aplicațiilor o interfață numită interfața de apeluri de sistem (system call interface).`
      },
      {
        title: "3. Tipuri de sisteme de operare",
        content: `Clasificare după scopul sistemului de calcul:

• SO generaliste (server/desktop/laptop): Microsoft Windows, Apple macOS, distribuții GNU/Linux, FreeBSD
• SO pentru dispozitive mobile: Android, Apple iOS
• SO specializate: pentru echipamente de rețea (Cisco IOS, Juniper JunOS, DD-WRT), pentru smartwatch-uri (Apple watchOS, Wear OS), pentru smart TV (Tizen, webOS), pentru console de jocuri (Sony Orbis OS, Microsoft Xbox OS)

Sistemele de operare sunt interconectate: GNU/Linux, Android, DD-WRT, Wear OS, Tizen și webOS au toate la bază kernelul Linux. macOS, iOS, watchOS și tvOS Apple au la bază sistemul Darwin (bazat pe BSD).`
      },
      {
        title: "4. Lumea Linux",
        content: `Linux este un sistem de operare open source creat de Linus Torvalds în 1991, bazat pe Unix. Denumirea Linux se referă tehnic doar la kernel; sistemul complet se numește GNU/Linux.

De ce Linux?
• Cod sursă deschis (open source) — oricine poate examina, modifica și contribui
• Rulează pe o gamă imensă de dispozitive: servere, desktop-uri, Android, smart TV, rutere, sisteme embedded
• Comunitate mare de dezvoltatori (inclusiv Intel, Samsung, IBM, Microsoft contribuie la kernel)
• Ideal pentru educație tehnică

GNU/Linux vs Unix: Unix a fost creat la Bell Labs în anii 1970 de Dennis Ritchie și Ken Thompson. Linux este un sistem de tip Unix, scris de la zero. BSD (FreeBSD, NetBSD, OpenBSD) derivă din codul original Unix.`
      },
      {
        title: "5. Distribuții Linux",
        content: `O distribuție Linux este un cumul de componente software: kernel Linux + aplicații GNU + alte aplicații + interfață grafică + manager de pachete, toate împachetate și configurate împreună.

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

Instalarea Linux: se descarcă un fișier ISO → se creează un stick USB bootabil (cu Unetbootin etc.) → se bootează de pe stick → se urmează pașii de instalare. Mașina virtuală de suport a cursului rulează Ubuntu 18.04.`
      }
    ],
    keyTerms: ["sistem de calcul", "sistem de operare", "kernel", "hardware", "software", "open source", "distribuție Linux", "GNU/Linux", "Unix", "system call", "dual-boot", "mașină virtuală"]
  },
  {
    id: "01",
    num: "1",
    label: "Interfața cu utilizatorul",
    icon: "🖱️",
    color: "#7A4030",
    summary: "Shell grafic (GUI) vs. shell text (CLI), medii desktop în Linux, sistemul de ferestre X/Wayland.",
    sections: [
      {
        title: "1. Shell-ul — interfața cu SO",
        content: `Shell-ul este aplicația sistemului de operare care oferă interfața de lucru utilizatorului. Prin interacțiunea cu shell-ul utilizatorul poate lansa aplicații, gestiona fișiere, controla procesele.

Două tipuri principale:
• Shell grafic (GUI — Graphical User Interface) — interfață bazată pe elemente WIMP (Window, Icon, Menu, Pointer); intuitiv, ușor de utilizat
• Shell text/linie de comandă (CLI — Command Line Interface) — utilizatorul introduce comenzi la un prompt text; mai greu de învățat, dar mai puternic și permite automatizarea prin scripturi

Exemple CLI: shell Linux (Bash, Zsh), PowerShell (Windows), Python shell, MATLAB prompt.`
      },
      {
        title: "2. Interfața grafică (GUI)",
        content: `Interfața grafică este universală pe dispozitivele mobile și predominantă pe desktop. Se bazează pe elemente WIMP:
• Window — ferestre care conțin aplicații
• Icon — pictograme pentru lansarea aplicațiilor
• Menu — meniuri pentru acțiuni
• Pointer — cursorul controlat cu mouse-ul, touchpad-ul sau degetul (touchscreen)

Interfețe native vs. interfețe web:
• Aplicații native — rulează standalone pe sistemul de calcul (ex: VLC, LibreOffice)
• Aplicații web (WebUI) — rulează în browser (ex: Google Docs, Gmail); tendința actuală este migrarea spre web pentru portabilitate mai mare

UX (User Experience) este esențial: o interfață trebuie să fie intuitivă și ușor de folosit. Organizațiile publică ghiduri: GNOME HIG, Apple HIG, Android Design Guidelines, Microsoft UI Principles.`
      },
      {
        title: "3. Medii desktop în Linux (Desktop Environments)",
        content: `Un mediu desktop (Desktop Environment) este suita de componente software care oferă interfața grafică. Include: shell grafic, aplicații de bază, manager de fișiere, emulator de terminal, configurări specifice.

Exemple de medii desktop Linux:
• GNOME — modern, clean, implicit pe Ubuntu și Fedora
• KDE Plasma — puternic, foarte personalizabil, similar Windows
• XFCE — ușor, consum redus de resurse
• MATE — clasic, fork al GNOME 2
• Cinnamon — intuitiv, implicit pe Linux Mint
• Budgie — modern, simplu

Alegerea depinde de: consumul de resurse, posibilitățile de personalizare și preferința utilizatorului.`
      },
      {
        title: "4. Sistemul de ferestre (X și Wayland)",
        content: `Sistemul de ferestre gestionează redarea elementelor grafice și interacțiunea cu utilizatorul. Este compus din:
• Server de ferestre (display server) — gestionează afișarea și input-ul (X Server, Weston)
• Manager de ferestre (window manager) — poziționarea ferestrelor pe ecran (Mutter, KWin, Openbox)
• Widget toolkit — biblioteci pentru elementele grafice (GTK, Qt)

Două sisteme principale în Linux:
• X Window System (X11, X.Org) — tradițional, stabil, suportă redare grafică la distanță prin rețea
• Wayland/Weston — modern, mai simplu, mai sigur, dar nu suportă nativ redarea la distanță

Manageri de ferestre de tip tiling (ferestrele nu se suprapun, ocupă spații fixe): i3, awesome, bspwm — preferați de utilizatorii avansați pentru eficiență.`
      },
      {
        title: "5. Scurtături și configurare în mediul grafic",
        content: `Scurtături frecvente în Ubuntu 18.04 (mașina virtuală de suport):

| Scurtătură | Efect |
|---|---|
| Alt+F2 | Application launcher (pornire rapidă aplicație) |
| Alt+Ctrl+T | Deschidere terminal |
| Ctrl+N | Fereastră nouă a aplicației curente |
| Ctrl+T | Tab nou (browser, terminal) |
| Ctrl+W | Închide tab/fereastră |
| Alt+Tab | Comutare între ferestre |
| Alt+F4 | Închide fereastra curentă |
| Alt+Ctrl+L | Lock screen |
| Alt+Ctrl+săgeți | Navigare între workspace-uri |

Configurare: System Settings → Devices → Keyboard pentru scurtături. gnome-control-center pentru setări generale. dconf-editor pentru opțiuni avansate.

Scurtături de desktop (fișiere .desktop): se creează cu gnome-desktop-item-edit ~/Desktop/Aplicatie.desktop`
      }
    ],
    keyTerms: ["shell", "GUI", "CLI", "WIMP", "GNOME", "KDE", "XFCE", "mediu desktop", "X11", "Wayland", "manager de ferestre", "prompt", "workspace", "UX", "emulator de terminal"]
  },
  {
    id: "02",
    num: "2",
    label: "Utilizarea sistemului de fișiere",
    icon: "📁",
    color: "#8B4513",
    summary: "Organizarea ierarhică a fișierelor, căi absolute/relative, comenzi esențiale, căutare, arhivare și tipuri de sisteme de fișiere.",
    sections: [
      {
        title: "1. Noțiuni de bază",
        content: `Sistemul de fișiere organizează cantități mari de informații într-o structură ierarhică, permițând găsirea unui fișier printre milioane sau miliarde de altele.

Definiții:
• Fișier (file) — formă de organizare digitală a informațiilor, sub forma unei înșiruiri de octeți. Există fișiere de utilizator (poze, documente) și fișiere de sistem (configurații, log-uri).
• Director (folder/directory) — colecție de fișiere și subdirectoare, identificată printr-un nume. Tehnic, directoarele sunt tot fișiere speciale care conțin o listă de nume de fișiere.

Criterii pentru alegerea unui sistem de fișiere:
• Asigurarea integrității datelor (journaling)
• Separarea resurselor între utilizatori
• Securizarea datelor prin permisiuni
• Volumul gestionat (fișiere mari / număr mare de fișiere)
• Comprimarea fișierelor
• Gestiunea erorilor prin reversibilitate`
      },
      {
        title: "2. Structura ierarhică și directoare importante",
        content: `Fișierele sunt organizate într-un arbore ierarhic cu rădăcina / (root).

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
| /dev | Fișiere de dispozitive (disco, tastatură etc.) |
| /proc | Pseudo-sistem de fișiere cu info despre procese și kernel |
| /boot | Kernel-ul și fișierele de boot |
| /lib, /usr/lib | Biblioteci partajate |
| /mnt, /media | Puncte de montare pentru dispozitive externe |`
      },
      {
        title: "3. Căi absolute și relative",
        content: `Orice fișier sau director este identificat printr-o cale (path).

Calea absolută pornește întotdeauna din rădăcina /:
  /home/student/documente/raport.txt

Calea relativă pornește din directorul curent:
  documente/raport.txt (dacă suntem în /home/student)
  ./documente/raport.txt (. = directorul curent)
  ../alt_user/fisier.txt (.. = directorul părinte)

Comanda pwd (print working directory) afișează calea absolută a directorului curent.

Legături simbolice (symlinks): fișiere care fac referire la alt fișier/director, create cu ln -s target link_name. Sunt echivalentul scurtăturilor din Windows.`
      },
      {
        title: "4. Comenzi esențiale",
        content: `Comenzi de navigare și listare:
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
• wc -l / -w / -c — numărare linii/cuvinte/caractere`
      },
      {
        title: "5. Căutare fișiere",
        content: `find — caută recursiv în sistemul de fișiere după criterii:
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
  grep -l 'text' *.txt      → afișează doar numele fișierelor`
      },
      {
        title: "6. Arhivare, compresie și tipuri de sisteme de fișiere",
        content: `Arhivare și compresie:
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
| tmpfs | Linux | Sistem de fișiere în RAM (volatil) |`
      }
    ],
    keyTerms: ["sistem de fișiere", "director", "fișier", "cale absolută", "cale relativă", "ls", "cd", "pwd", "cp", "mv", "rm", "find", "grep", "tar", "ext4", "symlink", "permisiuni"]
  },
  {
    id: "03",
    num: "3",
    label: "Pachete software",
    icon: "📦",
    color: "#9C4E22",
    summary: "Gestionarea pachetelor software pe Linux: formate .deb/.rpm, manageri APT/DNF/Pacman, pachete all-in-one și manageri de limbaj.",
    sections: [
      {
        title: "1. Ce este un pachet software?",
        content: `Un pachet software este o colecție de fișiere grupate împreună pentru distribuție și instalare:
• Fișiere executabile — binare care rulează aplicația
• Fișiere de date — imagini, sunete, baze de date folosite de aplicație
• Fișiere de configurare — parametri de funcționare
• Fișiere de documentație — manuale, help
• Metadate — informații despre pachet (nume, versiune, dependențe)

Formatul pachetului determină cum sunt organizate aceste date și ce manager de pachete îl gestionează. Un pachet respectă un format specific cunoscut de managerul de pachete.

Dependențe: un pachet poate necesita alte pachete instalate pentru a funcționa (ex: grep necesită libc6 >= 2.14 și libpcre3). Managerul de pachete rezolvă automat dependențele.`
      },
      {
        title: "2. Tipuri de pachete",
        content: `Principalele formate de pachete:

• .deb — formatul Debian, folosit pe Debian, Ubuntu, Mint, Kali. Un fișier .deb conține:
  - control.tar.xz — metadate (nume, versiune, dependențe, scripturi de instalare)
  - data.tar.xz — fișierele efective care vor fi instalate

• .rpm — formatul RedHat Package Manager, folosit pe Fedora, CentOS, RHEL, openSUSE

Inspectare pachete:
  dpkg -I pachet.deb           → metadatele unui pachet .deb
  apt show nume_pachet         → informații despre un pachet din repo
  rpm -qpi pachet.rpm          → metadatele unui pachet .rpm

Fișierele unui pachet instalat ajung în directoare standard:
• /usr/bin — executabile
• /usr/share — fișiere de date și documentație
• /etc — fișiere de configurare
• /var — fișiere variabile (baze de date, log-uri)`
      },
      {
        title: "3. APT — Debian/Ubuntu",
        content: `APT (Advanced Package Tool) este managerul de pachete pentru distribuțiile din familia Debian.

Comenzile principale apt:
  apt update                   → actualizează lista de pachete din repository-uri
  apt upgrade                  → actualizează toate pachetele instalate
  apt install pachet           → instalează un pachet (și dependențele sale)
  apt remove pachet            → dezinstalează un pachet
  apt purge pachet             → dezinstalează + șterge fișierele de configurare
  apt autoremove               → șterge pachetele instalate automat și neutilizate
  apt search cuvânt            → caută pachete după nume/descriere
  apt show pachet              → informații detaliate despre un pachet

Comenzile dpkg (nivel inferior):
  dpkg -l                      → listează toate pachetele instalate
  dpkg -L pachet               → listează fișierele instalate de un pachet
  dpkg -S /usr/bin/grep        → găsește ce pachet conține un fișier
  dpkg -i pachet.deb           → instalare directă dintr-un fișier .deb`
      },
      {
        title: "4. DNF/YUM — Fedora/RHEL și Pacman — Arch",
        content: `DNF (Dandified YUM) — managerul modern pentru Fedora, CentOS, RHEL:
  dnf install pachet           → instalare
  dnf remove pachet            → dezinstalare
  dnf update                   → actualizare sistem
  dnf search cuvânt            → căutare
  dnf info pachet              → informații despre pachet
  dnf list installed           → pachete instalate
  rpm -ivh pachet.rpm          → instalare directă dintr-un .rpm
  rpm -qa                      → listare toate pachetele instalate

Pacman — managerul pentru Arch Linux și derivate (Manjaro):
  pacman -S pachet             → instalare
  pacman -R pachet             → dezinstalare
  pacman -Syu                  → actualizare completă a sistemului
  pacman -Ss cuvânt            → căutare
  pacman -Q                    → pachete instalate

AUR (Arch User Repository): repository al comunității pentru Arch, cu pachete neoficiale. Se instalează cu yay sau paru (AUR helpers).`
      },
      {
        title: "5. Repository-uri și pachete all-in-one",
        content: `Repository-urile (repo-uri) sunt servere de unde managerii de pachete descarcă pachete. Se configurează în:
• /etc/apt/sources.list și /etc/apt/sources.list.d/ (Debian/Ubuntu)
• /etc/yum.repos.d/ (Fedora/RHEL)

PPA (Personal Package Archive) — repository-uri suplimentare pentru Ubuntu:
  add-apt-repository ppa:nume/repo

Pachete all-in-one (conțin toate dependențele, universale):

| Format | Creator | Comandă | Caracteristici |
|---|---|---|---|
| Snap | Canonical | snap install | Izolat (sandbox), actualizare automată |
| Flatpak | Comunitate | flatpak install | Similar Snap, integrat în Fedora/GNOME |
| AppImage | Comunitate | ./aplicatie.AppImage | Fișier portabil, fără instalare |

Manageri de pachete specifici limbajelor de programare:
• pip install pachet    → pachete Python
• npm install pachet    → pachete Node.js
• gem install pachet    → pachete Ruby
• cargo install pachet  → pachete Rust
• go get pachet         → pachete Go

Medii virtuale Python (izolează dependențele per-proiect):
  python3 -m venv myenv && source myenv/bin/activate`
      }
    ],
    keyTerms: ["pachet software", "APT", "DNF", "Pacman", ".deb", ".rpm", "repository", "PPA", "dependențe", "metadate", "dpkg", "Snap", "Flatpak", "AppImage", "pip", "npm"]
  },
  {
    id: "04",
    num: "4",
    label: "Procese",
    icon: "⚙️",
    color: "#7B3F00",
    summary: "Gestionarea proceselor: creare, stări, monitorizare, priorități, semnale, foreground/background, pipe-uri și daemoni.",
    sections: [
      {
        title: "1. Ce este un proces? Programe vs. Procese",
        content: `Un proces este o aplicație în execuție în sistemul de operare, folosind resursele sistemului (procesor, memorie, sistem de fișiere) pentru a realiza o acțiune.

Diferența program vs. proces:
• Program = fișier executabil stocat pe disc (cod inert)
• Proces = programul încarcat în memorie și în execuție (entitate activă)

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
• Resursele folosite (memorie, timp CPU)`
      },
      {
        title: "2. Stările unui proces",
        content: `Un proces poate fi în una din următoarele stări:

| Stare | Simbol | Descriere |
|---|---|---|
| Running | R | Procesul rulează activ pe CPU sau este în coada de execuție |
| Sleeping (Interruptible) | S | Procesul așteaptă un eveniment (ex: input de la utilizator) |
| Sleeping (Uninterruptible) | D | Bloccat așteptând I/O disc, nu poate fi oprit |
| Stopped | T | Procesul a fost suspendat (Ctrl+Z sau SIGSTOP) |
| Zombie | Z | Procesul s-a terminat, dar părintele nu a citit codul de ieșire |
| Idle | I | Idle kernel thread |

Ciclu de viață:
1. Creare (fork/exec)
2. Execuție (Running/Sleeping alternativ)
3. Terminare (normală cu exit() sau forțată cu SIGKILL)
4. Procesul devine Zombie până când părintele îi citește codul de ieșire prin wait()`
      },
      {
        title: "3. Monitorizarea proceselor",
        content: `Comenzi pentru vizualizarea proceselor:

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
  /proc/PID/maps      → zonele de memorie`
      },
      {
        title: "4. Priorități (nice/renice) și Semnale (kill)",
        content: `Priorități:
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

Trimitera semnalelor:
  kill PID            → trimite SIGTERM (15) la PID
  kill -9 PID         → termă forțat (SIGKILL)
  kill -SIGTERM PID   → echivalent cu kill PID
  pkill -9 firefox    → trimite semnal după numele procesului
  killall firefox     → trimite SIGTERM tuturor proceselor cu acel nume`
      },
      {
        title: "5. Foreground, Background, Job Control și Daemoni",
        content: `Job control — gestionarea execuției proceselor în terminal:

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
• Nu au terminal asociat (controlat terminal = ?)
• Pornite de sistem la boot
• Exemple: sshd (SSH), httpd (Apache), crond (cron), NetworkManager
• Pe sistemele moderne gestionați de systemd
  systemctl start/stop/restart/status serviciu
  systemctl enable/disable serviciu   → pornire automată la boot
  systemctl list-units --type=service  → toate serviciile`
      }
    ],
    keyTerms: ["proces", "PID", "PPID", "fork", "exec", "Running", "Sleeping", "Zombie", "ps", "top", "htop", "pgrep", "semnal", "SIGTERM", "SIGKILL", "nice", "renice", "daemon", "systemd", "pipe", "foreground", "background", "job control"]
  },
  {
    id: "05",
    num: "5",
    label: "Utilizatori",
    icon: "👤",
    color: "#8B4513",
    summary: "Gestiunea utilizatorilor și grupurilor, autentificare, sistemul de permisiuni rwx, chmod/chown și biți speciali.",
    sections: [
      {
        title: "1. Utilizatori de sistem",
        content: `Un sistem de operare modern este multi-utilizator: permite existența mai multor conturi pe același sistem și rularea simultană a proceselor aparținând diferiților utilizatori.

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
  id username                         → afișează UID, GID și grupurile`
      },
      {
        title: "2. sudo și su",
        content: `su (switch user) — schimbă utilizatorul curent:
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

Diferența cheie: su necesită parola utilizatorului țintă; sudo necesită parola utilizatorului curent și este auditat în log-uri (/var/log/auth.log).`
      },
      {
        title: "3. Permisiuni rwx",
        content: `Fiecare fișier sau director are trei seturi de permisiuni:
• u (user/owner) — proprietarul fișierului
• g (group) — grupul asociat fișierului
• o (others) — toți ceilalți utilizatori

Permisiunile sunt: r (read=4), w (write=2), x (execute=1)

Afișare cu ls -l:
  -rwxr-xr-x 1 student student 4096 ian 1 script.sh
  drwxr-x--- 2 student student 4096 ian 1 director/

Interpretare: primul caracter = tipul (- fișier, d director, l symlink)
Urmatoarele 9 = permisiunile (3 pentru user, 3 pentru group, 3 pentru others)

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
  700 = rwx------ (director privat)`
      },
      {
        title: "4. chmod, chown, chgrp și umask",
        content: `chmod — modifică permisiunile:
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
  Fișiere noi: 666 - umask
  Directoare noi: 777 - umask

  umask 022 → fișiere = 644 (666-022), directoare = 755 (777-022) [standard]
  umask 027 → fișiere = 640, directoare = 750 [mai restrictiv]

umask se setează în ~/.bashrc sau /etc/profile.`
      },
      {
        title: "5. Biți speciali: SUID, SGID și Sticky Bit",
        content: `Biți speciali adaugă comportament suplimentar față de permisiunile standard:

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
  chmod 1777 /tmp sau chmod o+t director`
      }
    ],
    keyTerms: ["utilizator", "grup", "root", "UID", "GID", "sudo", "su", "chmod", "chown", "chgrp", "permisiuni", "rwx", "SUID", "SGID", "sticky bit", "umask", "/etc/passwd", "/etc/shadow", "/etc/group"]
  },
  {
    id: "06",
    num: "6",
    label: "Dezvoltarea aplicațiilor",
    icon: "💻",
    color: "#6B4226",
    summary: "Tipuri de limbaje de programare, compilare cu GCC, build systems (Make/CMake), IDE-uri, biblioteci, linking și controlul versiunilor cu Git.",
    sections: [
      {
        title: "1. Tipuri de limbaje de programare",
        content: `Limbajele de programare se clasifică după modul de transformare în cod mașină:

Limbaje compilate — codul sursă este transformat integral în cod mașină nativ înainte de execuție:
• Avantaje: performanță maximă, fișier executabil standalone
• Dezavantaje: trebuie recompilat pentru fiecare arhitectură
• Exemple: C, C++, Rust, Go, Fortran

Limbaje interpretate — codul sursă este citit și executat linie cu linie de un interpretor:
• Avantaje: portabile, nu necesită compilare, development rapid
• Dezavantaje: mai lente decât cele compilate
• Exemple: Python, Ruby, Perl, Bash, PHP

Limbaje hibride/JIT — compilate în bytecode intermediar, rulat de o mașină virtuală:
• Avantaje: portabilitate + performanță rezonabilă (JIT = Just-In-Time compilation)
• Dezavantaje: necesită runtime instalat (JVM, .NET CLR)
• Exemple: Java (JVM), C# (.NET CLR), JavaScript (V8, SpiderMonkey)

Limbajul de asamblare — corespondență unu-la-unu cu instrucțiunile procesorului, specific fiecărei arhitecturi. Folosit rar, pentru drivere sau cod critic.`
      },
      {
        title: "2. Procesul de compilare cu GCC",
        content: `GCC (GNU Compiler Collection) compilează C, C++, Fortran, Ada etc.

Procesul de compilare în 4 etape:
1. Preprocesare (cpp) — expandează directivele #include, #define
2. Compilare (gcc) — transformă C în cod asamblare (.s)
3. Asamblare (as) — transformă codul asamblare în cod obiect (.o)
4. Link-editare (ld) — combină obiectele + bibliotecile → executabil final

Comenzile gcc uzuale:
  gcc -o executabil sursa.c         → compilare completă, un singur pas
  gcc -c sursa.c                    → compilare în fișier obiect (.o)
  gcc -o prog obj1.o obj2.o        → link-editare fișiere obiect
  gcc -Wall -Wextra -o prog prog.c → cu toate avertismentele activate
  gcc -g -o prog prog.c            → cu simboluri de debugging
  gcc -O2 -o prog prog.c           → optimizare nivel 2
  g++ -o prog prog.cpp             → compilare C++
  gcc prog.c -lm                   → link cu biblioteca matematică libm`
      },
      {
        title: "3. Make și CMake — Automatizarea compilării",
        content: `Make automatizează procesul de build folosind un fișier Makefile:

Structura unui Makefile:
  target: dependente
  \\t comandă

Exemplu simplu:
  CC = gcc
  CFLAGS = -Wall -g
  
  all: program
  
  program: main.o utils.o
  \\t$(CC) -o program main.o utils.o
  
  main.o: main.c
  \\t$(CC) $(CFLAGS) -c main.c
  
  utils.o: utils.c utils.h
  \\t$(CC) $(CFLAGS) -c utils.c
  
  clean:
  \\trm -f *.o program

Comenzile Make:
  make         → compilează target-ul implicit (all)
  make clean   → șterge fișierele generate
  make -j4     → compilare paralelă pe 4 nuclee

CMake — generator de sisteme de build, cross-platform:
  cmake -B build -S .    → generează sistemul de build în directorul build/
  cmake --build build    → compilează proiectul`
      },
      {
        title: "4. IDE-uri, editoare și biblioteci",
        content: `IDE-uri (Integrated Development Environment):
• VS Code — universal, extensibil, gratuit, suport pentru orice limbaj prin extensii
• CLion (JetBrains) — dedicat C/C++, debugger integrat, refactoring avansat
• PyCharm (JetBrains) — dedicat Python, virtual env integrat
• IntelliJ IDEA (JetBrains) — dedicat Java, Kotlin
• Eclipse — Java, C/C++ (cu CDT)
• NetBeans — Java

Editoare terminal:
• vim/neovim — putenic, modal (insert/normal/visual mode), steep learning curve, omniprezent pe servere
• nano — simplu, indicat începătorilor (Ctrl+O save, Ctrl+X quit)
• emacs — extensibil, limbaj de configurare Lisp

Biblioteci:
• Biblioteci statice (.a) — codul este inclus direct în executabil la link-editare; executabilul este mai mare dar independent
• Biblioteci dinamice/shared (.so pe Linux, .dll pe Windows) — încărcate la rulare; economisesc spațiu (un singur .so pentru mai multe programe)

  ldd executabil    → afișează bibliotecile dinamice necesare
  ldconfig          → actualizează cache-ul bibliotecilor sistem`
      },
      {
        title: "5. Git — Controlul versiunilor",
        content: `Git este sistemul de control al versiunilor distribuit creat de Linus Torvalds în 2005.

Comenzile Git esențiale:
  git init                          → inițializează repository local
  git clone URL                     → clonează un repository remote
  git add fișier / git add .        → adaugă fișiere în staging area
  git commit -m 'mesaj'             → salvează snapshot-ul staging-ului
  git status                        → starea fișierelor (modified/staged/untracked)
  git log / git log --oneline       → istoricul commit-urilor
  git diff                          → diferențele față de ultimul commit

Lucrrul cu branch-uri:
  git branch                        → listează branch-urile
  git branch feature-x              → creare branch nou
  git checkout feature-x            → comutare la branch
  git checkout -b feature-x         → creare + comutare
  git merge feature-x               → merge în branch-ul curent
  git rebase main                   → rescrie istoricul pe baza main

Lucrul cu remote:
  git remote add origin URL
  git push origin main
  git pull origin main

Platforme de hosting: GitHub, GitLab, Bitbucket.

Licențe open source comune:
• MIT — permisivă, cod poate fi folosit în orice proiect
• GPL v2/v3 — copyleft, derivatele trebuie să fie tot GPL
• Apache 2.0 — permisivă, cu protecție pentru patente`
      }
    ],
    keyTerms: ["GCC", "compilare", "interpretor", "JVM", "bytecode", "Makefile", "CMake", "IDE", "vim", "bibliotecă statică", "bibliotecă dinamică", ".so", "ldd", "Git", "commit", "branch", "merge", "GitHub", "licență MIT", "GPL"]
  },
  {
    id: "07",
    num: "7",
    label: "Interfața linie de comandă",
    icon: "⌨️",
    color: "#7A3B1E",
    summary: "Shell Bash avansat: facilități interactive, redirectare I/O, pipe-uri, variabile, expandări, globbing, expresii regulate și procesarea textului.",
    sections: [
      {
        title: "1. Tipuri de interfețe și shell-ul Bash",
        content: `Aplicațiile și sistemele oferă trei tipuri de interfețe:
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
2. ~/.bash_profile sau ~/.bashrc (personal)`
      },
      {
        title: "2. Facilități interactive: Tab, istoric, Readline",
        content: `Tab Completion — la apăsarea Tab, shell-ul completează automat:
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
| Ctrl+D | EOF — închide shell-ul (dacă linia e goală) |`
      },
      {
        title: "3. Funcționarea shell-ului: PATH, fork/exec, comenzi interne vs. externe",
        content: `Variabila PATH:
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
Pentru rulare în background (neblockant): comandă &

Comenzi interne vs. externe:

| Criteriu | Interne | Externe |
|---|---|---|
| Parte din shell | Da | Nu |
| Executabil dedicat | Nu | Da |
| Overhead | Redus | Mai mare |
| Exemple | cd, exit, echo, type, export | ls, ps, grep, find |

cd TREBUIE să fie internă: dacă ar fi externă, ar schimba directorul procesului copil, nu al shell-ului curent.`
      },
      {
        title: "4. Redirectare I/O, pipe-uri și variabile",
        content: `Descriptori de fișiere standard:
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
  $PATH, $HOME, $USER, $SHELL, $PWD, $? (cod ieșire), $$ (PID shell), $# (nr. argumente script), $1, $2... (argumente script), $@ (toate argumentele)`
      },
      {
        title: "5. Expandări, Globbing, Escaping și Expresii Regulate",
        content: `Expandări shell (evaluate înainte de execuția comenzii):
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
  \"text\"          → literal, dar $ și expandările funcționează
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
  \\u = username, \\h = hostname, \\w = dir curent, \\t = ora, \\$ = caracter $`
      },
      {
        title: "6. Procesare text și utilitare avansate",
        content: `Filtre de text (stdin → prelucrare → stdout):
  grep 'pattern' fișier    → extrage liniile care conțin pattern
  cut -d: -f1 /etc/passwd  → extrage coloana 1 (separator :)
  sort fișier              → sortare. sort -n (numeric), -r (invers), -k2 (după coloana 2)
  uniq                     → elimină liniile duplicate consecutive (folosit după sort)
  wc -l / -w / -c         → numără linii/cuvinte/caractere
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
  cat /etc/passwd | cut -d: -f1 | sort | uniq           → utilizatori sortat`
      }
    ],
    keyTerms: ["Bash", "Zsh", "stdin", "stdout", "stderr", "redirectare", "pipe", "variabilă", "export", "$PATH", "$?", "globbing", "regex", "grep", "sed", "awk", "find", "Tab completion", "Readline", "Ctrl+R", "subshell", "expandare", "PS1"]
  },
  {
    id: "08",
    num: "8",
    label: "Componente hardware",
    icon: "🔧",
    color: "#8B3A00",
    summary: "Arhitectura von Neumann, tipuri de sisteme de calcul, CPU, memorie, stocare, plăci de extensie, drivere și monitorizare hardware.",
    sections: [
      {
        title: "1. Arhitectura von Neumann",
        content: `Arhitectura von Neumann (1945) descrie structura logică a oricărui sistem de calcul modern:

• Unitate de procesare (CPU — Central Processing Unit) — execută instrucțiunile:
  - Unitatea de control — fetch + decode instrucțiuni
  - Unitatea aritmetică/logică (ALU) — execute (operații aritmetice și logice)
  - Registre — memorie ultrarapidă în interiorul CPU

• Unitate de memorie:
  - Memorie RAM (Random Access Memory) — volatilă, rapidă, stochează date și instrucțiunile procesului activ
  - Cache L1/L2/L3 — memorie ultrarapidă integrată în CPU, hierarhic mai mică dar mai rapidă

• Dispozitive de intrare/ieșire (I/O) — tastatură, mouse, monitor, disc, rețea

• Bus de date — magistrala care conectează toate componentele

Ciclul fetch-decode-execute: CPU preia instrucțiunea din memorie (fetch) → o decodifică (decode) → o execută (execute) → repetă.`
      },
      {
        title: "2. Clasificarea sistemelor de calcul",
        content: `După dimensiuni și scop:

| Tip | Exemple | Caracteristici |
|---|---|---|
| Supercomputer | IBM Summit, Fugaku | Milioane de nuclee, calcul intensiv |
| Mainframe | IBM Z Series | Disponibilitate 99.9999%, tranzacții bancare |
| Server | Dell PowerEdge, HP ProLiant | Rack, multi-procesor, ECC RAM |
| Desktop | PC tower, All-in-one | Performanță, extensibil |
| Laptop | MacBook, ThinkPad | Portabil, baterie |
| Tablet | iPad, Surface | Ecran tactil, ARM |
| Smartphone | iPhone, Android | ARM, sensor-uri, conectivitate |
| Embedded | Arduino, Raspberry Pi, ESP32 | Scop specific, resurse limitate |
| IoT | Senzori, becuri inteligente | Conectat la Internet, consum mic |

Arhitecturi de procesor:
• x86_64 (amd64) — Intel și AMD, dominant pe desktop/server
• ARM (aarch64) — eficiență energetică, mobile, Apple M1/M2/M3, servere moderne
• RISC-V — arhitectură open source emergentă
• MIPS — folosit în routere (OpenWrt)`
      },
      {
        title: "3. CPU, memorie RAM și cache",
        content: `Caracteristici CPU:
• Nuclee (cores) — procesare paralelă (2, 4, 8, 16, 32+ nuclee)
• Thread-uri (fire) — Hyper-Threading (Intel) / SMT (AMD): 2 thread-uri per nucleu
• Frecvența (GHz) — viteza ciclului de tact
• Cache L1/L2/L3 — L1 = cel mai rapid (~32-64KB), L3 = cel mai mare (~8-32MB)
• TDP (Thermal Design Power) — puterea disipată ca căldură

Comanda lscpu afișează detalii: arhitectura, numărul de nuclee, thread-uri, frecvența, cache.

Memoria RAM:
• Volatilă — datele se pierd la oprire
• Tipuri: DDR4, DDR5 (frecventa, bandă de memorie)
• Capacitate: 4GB, 8GB, 16GB, 32GB, 64GB+
• ECC RAM — cu corecție de erori (pentru servere)

Comenzile de monitorizare memorie:
  free -h              → utilizare RAM totală/folosită/liberă/buffere
  cat /proc/meminfo    → informații detaliate despre memorie
  vmstat              → statistici memorie virtuală`
      },
      {
        title: "4. Stocare: HDD vs. SSD și interfețe",
        content: `Hard Disk Drive (HDD):
• Magnetic, cu platane rotative și cap de citire/scriere mobil
• Viteza de rotație: 5400 RPM (laptop), 7200 RPM (desktop), 10000-15000 RPM (server)
• Viteza de transfer: 80-200 MB/s (secvențial)
• Avantaje: cost mic per GB, capacitate mare (până la 20TB+)
• Dezavantaje: lent la acces aleatoriu, sensibil la șocuri, consum mai mare

Solid State Drive (SSD):
• Flash NAND, fără componente mobile
• Tip SATA: 500-550 MB/s (limitat de interfață SATA)
• Tip NVMe (PCIe): 2000-7000+ MB/s (mult mai rapid)
• Avantaje: rapid, rezistent la șocuri, consum mic, latență mică
• Dezavantaje: cost mai mare per GB, durată limitată de scrieri (TBW)

Interfețe de stocare:
  SATA — pentru HDD și SSD clasice
  M.2 — slot compact pentru SSD NVMe sau SATA
  NVMe (PCIe) — protocolul modern pentru SSD ultra-rapide
  USB — pentru stocare externă
  SAS — pentru servere (mai rapid și mai fiabil decât SATA)`
      },
      {
        title: "5. Plăci de extensie, drivere și monitorizare",
        content: `Plăci de extensie (PCIe):
• GPU (placă video) — procesare grafică și calcul paralel (CUDA pentru NVIDIA, ROCm pentru AMD, OpenCL universal)
• Placă de rețea (NIC) — Ethernet (1GbE, 10GbE, 25GbE) sau WiFi (802.11ax/WiFi 6)
• Placă de sunet — DAC/ADC audio
• Adaptor NVMe — adaugă sloturi M.2 suplimentare

Interfețe periferice:
  USB (A, C, 3.0, 3.2, 4.0), HDMI, DisplayPort, Thunderbolt, Ethernet (RJ-45)

Drivere:
Driverele permit SO să comunice cu hardware-ul. Pe Linux, sunt module kernel (.ko):
  lsmod                → module kernel încărcate
  modprobe modul       → încarcă un modul
  modprobe -r modul    → descarcă un modul
  modinfo modul        → informații despre un modul
  lspci                → dispozitivele PCIe
  lsusb                → dispozitivele USB
  dmesg                → log-ul kernel-ului (mesaje hardware)

Monitorizare hardware:
  lshw                 → informații hardware complete
  inxi -F              → rezumat sistem
  sensors              → temperaturi CPU/GPU (pachet lm-sensors)
  nvidia-smi           → monitorizare GPU NVIDIA
  iostat               → statistici I/O disc
  /proc/cpuinfo        → detalii procesor`
      }
    ],
    keyTerms: ["CPU", "RAM", "cache", "HDD", "SSD", "NVMe", "GPU", "driver", "modul kernel", "lscpu", "lspci", "lsusb", "lsmod", "dmesg", "PCIe", "SATA", "arhitectura von Neumann", "x86_64", "ARM", "MHz", "GHz"]
  },
  {
    id: "09",
    num: "9",
    label: "Pornirea sistemului",
    icon: "🚀",
    color: "#703010",
    summary: "Secvența de boot: BIOS/UEFI, MBR/GPT, GRUB, kernel Linux, initrd/initramfs, systemd și gestiunea serviciilor.",
    sections: [
      {
        title: "1. Secvența de boot — pașii principali",
        content: `Boot-ul (bootstrapping) este procesul prin care un sistem, din momentul pornirii fizice (power on), ajunge să ofere o interfață utilizatorului.

Secvența completă de boot:
1. Power On → hardware inițializare electrică
2. Firmware de boot (BIOS/UEFI) — verificări hardware de bază (POST), identificare dispozitiv bootabil
3. Dispozitiv bootabil — HDD, SSD, USB, CD-ROM → stochează bootloader-ul
4. Bootloader (GRUB) — încarcă kernel-ul Linux din dispozitivul de stocare în RAM
5. Kernel Linux — se decomprimă, inițializează hardware-ul, montează rootfs
6. initrd/initramfs — filesystem temporar în RAM cu driverele esențiale
7. /sbin/init sau systemd — primul proces (PID 1), pornire servicii
8. Servicii și procese de sistem — pornire daemoni, rețea, interfață grafică
9. Login/Autentificare — getty sau display manager

Fiecare pas are capacitate limitată și transferă controlul pașului următor.`
      },
      {
        title: "2. BIOS vs. UEFI",
        content: `BIOS (Basic Input/Output System) — firmware tradițional (pre-2010):
• Stors în memorie ROM/Flash pe placa de bază
• Realizează POST (Power-On Self-Test) — verificare hardware la pornire
• Gestionează ordinea de boot: HDD → USB → CD-ROM etc.
• Limitări: suportă doar MBR, max 4 partiții primare, disc max 2TB
• Interfață text, configurare prin taste (Del, F2, F10)

UEFI (Unified Extensible Firmware Interface) — firmware modern:
• Interfață grafică, suport mouse
• Suportă GPT (discuri > 2TB, max 128 partiții)
• Secure Boot — verifică semnătura digitală a bootloader-ului (protecție împotriva rootkit-urilor)
• Boot mai rapid (driverele UEFI pot accesa rețeaua, fișiere)
• Stochează setările în NVRAM (non-volatile)
• Partiția EFI (ESP — EFI System Partition): partiție FAT32 de ~100-500MB unde stau bootloader-ele

Accesare UEFI: Del, F2, F10, F12 etc. (depinde de producător) la pornire.`
      },
      {
        title: "3. Scheme de partiționare: MBR vs. GPT",
        content: `MBR (Master Boot Record) — schema tradițională:
• Primii 512 octeți ai discului
• Conține: codul de boot (446 bytes) + tabla de partiții (64 bytes) + semnătura (2 bytes)
• Limitări: max 4 partiții primare (sau 3 primare + 1 extinsă cu partiții logice), max 2TB per disc
• Folosit cu BIOS

GPT (GUID Partition Table) — schema modernă:
• Parte din standardul UEFI
• Max 128 partiții per disc (pe Windows, 128; pe Linux, practic nelimitat)
• Suportă discuri > 2TB
• Redundanță: copie a tabelei de partiții la sfârșitul discului
• Fiecare partiție are un GUID unic
• Necesar pentru Secure Boot și UEFI

Unelte de partiționare:
  fdisk /dev/sda    → interactiv, suportă MBR și GPT
  gdisk /dev/sda    → dedicat GPT
  parted /dev/sda   → avansat, suportă ambele
  gparted           → varianta grafică (GUI)
  lsblk             → afișează structura discurilor și partițiile`
      },
      {
        title: "4. GRUB, kernel Linux și initrd/initramfs",
        content: `GRUB2 (Grand Unified Bootloader) — bootloader-ul standard Linux:
• Instalat în MBR sau în partiția EFI (/boot/efi/EFI/ubuntu/)
• Afișează meniul de boot (permite alegerea SO la dual-boot)
• Configurat în /boot/grub/grub.cfg (generat automat)
• Sursele de configurare: /etc/default/grub + scripturile din /etc/grub.d/

Regenerarea configurației GRUB:
  grub-mkconfig -o /boot/grub/grub.cfg    (Arch)
  update-grub                              (Debian/Ubuntu)

Kernel-ul Linux:
• /boot/vmlinuz — imaginea comprimată a kernel-ului
• /boot/System.map — tabelul de simboluri al kernel-ului
• La pornire, GRUB decomprimă kernel-ul și îl încarcă în RAM
• Kernel-ul inițializează hardware-ul detectat

initrd / initramfs (Initial RAM Disk/Filesystem):
• /boot/initrd.img sau /boot/initramfs.img
• Filesystem temporar în RAM care conține driverele esențiale necesare pentru montarea rootfs-ului real
• Fără initramfs, kernel-ul nu ar putea accesa discul (nu ar avea driverele)
• Secvență: kernel pornit → montează initramfs → rulează /init din initramfs → găsește rootfs real → montează rootfs real → pornește /sbin/init`
      },
      {
        title: "5. systemd, servicii și module kernel",
        content: `systemd — inițializatorul modern (PID 1):
• Primul proces pornit de kernel
• Gestionează serviciile prin unit-uri (.service, .target, .socket, .timer, .mount)
• Pornire paralelă a serviciilor → boot mai rapid
• Înlocuiește SysV init și runlevel-urile

Comenzile systemctl:
  systemctl start serviciu          → pornire serviciu
  systemctl stop serviciu           → oprire serviciu
  systemctl restart serviciu        → restart
  systemctl reload serviciu         → reîncarcă configurația (fără restart)
  systemctl status serviciu         → starea curentă
  systemctl enable serviciu         → activare la boot
  systemctl disable serviciu        → dezactivare la boot
  systemctl list-units --type=service → listare servicii
  systemctl list-units --failed      → servicii cu erori

Target-uri (înlocuiesc runlevel-urile SysV):
  multi-user.target   → echivalent runlevel 3 (fără GUI)
  graphical.target    → echivalent runlevel 5 (cu GUI)
  rescue.target       → mod de recuperare

journalctl — log-urile systemd:
  journalctl -u serviciu    → log-urile unui serviciu
  journalctl -f             → urmărire log în timp real
  journalctl --since today  → log-urile de azi

Module kernel:
  /etc/modules              → module încărcate la boot
  /etc/modprobe.d/          → configurații module (blacklist, parametri)
  udev gestionează evenimentele hardware și creează fișierele în /dev`
      }
    ],
    keyTerms: ["boot", "BIOS", "UEFI", "POST", "Secure Boot", "MBR", "GPT", "GRUB", "kernel", "vmlinuz", "initrd", "initramfs", "systemd", "PID 1", "systemctl", "journalctl", "target", "serviciu", "unit", "ESP"]
  },
  {
    id: "10",
    num: "10",
    label: "Administrarea stocării",
    icon: "💾",
    color: "#9B4400",
    summary: "Tipuri de discuri, partiționare, formatare, montare, monitorizarea spațiului, LVM, RAID și backup cu rsync.",
    sections: [
      {
        title: "1. Tipuri de discuri: HDD și SSD",
        content: `Hard Disk Drive (HDD):
• Construit din platane magnetice rotative și un braț de citire/scriere
• Viteza de rotație: 5400 RPM (laptop — consum mic), 7200 RPM (desktop), 10000-15000 RPM (server)
• Transfer secvențial: 80-200 MB/s
• Latență de acces aleatoriu: 5-20ms (lent)
• Vulnerabil la șocuri fizice (componente mobile)
• Avantaj: cost/GB mic, capacitate mare (până la 20TB+ per disc)

Solid State Drive (SSD):
• Memorie flash NAND, fără componente mobile
• Interfețe și viteze:
  - SATA SSD: 500-550 MB/s (limitat de interfața SATA)
  - NVMe SSD (PCIe 3.0): 2000-3500 MB/s
  - NVMe SSD (PCIe 4.0): 4000-7000 MB/s
• Latență de acces aleatoriu: 0.05-0.1ms (de 100x mai rapid decât HDD)
• Rezistent la șocuri, consum redus
• Dezavantaj: cost/GB mai mare, durabilitate limitată la scrieri (TBW — TeraBytes Written)

NVMe vs SATA: NVMe folosește interfața PCIe direct, eliminând overhead-ul protocolului SATA, rezultând viteze de 5-10x mai mari față de SSD SATA.`
      },
      {
        title: "2. Partiționare",
        content: `Partiționarea împarte un disc fizic în zone independente (partiții), fiecare putând fi formatată și montată separat.

Schema MBR (Master Boot Record):
• Max 4 partiții primare
• Sau 3 primare + 1 extinsă (care conține partiții logice la nesfârșit)
• Limitat la discuri de max 2TB

Schema GPT (GUID Partition Table):
• Max 128 partiții (pe Linux)
• Suportă discuri > 2TB
• Fiecare partiție are UUID unic
• Obligatoriu pentru UEFI

Unelte de partiționare:
  fdisk /dev/sda     → interactiv text (MBR și GPT)
  gdisk /dev/sda     → interactiv text, specializat GPT
  parted /dev/sda    → avansat, scriptabil
  gparted            → GUI (GNOME Partition Editor)

Partiții tipice într-o instalare Linux:
  /dev/sda1 — partiția EFI (FAT32, 100-500MB) — pentru UEFI
  /dev/sda2 — swap (spațiu de hibernare/memorie virtuală)
  /dev/sda3 — / (root, ext4)
  /dev/sda4 — /home (ext4, opțional separată)

lsblk → afișează structura disc-uri și partiții în formă arborescentă`
      },
      {
        title: "3. Formatare și tipuri de sisteme de fișiere",
        content: `Formatarea creează un sistem de fișiere pe o partiție (șterge toate datele!):

  mkfs.ext4 /dev/sda3         → formatare cu ext4
  mkfs.xfs /dev/sda3          → formatare cu XFS
  mkfs.btrfs /dev/sda3        → formatare cu Btrfs
  mkfs.vfat -F32 /dev/sda1    → formatare FAT32 (pentru EFI)
  mkswap /dev/sda2            → creare spațiu swap
  swapon /dev/sda2            → activare swap

Tipuri de sisteme de fișiere:

| FS | Caracteristici | Ideal pentru |
|---|---|---|
| ext4 | Journaling, stabil, standard | Instalare Linux uzuală |
| XFS | Performanță mare, fișiere mari | Servere, baze de date |
| Btrfs | Snapshot-uri, compresie, subvolume | Desktop modern, NAS |
| FAT32 | Universal, fără permisiuni | Partiție EFI, stick USB |
| exFAT | FAT îmbunătățit, fișiere > 4GB | Stick USB mare, SD card |
| NTFS | Windows native | Partiție Windows (dual-boot) |

Verificare și reparare:
  fsck /dev/sda3          → verifică și repară (partiție demontată!)
  e2fsck -f /dev/sda3     → forțat pentru ext4
  tune2fs -l /dev/sda3    → afișează parametrii ext4`
      },
      {
        title: "4. Montare și /etc/fstab",
        content: `Montarea atașează o partiție/dispozitiv la un punct de montare (un director) din ierarhia de fișiere.

Montare manuală:
  mount /dev/sda3 /mnt/punct    → montare
  mount -t ext4 /dev/sda3 /mnt  → cu tipul specificat explicit
  umount /mnt/punct              → demontare (sau umount /dev/sda3)
  umount -l /mnt/punct           → lazy unmount (demontare amânată)

/etc/fstab — definește montările automate la boot:

  # dispozitiv         punct        FS      opțiuni    dump fsck
  UUID=abc123  /        ext4    errors=remount-ro  0  1
  UUID=def456  /home    ext4    defaults           0  2
  UUID=ghi789  swap     swap    sw                 0  0
  /dev/sr0     /media   iso9660 ro,noauto          0  0

  mount -a            → montează toate intrările din fstab
  blkid /dev/sda3     → afișează UUID-ul partiției

Opțiuni mount frecvente:
  defaults    → rw, suid, dev, exec, auto, nouser, async
  ro          → read-only
  noexec      → fișierele nu pot fi executate
  nosuid      → biții SUID/SGID ignorați
  noatime     → nu actualizează atime (mai rapid)

Se preferă UUID în fstab față de /dev/sdX (numele pot schimba ordinea la boot).`
      },
      {
        title: "5. Monitorizare spațiu, LVM, RAID și backup",
        content: `Monitorizarea spațiului:
  df -h               → spațiu pe toate partițiile montate (human-readable)
  du -sh director/    → spațiu ocupat de un director
  du -h --max-depth=1 /   → top directoare de la rădăcină
  lsblk               → structura disc-uri
  ncdu                → navigator interactiv utilizare disc (trebuie instalat)

LVM (Logical Volume Manager) — un strat de abstractizare peste partiții:
• Physical Volumes (PV) — discuri sau partiții fizice: pvcreate /dev/sda3
• Volume Groups (VG) — grupuri de PV-uri: vgcreate vg0 /dev/sda3 /dev/sdb
• Logical Volumes (LV) — partiții virtuale din VG: lvcreate -L 20G -n lv_home vg0
• Avantaje: redimensionare la cald, snapshot-uri, spanning pe mai multe discuri
  lvextend -L +10G /dev/vg0/lv_home && resize2fs /dev/vg0/lv_home

RAID (Redundant Array of Independent Disks):
  RAID 0 — Striping: date distribuite pe mai multe discuri (viteză maximă, zero redundanță)
  RAID 1 — Mirroring: date duplicate pe 2+ discuri (redundanță totală, jumătate din capacitate)
  RAID 5 — Paritate distribuită: minimum 3 discuri, tolerant la pierderea unui disc
  RAID 6 — Dubla paritate: minimum 4 discuri, tolerant la pierderea a 2 discuri
  mdadm → tool pentru RAID software pe Linux

Backup cu rsync:
  rsync -av /sursă/ /destinație/            → sincronizare locală
  rsync -avz user@host:/sursă/ /local/      → sincronizare prin SSH
  rsync -av --delete /sursă/ /dest/         → șterge din dest ce nu e în sursă (mirror)`
      }
    ],
    keyTerms: ["HDD", "SSD", "NVMe", "fdisk", "gdisk", "parted", "gparted", "mkfs", "ext4", "Btrfs", "XFS", "mount", "umount", "fstab", "UUID", "df", "du", "lsblk", "LVM", "PV", "VG", "LV", "RAID", "mdadm", "rsync", "swap"]
  },
  {
    id: "11",
    num: "11",
    label: "Rețelistică și Internet",
    icon: "🌐",
    color: "#6B3010",
    summary: "Modelul TCP/IP, adresare IP, configurare interfețe, DNS, DHCP, SSH, protocoale web și utilitare de rețea.",
    sections: [
      {
        title: "1. Rețele și Internet — concepte de bază",
        content: `Internetul este ansamblul tuturor rețelelor de pe glob, interconectate între ele — o rețea de rețele.

O rețea = mulțime de dispozitive care comunică între ele, interconectate prin:
• Medii de transmisie: cablu Ethernet (UTP), fibră optică, unde radio (WiFi)
• Echipamente de rețea:
  - Hub — retransmite pe toate porturile (depășit)
  - Switch — retransmite inteligent (pe baza adreselor MAC), pentru rețele locale
  - Router — interconectează rețele diferite, rutarea pachetelor IP
  - Access Point — extinde rețeaua WiFi
  - Firewall — filtrare trafic

ISP (Internet Service Provider) — furnizorul de servicii Internet (Vodafone, Orange, RCS-RDS etc.)

Conectarea la Internet = conectarea la o rețea care este conectată (direct sau indirect) la alte rețele.

Internet of Things (IoT) — dispozitive conectate la Internet: senzori, termostate, becuri inteligente, camere, vehicule autonome. Estimare: 25+ miliarde de dispozitive IoT.`
      },
      {
        title: "2. Modelul TCP/IP și adresarea IP",
        content: `Stiva de protocoale TCP/IP (4 straturi):

| Strat | Protocoale | Funcție |
|---|---|---|
| Aplicație | HTTP, HTTPS, SSH, DNS, FTP, SMTP | Servicii utilizator |
| Transport | TCP, UDP | Segmentare, conexiune, ordine |
| Internet | IP, ICMP, ARP | Adresare și rutare |
| Acces rețea | Ethernet, WiFi (802.11) | Transmisie fizică |

TCP vs UDP:
• TCP (Transmission Control Protocol) — cu conexiune, fiabil, ordonat, control congestionare (HTTP, SSH, FTP)
• UDP (User Datagram Protocol) — fără conexiune, rapid, fără garanții (DNS, video streaming, gaming)

Adresare IPv4:
• 32 biți = 4 octeți în formă zecimală: 192.168.1.100
• Notație CIDR: 192.168.1.100/24 (masca de rețea /24 = 255.255.255.0)
• Clase de adrese private:
  10.0.0.0/8        → mari rețele enterprise
  172.16.0.0/12     → 
  192.168.0.0/16    → rețele de acasă/mici

IPv6: 128 biți, 8 grupuri de 4 cifre hexazecimale: 2001:0db8:85a3::8a2e:0370:7334/64`
      },
      {
        title: "3. Configurarea interfețelor de rețea",
        content: `Comanda ip (înlocuiește ifconfig):
  ip addr show              → afișarea interfețelor și adreselor IP
  ip addr show eth0         → o singură interfață
  ip link set eth0 up       → activarea interfeței
  ip link set eth0 down     → dezactivarea interfeței
  ip addr add 192.168.1.100/24 dev eth0  → setare adresă temporară
  ip addr del 192.168.1.100/24 dev eth0  → ștergere adresă
  ip route show             → tabela de rutare
  ip route add default via 192.168.1.1   → gateway implicit
  ip route add 10.0.0.0/8 via 192.168.1.254  → rută specifică

Manageri de rețea (configurare permanentă):
• NetworkManager — standard pe desktop-uri (Ubuntu, Fedora, etc.)
  nmcli dev status          → starea dispozitivelor
  nmcli con show            → conexiunile configurate
  nmcli dev wifi list       → rețele WiFi disponibile
  nmcli dev wifi connect SSID password PAROLA
  nmtui                     → interfață text pentru NetworkManager

• Netplan (Ubuntu 18.04+) — configurare YAML în /etc/netplan/:
  network:
    version: 2
    ethernets:
      eth0:
        dhcp4: true
  sudo netplan apply

• /etc/network/interfaces — configurare clasică Debian
• ifcfg-* files — configurare RHEL/CentOS (/etc/sysconfig/network-scripts/)`
      },
      {
        title: "4. DNS, DHCP și rezoluție de nume",
        content: `DNS (Domain Name System) — traduce nume de domenii în adrese IP:
  google.com → 142.250.185.78

Fișiere de configurare DNS:
• /etc/resolv.conf — serverele DNS utilizate:
  nameserver 8.8.8.8     → Google DNS
  nameserver 1.1.1.1     → Cloudflare DNS
  search example.com     → domeniu implicit de căutare

• /etc/hosts — mapări locale (au prioritate față de DNS):
  127.0.0.1    localhost
  192.168.1.10 server.local

Comenzile de interogare DNS:
  host google.com              → rezoluție simplă
  dig google.com               → detaliat (tip A — adrese IPv4)
  dig MX google.com            → înregistrări mail exchanger
  dig @8.8.8.8 google.com      → interogare server DNS specific
  nslookup google.com          → interactiv sau dintr-o singură comandă
  dig -x 142.250.185.78        → reverse DNS (IP → nume)

DHCP (Dynamic Host Configuration Protocol) — atribuie automat:
  IP, mască de rețea, gateway implicit, serverele DNS
  dhclient eth0    → solicită adresă DHCP pentru interfața eth0

/etc/nsswitch.conf — ordinea de rezoluție a numelor:
  hosts: files dns myhostname  → mai întâi /etc/hosts, apoi DNS`
      },
      {
        title: "5. SSH și utilitare de rețea",
        content: `SSH (Secure Shell) — conexiune securizată la distanță:
  ssh user@host                    → conectare
  ssh -p 2222 user@host            → port diferit
  ssh -X user@host                 → cu forwarding X11 (aplicații grafice la distanță)
  ssh -L 8080:localhost:80 user@host → SSH tunneling

Autentificare cu chei (mai sigură decât parola):
  ssh-keygen -t ed25519            → generare pereche de chei (ED25519 recomandat)
  ssh-keygen -t rsa -b 4096        → RSA 4096 biți (alternativă)
  Generează: ~/.ssh/id_ed25519 (privat) și ~/.ssh/id_ed25519.pub (public)
  ssh-copy-id user@host            → copierea cheii publice pe server
  ~/.ssh/authorized_keys           → cheile publice acceptate pe server
  ~/.ssh/config                    → configurare conexiuni SSH (alias, port, user)

Transfer fișiere:
  scp fișier user@host:/cale       → copiere securizată simpla
  rsync -avz fișier user@host:/cale → sincronizare eficientă prin SSH
  sftp user@host                   → transfer interactiv

Utilitare de rețea:
  ping host                        → test conectivitate (ICMP echo)
  traceroute host                  → ruta pachetelor (hop by hop)
  netstat -tulnp / ss -tulnp       → porturi deschise și conexiuni active
  wget URL                         → descărcare fișier
  curl -X GET URL                  → request HTTP/HTTPS flexibil
  curl -H 'Authorization: Bearer TOKEN' URL
  nmap -sV host                    → scanare porturi și versiuni servicii
  iptables -L / nftables            → reguli firewall
  ufw allow 22/tcp                 → firewall simplificat (Ubuntu)`
      }
    ],
    keyTerms: ["Internet", "TCP", "UDP", "IP", "DNS", "DHCP", "IPv4", "IPv6", "CIDR", "switch", "router", "SSH", "scp", "rsync", "ip", "NetworkManager", "Netplan", "ping", "traceroute", "nmap", "curl", "wget", "firewall", "iptables"]
  },
  {
    id: "12",
    num: "12",
    label: "Securitatea sistemului",
    icon: "🔒",
    color: "#8B2500",
    summary: "Triada CIA, criptare simetrică/asimetrică, funcții hash, TLS/HTTPS, autentificare cu chei SSH și bune practici de securitate.",
    sections: [
      {
        title: "1. Principii de securitate — Triada CIA",
        content: `Securitatea informatică se bazează pe 3 proprietăți fundamentale (triada CIA):

• Confidențialitate (Confidentiality) — informațiile sunt accesibile DOAR persoanelor autorizate. Mecanism: criptare.

• Integritate (Integrity) — informațiile nu sunt modificate neautorizat (nici accidental, nici cu intenție). Mecanism: hash-uri, semnături digitale.

• Disponibilitate (Availability) — sistemele sunt accesibile când sunt necesare. Mecanism: redundanță, backup-uri, protecție DDoS.

Atacator vs. Apărător:
• Atacatorul trebuie să găsească O SINGURĂ breșă (security hole)
• Apărătorul trebuie să apere TOATE posibilele breșe

Tipuri de atacatori: black-hat hackers (rău intenționați), white-hat hackers (ethical hackers — raportează vulnerabilitățile), grey-hat hackers.

Direcțiile unui atac:
1. Pierderea controlului — atacatorul controlează sistemul
2. Furtul de informații — date private, parole, cod sursă
3. Abuzul resurselor — sabotaj, DDoS, crypto-mining

Securitatea nu urmărește un sistem perfect (imposibil), ci REDUCEREA RISCURILOR.`
      },
      {
        title: "2. Criptare simetrică și asimetrică",
        content: `Criptarea transformă datele într-o formă ilizibilă (ciphertext) fără cheia de decriptare.

Criptare simetrică — aceeași cheie pentru criptare și decriptare:
• Rapidă, eficientă pentru volume mari de date
• Algoritmi: AES-128, AES-256 (standard industrie), ChaCha20, 3DES (depășit)
• Problemă: cum transmiți cheia în siguranță celuilalt?

Criptare asimetrică — pereche de chei: publică + privată:
• Cheia publică: poate fi distribuită oricui (servește la criptare și verificare semnătură)
• Cheia privată: SECRETĂ, nu se distribuie niciodată (servește la decriptare și semnare)
• Flux criptare: Alice criptează cu cheia publică a lui Bob → Bob decriptează cu cheia sa privată
• Flux semnătură: Alice semnează cu cheia sa privată → Bob verifică cu cheia publică a lui Alice
• Algoritmi: RSA (2048/4096 biți), ECC/Ed25519 (mai rapid, chei mai mici)
• Mai lentă decât cea simetrică → folosită pentru schimbul de chei și autentificare

Criptare hibridă (TLS, SSH):
1. Se negociază o cheie simetrică folosind criptare asimetrică
2. Datele efective sunt criptate cu algoritmul simetric (rapid)  
Best of both worlds: securitatea asimetrică + viteza simetrică.`
      },
      {
        title: "3. Funcții hash",
        content: `O funcție hash produce o amprentă digitală (digest) de dimensiune fixă a datelor de intrare.

Proprietăți esențiale:
• Unidirecțional — nu se poate calcula intrarea din hash
• Deterministă — aceeași intrare → același hash
• Rezistent la coliziuni — imposibil (practic) să găsești 2 intrări diferite cu același hash
• Avalanșă — o modificare minimă a intrării → hash complet diferit

Algoritmi hash:

| Algoritm | Dimensiune | Status |
|---|---|---|
| MD5 | 128 biți | DEPRECAT, vulnerabil la coliziuni |
| SHA-1 | 160 biți | DEPRECAT, nu mai recomandat |
| SHA-256 | 256 biți | Standard recomandat |
| SHA-512 | 512 biți | Standard recomandat |
| bcrypt | variabil | Pentru parole (slow by design) |
| Argon2 | variabil | Câștigătorul PHC, recomandat pentru parole |

Funcțiile de hash pentru parole (bcrypt, Argon2) sunt intenționat LENTE pentru a face atacurile brute-force impractice.

Utilizare practică:
  sha256sum fișier.iso      → verificarea integrității unui fișier
  echo 'text' | sha256sum   → hash al unui șir de caractere
  openssl dgst -sha256 fișier`
      },
      {
        title: "4. TLS/HTTPS și certificate digitale",
        content: `TLS (Transport Layer Security) — protocolul care criptează comunicația între client și server.

HTTPS = HTTP + TLS. Asigură:
• Confidențialitate — datele sunt criptate
• Autentificare — serverul este cine pretinde că este (certificat)
• Integritate — datele nu sunt modificate în tranzit

Certificate X.509:
• Conțin: cheia publică + identitatea serverului (domeniu) + perioada de valabilitate
• Semnate digital de o CA (Certificate Authority) de încredere
• CA-uri root: DigiCert, Let's Encrypt, Comodo, GlobalSign

Lanțul de încredere: Browser → CA root (preinstalat în OS/browser) → CA intermediară → Certificat serverului

Let's Encrypt — autoritate de certificare gratuită, automată:
  apt install certbot
  certbot --nginx -d example.com    → obținere și configurare automată
  Reînnoire automată la 90 de zile

OpenSSL — tool CLI pentru criptografie:
  openssl s_client -connect google.com:443    → inspecta certificatul TLS
  openssl x509 -in cert.pem -text            → detalii certificat
  openssl genrsa -out privkey.pem 4096       → generare cheie RSA
  openssl req -new -key privkey.pem -out req.csr  → CSR (Certificate Signing Request)`
      },
      {
        title: "5. SSH cu chei publice și bune practici de securitate",
        content: `Autentificarea SSH cu chei publice — mult mai sigură decât parola:

Flux complet:
1. ssh-keygen -t ed25519 → generează:
   ~/.ssh/id_ed25519       (cheia PRIVATĂ — SECRETĂ!)
   ~/.ssh/id_ed25519.pub   (cheia publică — se distribuie)
2. ssh-copy-id user@server → copiază cheia publică în ~/.ssh/authorized_keys pe server
3. La conectare: clientul SSH dovedește că deține cheia privată (fără a o transmite)
4. Serverul verifică folosind cheia publică → acces acordat

Cheia PRIVATĂ NU se partajează NICIODATĂ!
Parolă pe cheie (passphrase) — adaugă un nivel extra de protecție.

Configurare SSH sigură (/etc/ssh/sshd_config):
  PermitRootLogin no          → dezactivare login root direct
  PasswordAuthentication no   → dezactivare autentificare cu parolă
  PubkeyAuthentication yes    → activare autentificare cu chei
  Port 2222                   → schimbarea portului implicit (security through obscurity)
  AllowUsers student admin    → lista utilizatorilor permisi

Bune practici generale de securitate:
• Principiul least privilege — acordați minimul de drepturi necesare
• Actualizări regulate — patch-uri de securitate
  apt update && apt upgrade -y
• fail2ban — banare automată IP după N eșecuri de autentificare
• UFW (Uncomplicated Firewall) — firewall simplificat:
  ufw allow 22/tcp, ufw allow 80/tcp, ufw enable
• Log-uri pentru auditare: /var/log/auth.log, journalctl -u ssh`
      }
    ],
    keyTerms: ["CIA", "confidențialitate", "integritate", "disponibilitate", "criptare simetrică", "criptare asimetrică", "AES", "RSA", "Ed25519", "hash", "SHA-256", "bcrypt", "TLS", "HTTPS", "certificat", "CA", "Let's Encrypt", "SSH", "cheie publică", "cheie privată", "fail2ban", "firewall", "openssl"]
  },
  {
    id: "13",
    num: "13",
    label: "Automatizarea sarcinilor",
    icon: "🤖",
    color: "#7A3500",
    summary: "Shell scripting Bash: variabile, structuri condiționale, bucle, funcții, case, cron jobs, systemd timers și automatizare avansată.",
    sections: [
      {
        title: "1. Introducere în scripting și noțiuni de bază",
        content: `Automatizarea înseamnă executarea acțiunilor fără intervenția unei persoane. Scriptingul = automatizare prin comenzi scrise într-un fișier (script).

Diferența script vs. program:
• Un script este interpretat direct de un shell sau interpretor (bash, python)
• Un program este compilat în cod mașină executabil direct
• Diferența devine neclară modern (Python e interpretate dar extrem de complex)

Creearea și rularea unui script Bash:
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
  echo \"Salut, $NUME! Ai $VARSTA ani.\"
  read -p 'Introdu numele: ' INPUT    → citire input de la utilizator
  readonly PI=3.14         → variabilă constantă

Argumentele scriptului:
  $0 = numele scriptului, $1 $2 ... = argumentele poziționale
  $@ = toate argumentele, $# = numărul de argumente
  $? = codul de ieșire al ultimei comenzi (0=succes)`
      },
      {
        title: "2. Structuri condiționale",
        content: `if-elif-else:
  if [ condiție ]; then
    comenzi
  elif [ altă_condiție ]; then
    comenzi
  else
    comenzi
  fi

Operatori de test cu [ ]:
  Numeric: -eq (=), -ne (≠), -lt (<), -gt (>), -le (≤), -ge (≥)
  String: = (egal), != (diferit), -z (șir gol), -n (șir nevid)
  Fișiere: -f (fișier există), -d (director există), -r (citibil), -w (scriibil), -x (executabil), -s (nenull)
  Combinator: ! (NOT), -a (AND), -o (OR)

Exemplu:
  if [ -f \"$FISIER\" ]; then
    echo \"Fișierul există\"
  elif [ -d \"$FISIER\" ]; then
    echo \"E un director\"
  else
    echo \"Nu există\"
  fi

[[ ]] — varianta extinsă (mai sigură, suportă regex):
  if [[ $VARSTA -gt 18 && $TARA == 'RO' ]]; then
    echo \"Adult din România\"
  fi
  if [[ $EMAIL =~ ^[a-z]+@[a-z]+\\.[a-z]+$ ]]; then
    echo \"Email valid\"
  fi

(( )) — pentru expresii aritmetice:
  if (( VARSTA > 18 )); then echo 'Major'; fi`
      },
      {
        title: "3. Bucle",
        content: `for — iterare peste o listă sau un interval:
  for i in 1 2 3 4 5; do echo $i; done
  for i in {1..10}; do echo $i; done
  for i in {0..20..2}; do echo $i; done    → pas de 2
  for fișier in *.txt; do cat \"$fișier\"; done
  for ((i=0; i<10; i++)); do echo $i; done  → stil C

while — repetare cât timp condiția e adevărată:
  while [ $CONTOR -lt 10 ]; do
    echo $CONTOR
    CONTOR=$((CONTOR + 1))
  done

  # Citire linie cu linie dintr-un fișier:
  while IFS= read -r linie; do
    echo \"Linie: $linie\"
  done < fișier.txt

until — repetare cât timp condiția e FALSĂ:
  until [ $CONTOR -ge 10 ]; do
    echo $CONTOR
    CONTOR=$((CONTOR+1))
  done

break și continue:
  break        → ieșire imediată din buclă
  continue     → sare la iterația următoare
  break 2      → ieșire din 2 bucle imbricate

Bucle utile:
  # Procesare output comandă linie cu linie:
  ps aux | while read linie; do echo \"Proces: $linie\"; done`
      },
      {
        title: "4. Funcții și case",
        content: `Funcții — blocuri de cod reutilizabile:
  function salut() {
    echo \"Salut, $1!\"
  }
  # sau echivalent:
  salut() {
    local VAR_LOCALA='valoare'    # local = vizibilă doar în funcție
    echo \"Parametru: $1\"
    return 0                      # returnează codul de ieșire
  }

  salut 'Ana'     → apel funcție

Returnarea valorilor (prin echo + substituție de comandă):
  obtine_data() {
    echo $(date +%Y-%m-%d)
  }
  DATA=$(obtine_data)
  echo \"Data: $DATA\"

case — switch echivalent:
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

Script complet cu funcții:
  #!/bin/bash
  set -euo pipefail    # oprire la erori, variabile nedefinite, erori pipe
  
  verificare_root() {
    if [[ $EUID -ne 0 ]]; then
      echo 'Scriptul trebuie rulat ca root!' >&2
      exit 1
    fi
  }
  verificare_root`
      },
      {
        title: "5. cron, at și automatizare avansată",
        content: `cron — planificator de task-uri periodice:
  crontab -e    → editează cron jobs ale utilizatorului curent
  crontab -l    → listează cron jobs
  crontab -r    → șterge toate cron jobs

Formatul crontab:
  # Minute  Oră  ZiLună  Lună  ZiSăptămână  Comandă
    0       2    *       *     0            /backup.sh     → duminică la 2:00
    */15    *    *       *     *            /check.sh      → la fiecare 15 minute
    0       9    1       *     *            /raport.sh     → în prima zi a lunii la 9:00
    30      8    *       *     1-5          /reminder.sh   → luni-vineri la 8:30
    @reboot                                /startup.sh    → la fiecare boot
    @daily                                 /cleanup.sh    → o dată pe zi

/etc/cron.d/ — cron jobs sistem. /etc/cron.daily/, /etc/cron.hourly/ etc.

at — execuție unică la o oră specificată:
  at 14:30                → program un job la 14:30 (introduci comenzile, Ctrl+D la final)
  at now + 2 hours        → peste 2 ore
  atq                     → listează job-urile planificate
  atrm JOB_NR             → șterge un job

systemd timers — alternativă robustă la cron:
  Creat un fișier .service + un fișier .timer corespunzător.
  Avantaje față de cron: log-uri în journald, dependențe, retry la eșec.

Automatizare avansată:
• ansible — automatizare infrastructură prin YAML playbooks
• puppet/chef — configuration management
• expect — automatizare sesiuni interactive (SSH, ftp)
• supervisor — monitorizare și restart automat procese
• GNU parallel — execuție paralelă eficientă
  parallel cmd ::: arg1 arg2 arg3`
      }
    ],
    keyTerms: ["script", "shebang", "bash", "variabilă", "if", "elif", "else", "for", "while", "until", "break", "continue", "funcție", "case", "cron", "crontab", "at", "systemd timer", "$?", "$1", "$@", "$#", "chmod +x", "set -e", "local", "readonly"]
  },
  {
    id: "14",
    num: "14",
    label: "Mașini virtuale",
    icon: "🖥️",
    color: "#8B3C00",
    summary: "Virtualizare, tipuri de hipervizori, VirtualBox, KVM/QEMU, containere Docker/LXC, snapshot-uri și moduri de rețea virtuală.",
    sections: [
      {
        title: "1. Concepte de virtualizare",
        content: `Virtualizarea permite rularea mai multor sisteme de operare simultan pe același sistem hardware prin crearea unei abstractizări a hardware-ului.

Cuvinte cheie:
• Sistem gazdă (host / mașina fizică) — SO instalat direct pe hardware
• Sistem oaspete (guest / mașina virtuală) — SO care rulează în cadrul gazdei
• Hipervizor (Hypervisor / VMM — Virtual Machine Monitor) — componenta care gestionează virtualizarea

Cazuri de utilizare pentru virtualizare:
• Compatibilitate — rularea aplicațiilor care funcționează doar pe un anumit SO
• Securitate — izolarea aplicațiilor suspecte (sandbox)
• Consolidarea resurselor serverelor — mai multe VM-uri pe un singur server fizic
• Mentenanță — migrare VM fără întreruperea serviciilor
• Testare și dezvoltare — medii izolate de test
• Educație — mașini virtuale de laborator

Virtualizare nativă (hardware-assisted):
• Procesoarele moderne includ instrucțiuni speciale: VT-x (Intel) / AMD-V (SVM — AMD)
• Fără aceste extensii activate în BIOS/UEFI, virtualizarea este imposibilă sau extrem de lentă
• Verificare: egrep -c '(vmx|svm)' /proc/cpuinfo (0 = nu suportă, >0 = suportă)`
      },
      {
        title: "2. Tipuri de hipervizori",
        content: `Hipervizor tip 1 (bare-metal) — rulează DIRECT pe hardware, fără un SO gazdă intermediar:
• Cel mai performant (acces direct la hardware)
• Folosit în data center-e și medii enterprise
• Exemple:
  - VMware ESXi/vSphere
  - Microsoft Hyper-V (și pe Windows Server ca rol)
  - KVM (Kernel-based Virtual Machine) — integrat în kernel-ul Linux
  - Xen — folosit de Amazon AWS (Xen) și platforme cloud

Hipervizor tip 2 — rulează ca aplicație DEASUPRA unui SO gazdă:
• Mai ușor de instalat și configurat
• Performanță ceva mai mică (overhead suplimentar al SO gazdei)
• Folosit pe desktop-uri pentru uz personal/educație
• Exemple:
  - VirtualBox (Oracle) — gratuit, cross-platform (Linux, Windows, macOS)
  - VMware Workstation (Windows/Linux) / VMware Fusion (macOS)
  - QEMU — emulator + virtualizator, poate emula arhitecturi diferite (ARM pe x86)
  - Parallels Desktop (macOS)

KVM + QEMU: în Linux, KVM (tip 1, integrat în kernel) și QEMU (tip 2, user-space) lucrează împreună prin libvirt/virt-manager pentru performanță apropiată de nativă.`
      },
      {
        title: "3. VirtualBox și gestionarea VM-urilor",
        content: `VirtualBox — hipervizor gratuit, cross-platform, ideal pentru educație:

Crearea unei VM:
1. New → Nume, tip SO (Linux/Windows), versiune
2. Alocare RAM (ex: 2048 MB)
3. Creare disc virtual (.vdi, .vmdk, .vhd) — dinamic sau fix
4. Setări: procesoare, video, rețea, audio, USB
5. Montare ISO → pornire VM → instalare SO

Guest Additions — drivere suplimentare pentru integrare mai bună:
• Rezoluție automată, clipboard partajat, foldere partajate, mouse integrat
  Devices → Insert Guest Additions CD Image → montare și instalare

Snapshot-uri — stări salvate ale VM la un moment dat:
• Permit revenire rapidă la o stare anterioară
• Util înainte de operații riscante (instalare software, modificări sistem)
• Machine → Take Snapshot sau VBoxManage snapshot VM_name take \"Snapname\"

Gestionare prin CLI cu VBoxManage:
  VBoxManage list vms                  → listare VM-uri
  VBoxManage startvm 'Ubuntu' --type headless    → pornire fără GUI
  VBoxManage controlvm 'Ubuntu' poweroff         → oprire
  VBoxManage snapshot 'Ubuntu' take 'clean'      → snapshot
  VBoxManage snapshot 'Ubuntu' restore 'clean'   → restaurare`
      },
      {
        title: "4. KVM/QEMU și moduri de rețea virtuală",
        content: `KVM (Kernel-based Virtual Machine) — virtualizare nativă Linux:
  egrep -c '(vmx|svm)' /proc/cpuinfo    → verificare suport hardware
  apt install qemu-kvm libvirt-daemon virt-manager
  systemctl enable --now libvirtd

Gestionare cu virsh (CLI libvirt):
  virsh list --all             → listare VM-uri
  virsh start ubuntu20         → pornire VM
  virsh shutdown ubuntu20      → oprire elegantă
  virsh snapshot-create-as ubuntu20 snap1    → snapshot
  virsh console ubuntu20       → consolă text

virt-manager — interfață grafică pentru KVM:
  virt-manager    → deschide GUI pentru gestionare VM-uri KVM

Moduri de rețea virtuală:

| Mod | Descriere | Cazuri de utilizare |
|---|---|---|
| NAT | VM accesează Internetul prin IP-ul gazdei | Cel mai simplu, acces la Internet |
| Bridge | VM primește IP propriu din rețeaua fizică | VM accesibil din rețeaua locală |
| Host-only | VM comunică DOAR cu gazda | Medii izolate, laborator |
| Internal | VM-urile comunică între ele, izolat | Rețele interne de test |
| NAT Network | Mai multe VM partajează un NAT | Rețea internă cu Internet |

QEMU fără KVM — emulare software (poate emula arhitecturi diferite):
  qemu-system-arm -M raspi3 -kernel kernel8.img    → emulare Raspberry Pi`
      },
      {
        title: "5. Containere Docker și LXC",
        content: `Containerele sunt o alternativă mai ușoară față de VM-uri: partajează kernelul gazdei, dar izolează procesele, sistemul de fișiere și rețeaua.

Comparație VM vs. Container:
| Aspect | VM | Container |
|---|---|---|
| Kernel | Propriul kernel | Kernelul gazdei |
| Greutate | Sute MB - GB | MB - zeci MB |
| Pornire | Minute | Secunde |
| Izolare | Completă | Parțial |
| Overhead | Mare | Mic |

Docker — cel mai popular sistem de containere:
  docker run ubuntu:20.04         → pornire container interactiv
  docker run -d nginx             → în background (detached)
  docker ps                       → containere active
  docker ps -a                    → toate containerele
  docker stop container_id
  docker rm container_id
  docker images                   → imaginile locale
  docker pull ubuntu:22.04        → descărcare imagine
  docker build -t myapp .         → construire imagine din Dockerfile

Dockerfile (definește imaginea):
  FROM ubuntu:22.04
  RUN apt-get update && apt-get install -y python3
  COPY app.py /app/
  CMD ['python3', '/app/app.py']

Volume-uri (persistența datelor):
  docker run -v /host/data:/container/data ubuntu

Docker Compose (multi-container):
  docker compose up -d      → pornire servicii din docker-compose.yml
  docker compose down        → oprire

LXC/LXD — containere Linux mai apropiate de VM-uri complete (sistem întreg, nu o singură aplicație).`
      }
    ],
    keyTerms: ["virtualizare", "hipervizor", "VirtualBox", "KVM", "QEMU", "VMware", "Xen", "mașină virtuală", "guest", "host", "snapshot", "NAT", "bridge", "Docker", "container", "Dockerfile", "docker-compose", "LXC", "libvirt", "virsh", "virt-manager", "VT-x", "AMD-V"]
  },
  {
    id: "15",
    num: "15",
    label: "Sisteme încorporate",
    icon: "📱",
    color: "#7A2E00",
    summary: "Microcontrolere și calculatoare integrate, Raspberry Pi, Arduino, ESP32, GPIO, protocoale de comunicație și IoT.",
    sections: [
      {
        title: "1. Sisteme încorporate și IoT",
        content: `Un sistem încorporat (embedded system) este un sistem de calcul care controlează un proces specific. Spre deosebire de calculatoarele clasice, nu sunt proiectate pentru uz general (nu au monitor și tastatură), ci pentru o sarcină bine definită.

Exemple de sisteme încorporate:
• Termostat inteligent (Nest)
• Aspirator autonom (Roomba)
• Brățară fitness (Fitbit)
• Senzori industriali
• Controlul unui braț robotic
• Sistemul de frânare ABS al unui automobil
• POS (casă de marcat)

IoT (Internet of Things) — sistemul de obiecte/dispozitive/mașini interconectate și conectate la Internet:
• World Economic Forum estimează 25+ miliarde de dispozitive IoT în 2021
• Permite colectarea de date din mediu, monitorizare de la distanță, actualizări OTA

Caracteristici ale sistemelor embedded:
• Consum mic de energie (funcționare pe baterie luni/ani)
• Resurse limitate (procesor lent, memorie puțină)
• Funcționare continuă (24/7) în condiții dificile
• Arhitecturi diverse: ARM, MIPS, AVR, Xtensa
• Cross-compiling — codul se compilează pe un PC, se rulează pe dispozitivul embedded`
      },
      {
        title: "2. Microcontrolere vs. Calculatoare integrate",
        content: `Microcontroler — un singur cip care integrează CPU + memorie RAM + memorie Flash + periferice (GPIO, ADC, UART, SPI, I2C) pe același die:
• Conceput pentru controlul unui singur task sau set mic de task-uri
• Consum extrem de mic (miliamperi)
• Fără sistem de operare clasic (sau RTOS)
• Exemple: ATmega328P (Arduino Uno), STM32, PIC, AVR

Calculator integrat (Single-Board Computer — SBC) — un calculator complet pe o singură placă:
• CPU mai puternic, RAM separată, stocare eMMC sau microSD
• Rulează un sistem de operare complet (Linux)
• Mai consum decât microcontrolerele, dar mult mai puternic
• Exemple:
  - Raspberry Pi 4B — ARM Cortex-A72, 1-8GB RAM, Ethernet, USB3, WiFi, Bluetooth
  - BeagleBone Black — ARM Cortex-A8
  - NVIDIA Jetson Nano — GPU integrat pentru AI/ML
  - Orange Pi, Rock Pi — alternative mai ieftine la Raspberry Pi

Alegere microcontroler vs. SBC:
• Microcontroler — senzor simplu, LED, control motor, baterie, cost sub 5$
• SBC — procesare video, server web local, interfață grafică, conexiune complexă la Internet`
      },
      {
        title: "3. Arduino și ESP32",
        content: `Arduino — platforma open-source de microcontrolere (hardware + software):
• Microcontroler: ATmega328P (Arduino Uno), ATmega2560 (Arduino Mega)
• Limbaj: C++ cu biblioteca Arduino
• IDE: Arduino IDE (desktop) sau Arduino Cloud
• Alimentare: 5V USB sau baterie
• Caracterstici: 14 pini digitali I/O, 6 pini analogici, 32KB Flash, 2KB RAM
• Ecosistem vast: shields (extensii hardware), biblioteci pentru senzori, motoare etc.

Variante Arduino populare:
  Arduino Uno     → standard, pentru începători
  Arduino Nano    → compact, breadboard-friendly
  Arduino Mega    → mai mulți pini, mai multă memorie
  Arduino MKR     → modern, WiFi opțional

ESP32 (Espressif) — microcontroler cu WiFi + Bluetooth integrat:
• CPU dual-core Xtensa LX6 la 240MHz
• 520KB RAM, Flash externă (4MB+)
• WiFi 802.11 b/g/n și Bluetooth 4.2/BLE integrat
• 34 pini GPIO, ADC, DAC, I2C, SPI, UART, PWM, touch sensors
• Compatibil cu Arduino IDE și MicroPython
• Consum: poate intra în deep sleep (10μA) pentru economie de energie
• Prețul: ~3-5$

ESP8266 — predecesorul ESP32, mai simplu, WiFi fără Bluetooth, ~1-2$`
      },
      {
        title: "4. Raspberry Pi și GPIO",
        content: `Raspberry Pi — calculatorul integrat educațional cel mai popular:
• Procesor: ARM Cortex-A (quad-core la 1.5-1.8GHz)
• RAM: 1GB, 2GB, 4GB sau 8GB LPDDR4
• Stocare: microSD card (sau M.2 NVMe pe Pi 5)
• Conectivitate: Ethernet, WiFi 5GHz, Bluetooth 5.0, USB3, HDMI, Camera CSI, Display DSI
• SO: Raspberry Pi OS (Debian-based), Ubuntu, Kali, Manjaro ARM

GPIO (General Purpose Input/Output):
• 40 pini disponibili pe Raspberry Pi
• Pini digitali — ieșire (HIGH/LOW = 3.3V/0V) sau intrare (citire senzori)
• Protocoale integrate: I2C, SPI, UART, 1-Wire, PWM
• Tensiune GPIO: 3.3V (atenție, nu 5V — poate deteriora!)

Programarea GPIO în Python (biblioteca RPi.GPIO sau gpiozero):
  import RPi.GPIO as GPIO
  GPIO.setmode(GPIO.BCM)
  GPIO.setup(18, GPIO.OUT)
  GPIO.output(18, GPIO.HIGH)    # aprinde LED
  
  # Cu gpiozero (mai simplu):
  from gpiozero import LED
  led = LED(18)
  led.on()

HAT-uri (Hardware Attached on Top) — extensii oficiale pentru Raspberry Pi:
  Sense HAT (senzori + LED matrix), Camera Module, Display oficial etc.

Raspberry Pi Zero 2W — versiune ultra-compactă ($15), perfect pentru IoT`
      },
      {
        title: "5. Protocoale de comunicație și RTOS",
        content: `Protocoale seriale pentru comunicarea cu senzori și periferice:

| Protocol | Pini | Viteza | Distanță | Caracteristici |
|---|---|---|---|---|
| UART/Serial | TX, RX | 9.6-115.2kbps | scurtă | Simplu, debug, GPS |
| I2C | SDA, SCL | 100kbps-1Mbps | scurtă | Multi-dispozitiv pe 2 fire |
| SPI | MOSI,MISO,CLK,CS | 1-70Mbps | scurtă | Rapid, display-uri, SD card |
| 1-Wire | DATA | ~16kbps | medie | Senzori temperatură (DS18B20) |
| PWM | - | variabilă | - | Control servomotoare, intensitate LED |

Protocoale wireless:
• WiFi (802.11) — acces la Internet (ESP32, Raspberry Pi)
• Bluetooth/BLE — comunicare cu dispozitive mobile, distanță mică
• LoRa/LoRaWAN — raza lungă (km), consum mic, ideal IoT rural
• Zigbee — mesh network, consum mic, automatizare casă
• NRF24L01 — radio 2.4GHz, distanță medie, ieftin

Protocoale IoT (nivel aplicație):
• MQTT (Message Queuing Telemetry Transport) — protocol lightweight publish/subscribe, ideal IoT
  Broker popular: Mosquitto. Client Python: paho-mqtt
• HTTP/REST — standard web, dar mai greu pentru embedded
• CoAP — HTTP simplificat pentru constrained devices

RTOS (Real-Time Operating System):
• FreeRTOS — cel mai popular pentru microcontrolere (ESP32 îl folosește implicit)
• Zephyr RTOS — modern, suportat de Linux Foundation
• RTOS garantează că task-urile se execută în timpi deterministici (critici în sisteme de control)

Cross-compiling:
  arm-linux-gnueabihf-gcc -o program program.c    → compilare pe PC pentru ARM`
      }
    ],
    keyTerms: ["sistem încorporat", "embedded", "IoT", "microcontroler", "SBC", "Arduino", "ESP32", "Raspberry Pi", "GPIO", "I2C", "SPI", "UART", "PWM", "LoRa", "MQTT", "Bluetooth", "WiFi", "RTOS", "FreeRTOS", "cross-compiling", "ATmega", "ARM", "Zephyr"]
  }
];
