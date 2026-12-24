const e=`---
titlu: Interfața cu utilizatorul
rezumat: Shell grafic (GUI) vs. shell text (CLI), medii desktop în Linux, sistemul de ferestre X/Wayland.
termeni: shell | GUI | CLI | WIMP | GNOME | KDE | XFCE | mediu desktop | X11 | Wayland | manager de ferestre | prompt | workspace | UX | emulator de terminal
---

## 1. Shell-ul — interfața cu SO

Shell-ul este aplicația sistemului de operare care oferă interfața de lucru utilizatorului. Prin interacțiunea cu shell-ul utilizatorul poate lansa aplicații, gestiona fișiere, controla procesele.

Două tipuri principale:
• Shell grafic (GUI — Graphical User Interface) — interfață bazată pe elemente WIMP (Window, Icon, Menu, Pointer); intuitiv, ușor de utilizat
• Shell text/linie de comandă (CLI — Command Line Interface) — utilizatorul introduce comenzi la un prompt text; mai greu de învățat, dar mai puternic și permite automatizarea prin scripturi

Exemple CLI: shell Linux (Bash, Zsh), PowerShell (Windows), Python shell, MATLAB prompt.

### Trei lucruri care se confundă

Fereastra neagră în care scrii comenzi e făcută din trei piese diferite:
• Emulatorul de terminal (GNOME Terminal, Konsole) desenează fereastra, literele și culorile și trimite tastele mai departe. Nu înțelege comenzile.
• Shell-ul (Bash, Zsh) e programul care rulează în ea: afișează promptul, citește linia, o interpretează și pornește comenzi.
• Comenzile (ls, grep) sunt programe separate, pornite de shell.

Când o comandă „nu merge”, întreabă-te care dintre ele a răspuns. \`bash: lss: command not found\` vine de la shell, care n-a găsit programul. \`ls: cannot access 'x': No such file or directory\` vine de la ls, deci shell-ul și-a făcut treaba, iar problema e argumentul.

### Cum se citește promptul

~~~terminal
student@uso:~/Documente$ whoami
student
student@uso:~/Documente$ sudo -i
root@uso:~# whoami
root
~~~

În ordine: utilizatorul, numele calculatorului, directorul curent (\`~\` e directorul home) și un semn care spune ce drepturi ai: \`$\` pentru un utilizator obișnuit, \`#\` pentru root. În documentații, o comandă precedată de \`$\` se dă ca utilizator normal, iar una precedată de \`#\`, ca root. Semnul nu se copiază odată cu comanda.

### Consolele text

Pe lângă interfața grafică, Linux ține pornite câteva console text. Ctrl+Alt+F3 deschide una, unde te autentifici cu utilizator și parolă. În Ubuntu 18.04 sesiunea grafică stă de obicei pe Ctrl+Alt+F2, iar ecranul de autentificare pe Ctrl+Alt+F1. Când interfața grafică s-a blocat, aici te poți autentifica și poți opri programul vinovat (capitolul 4). Într-o mașină virtuală combinația e prinsă de sistemul gazdă; în VirtualBox se trimite cu tasta Host, de exemplu Host+F3.

## 2. Interfața grafică (GUI)

Interfața grafică este universală pe dispozitivele mobile și predominantă pe desktop. Se bazează pe elemente WIMP:
• Window — ferestre care conțin aplicații
• Icon — pictograme pentru lansarea aplicațiilor
• Menu — meniuri pentru acțiuni
• Pointer — cursorul controlat cu mouse-ul, touchpad-ul sau degetul (touchscreen)

Interfețe native vs. interfețe web:
• Aplicații native — rulează standalone pe sistemul de calcul (ex: VLC, LibreOffice)
• Aplicații web (WebUI) — rulează în browser (ex: Google Docs, Gmail); tendința actuală este migrarea spre web pentru portabilitate mai mare

UX (User Experience) este esențial: o interfață trebuie să fie intuitivă și ușor de folosit. Organizațiile publică ghiduri: GNOME HIG, Apple HIG, Android Design Guidelines, Microsoft UI Principles.

### Când e mai bună linia de comandă

GUI-ul arată ce se poate face, deci e bun când explorezi sau când lucrezi cu imagini. Linia de comandă câștigă în patru situații: operații repetate, lucrul pe un server fără ecran, pași care trebuie notați exact pentru altcineva și combinarea mai multor programe.

Un exemplu: redenumirea a 300 de poze, din \`IMG_0001.jpg\` în \`vacanta_0001.jpg\`. În managerul de fișiere înseamnă 300 de redenumiri sau căutarea unui program special. În Bash e o linie (explicată în [13.3] și [7.5]):
~~~bash
for f in IMG_*.jpg; do mv -- "$f" "vacanta_\${f#IMG_}"; done
~~~

Cele două se completează: xdg-open deschide un fișier din terminal cu aplicația grafică potrivită, iar din managerul de fișiere se poate deschide un terminal în directorul curent.
  xdg-open raport.pdf  → deschide PDF-ul în cititorul implicit
  xdg-open .           → deschide directorul curent în managerul de fișiere

## 3. Medii desktop în Linux (Desktop Environments)

Un mediu desktop (Desktop Environment) este suita de componente software care oferă interfața grafică. Include: shell grafic, aplicații de bază, manager de fișiere, emulator de terminal, configurări specifice.

Exemple de medii desktop Linux:
• GNOME — modern, clean, implicit pe Ubuntu și Fedora
• KDE Plasma — puternic, foarte personalizabil, similar Windows
• XFCE — ușor, consum redus de resurse
• MATE — clasic, fork al GNOME 2
• Cinnamon — intuitiv, implicit pe Linux Mint
• Budgie — modern, simplu

Alegerea depinde de: consumul de resurse, posibilitățile de personalizare și preferința utilizatorului.

### Mediul desktop e un pachet, nu sistemul

Pe aceeași distribuție pot sta mai multe medii desktop. Le instalezi ca pe orice pachet și îl alegi pe cel dorit la autentificare, din rotița de lângă butonul de intrare:
  sudo apt install xubuntu-desktop  → adaugă XFCE pe un Ubuntu cu GNOME
  echo $XDG_CURRENT_DESKTOP         → mediul în care ești acum

Instalarea a două medii complete aduce și două seturi de aplicații (două editoare, două manageri de fișiere). Dacă doar vrei să vezi cum arată altul, o mașină virtuală e mai curată.

Pe servere mediul desktop lipsește de obicei cu totul: consumă memorie, aduce pachete care trebuie actualizate și nu se uită nimeni la ecran. Administrarea se face prin SSH ([11.5]).

### Ce alegi pe un calculator slab

Diferența de consum se simte sub 4 GB de RAM. XFCE sau LXQt lasă mai mult loc aplicațiilor, dar un browser cu câteva pagini deschise ocupă oricum mai mult decât orice mediu desktop. Verifică cu \`free -h\` înainte și după pornirea browserului ca să vezi cine consumă de fapt.

## 4. Sistemul de ferestre (X și Wayland)

Sistemul de ferestre gestionează redarea elementelor grafice și interacțiunea cu utilizatorul. Este compus din:
• Server de ferestre (display server) — gestionează afișarea și input-ul (X Server, Weston)
• Manager de ferestre (window manager) — poziționarea ferestrelor pe ecran (Mutter, KWin, Openbox)
• Widget toolkit — biblioteci pentru elementele grafice (GTK, Qt)

Două sisteme principale în Linux:
• X Window System (X11, X.Org) — tradițional, stabil, suportă redare grafică la distanță prin rețea
• Wayland/Weston — modern, mai simplu, mai sigur, dar nu suportă nativ redarea la distanță

Manageri de ferestre de tip tiling (ferestrele nu se suprapun, ocupă spații fixe): i3, awesome, bspwm — preferați de utilizatorii avansați pentru eficiență.

### Ce se întâmplă la un clic

În X11, serverul primește clicul de la kernel, află a cui e fereastra de sub cursor și trimite evenimentul aplicației. Aplicația, folosind GTK sau Qt, redesenează butonul apăsat și cere afișarea. Managerul de ferestre se ocupă doar de rame, poziție și suprapunere.

În Wayland, serverul și managerul de ferestre sunt același program, numit compositor (Mutter la GNOME, KWin la KDE). Fiecare aplicație desenează în propria zonă de memorie și nu vede ferestrele celorlalte. De aici vin și siguranța, și neplăcerile: în X11 orice aplicație poate citi tastele apăsate în alta, în Wayland nu, deci programele de captură de ecran sau de scurtături globale au trebuit rescrise.

Ce folosești acum:
~~~terminal
$ echo $XDG_SESSION_TYPE
x11
~~~

Valori posibile: \`x11\`, \`wayland\` sau \`tty\` (consolă text, fără sistem de ferestre). Ubuntu 18.04 folosește implicit X11, versiunile de la 22.04 încolo folosesc implicit Wayland pe majoritatea calculatoarelor. Aplicațiile vechi merg și sub Wayland, prin XWayland.

O consecință practică a X11: poți porni un program pe un server și să-i vezi fereastra la tine, cu \`ssh -X student@server\`, dacă serverul permite.

## 5. Scurtături și configurare în mediul grafic

Scurtături frecvente în Ubuntu 18.04 (mașina virtuală de suport):

| Scurtătură | Efect |
|---|---|
| Alt+F2 | Application launcher (pornire rapidă aplicație) |
| Alt+Ctrl+T | Deschidere terminal |
| Ctrl+N | Fereastră nouă a aplicației curente |
| Ctrl+T | Tab nou (browser, terminal) |
| Ctrl+W | Închide tab/fereastră |
| Alt+Tab | Comutare între ferestre |
| Alt+F4 | Închide fereastra curentă |
| Super+L | Lock screen |
| Alt+Ctrl+săgeți | Navigare între workspace-uri |

Configurare: System Settings → Devices → Keyboard pentru scurtături. gnome-control-center pentru setări generale. dconf-editor pentru opțiuni avansate.

Scurtături de desktop (fișiere .desktop): se creează cu gnome-desktop-item-edit ~/Desktop/Aplicatie.desktop

În Ubuntu 18.04 ecranul se blochează cu Super+L (Super e tasta cu sigla Windows). Alt+Ctrl+L era combinația din Unity, interfața versiunilor mai vechi de Ubuntu, și din alte medii desktop; o poți seta tu la Settings → Devices → Keyboard.

### Scurtăturile din terminal sunt altele

În terminal, Ctrl+C oprește programul, deci nu poate fi și „copiază”. Terminalul grafic adaugă Shift:

| În restul aplicațiilor | În terminal |
|---|---|
| Ctrl+C (copiere) | Ctrl+Shift+C |
| Ctrl+V (lipire) | Ctrl+Shift+V |
| Ctrl+T (tab nou) | Ctrl+Shift+T |
| Ctrl+W (închide tab) | Ctrl+Shift+W |
| Ctrl+F (căutare) | Ctrl+Shift+F |

Scurtăturile Bash pentru editarea liniei de comandă sunt în [7.2].

Dacă terminalul pare înghețat după ce ai apăsat Ctrl+S din obișnuința de a salva, nu e blocat: Ctrl+S oprește afișarea, Ctrl+Q o reia.

### Cum arată un fișier .desktop

Comanda \`gnome-desktop-item-edit\` a dispărut din versiunile noi, dar fișierul pe care îl crea e text simplu și se poate scrie de mână. Pus în \`~/.local/share/applications/\`, aplicația apare în lista de programe:
~~~ini
[Desktop Entry]
Type=Application
Name=Note de curs
Exec=gedit /home/student/note.txt
Icon=accessories-text-editor
Terminal=false
~~~

\`Exec\` trebuie să conțină o cale absolută sau un program din PATH; \`~\` nu e înlocuit aici, pentru că linia nu trece prin shell. \`Terminal=true\` e pentru programe care au nevoie de o fereastră de terminal.

### Setările GNOME din linia de comandă

gsettings citește și scrie aceleași opțiuni ca dconf-editor:
  gsettings get org.gnome.desktop.interface clock-show-date       → arată valoarea unei opțiuni
  gsettings set org.gnome.desktop.interface clock-show-date true  → o schimbă
  gsettings reset org.gnome.desktop.interface clock-show-date     → revine la valoarea implicită

Cu \`reset\` repari o setare stricată fără să cauți care era valoarea inițială.

## Exerciții

### Citește promptul
Ai în față \`ana@srv2:/var/log#\`. Ce utilizator pare să fie, pe ce calculator, în ce director și cu ce drepturi? Ce e neobișnuit?
Rezolvare:
Utilizatorul ana, pe calculatorul srv2, în \`/var/log\`. Semnul \`#\` spune că are drepturi de root, deși numele nu e root. E neobișnuit: fie promptul a fost modificat (variabila \`PS1\`), fie există un al doilea cont cu UID 0. Răspunsul sigur vine din \`id -u\`: 0 înseamnă root, indiferent ce scrie în prompt.

### Cine a dat eroarea?
Provoacă cele două erori de mai jos și spune care program a răspuns: \`lss\` și \`ls /nimic\`.
Rezolvare:
~~~terminal
$ lss
lss: command not found
$ ls /nimic
ls: cannot access '/nimic': No such file or directory
~~~
Prima vine de la shell, care nu a găsit niciun program cu numele acesta. Pe Ubuntu mesajul poate fi mai lung și propune pachete care conțin comenzi asemănătoare. A doua vine de la ls: începutul mesajului, \`ls:\`, spune cine vorbește.

### O intrare nouă în lista de aplicații
Fă o intrare în meniul de aplicații care deschide htop într-un terminal.
Rezolvare:
~~~bash
cat > ~/.local/share/applications/htop-uso.desktop <<'EOF'
[Desktop Entry]
Type=Application
Name=Procese (htop)
Exec=htop
Icon=utilities-system-monitor
Terminal=true
EOF
~~~
Fără \`Terminal=true\`, htop pornește fără un terminal în care să deseneze și se închide imediat. Dacă directorul nu există, creează-l cu \`mkdir -p ~/.local/share/applications\`. Fișierul poate fi verificat cu \`desktop-file-validate\`.

### X11 sau Wayland
Află ce sistem de ferestre folosești, apoi deschide o consolă text (Ctrl+Alt+F3), autentifică-te și dă aceeași comandă. Ce s-a schimbat?
Rezolvare:
În sesiunea grafică \`echo $XDG_SESSION_TYPE\` afișează \`x11\` sau \`wayland\`. În consolă afișează \`tty\`: acolo nu rulează niciun sistem de ferestre. Dacă încerci să pornești firefox din consolă, primești o eroare despre lipsa ecranului (\`no DISPLAY environment variable specified\`). Te întorci la sesiunea grafică cu Ctrl+Alt+F1 sau Ctrl+Alt+F2.

## Întrebări

? Care e diferența dintre terminal și shell?
= Terminalul (emulatorul) desenează fereastra și transmite tastele. Shell-ul e programul din interior, care interpretează comenzile și le pornește. Poți schimba unul fără celălalt: același GNOME Terminal poate rula Bash sau Zsh.
? Ce înseamnă \`$\` și \`#\` la sfârșitul promptului?
= \`$\` arată un utilizator obișnuit, \`#\` arată root.
? Ce rol are un widget toolkit? Dă două exemple.
= Oferă aplicațiilor butoane, meniuri și alte elemente gata făcute. GTK (GNOME, XFCE) și Qt (KDE).
? De ce e Wayland considerat mai sigur decât X11?
= În X11, orice aplicație conectată la server poate urmări tastele și ferestrele celorlalte. În Wayland fiecare aplicație își vede doar propria fereastră.
? De ce nu merge Ctrl+C pentru copiere în terminal?
= În terminal Ctrl+C trimite SIGINT programului din prim-plan. Pentru copiere se folosește Ctrl+Shift+C.
? Ce înseamnă WIMP?
= Window, Icon, Menu, Pointer: ferestre, pictograme, meniuri și cursor.
? Pe un server web, de ce nu se instalează de obicei un mediu desktop?
= Consumă memorie, aduce pachete în plus de actualizat și mărește suprafața de atac, iar administrarea se face oricum prin SSH.
`;export{e as default};
