const e=`---
titlu: Pachete software
rezumat: Gestionarea pachetelor software pe Linux: formate .deb/.rpm, manageri APT/DNF/Pacman, pachete all-in-one și manageri de limbaj.
termeni: pachet software | APT | DNF | Pacman | .deb | .rpm | repository | PPA | dependențe | metadate | dpkg | Snap | Flatpak | AppImage | pip | npm
---

## 1. Ce este un pachet software?

Un pachet software este o colecție de fișiere grupate împreună pentru distribuție și instalare:
• Fișiere executabile — binare care rulează aplicația
• Fișiere de date — imagini, sunete, baze de date folosite de aplicație
• Fișiere de configurare — parametri de funcționare
• Fișiere de documentație — manuale, help
• Metadate — informații despre pachet (nume, versiune, dependențe)

Formatul pachetului determină cum sunt organizate aceste date și ce manager de pachete îl gestionează. Un pachet respectă un format specific cunoscut de managerul de pachete.

Dependențe: un pachet poate necesita alte pachete instalate pentru a funcționa (ex: grep necesită libc6 >= 2.14 și libpcre3). Managerul de pachete rezolvă automat dependențele.

### De ce pachete și nu un installer

Un installer descărcat de pe un site aduce cu el toate bibliotecile, le pune unde vrea și se actualizează singur, dacă se actualizează. Un manager de pachete ține o evidență: ce fișiere aparțin cărui pachet, ce depinde de ce, ce s-a instalat la cererea ta și ce a venit pe post de dependență. Din evidență rezultă trei lucruri practice: o bibliotecă e instalată o singură dată pentru toate programele, o actualizare de securitate ajunge la toate odată, iar dezinstalarea știe ce să șteargă.

### Cum se citesc metadatele

~~~terminal
$ apt show grep
Package: grep
Version: 3.1-2build1
Priority: required
Section: utils
Installed-Size: 496 kB
Depends: libc6 (>= 2.14), libpcre3
Description: GNU grep, egrep and fgrep
~~~

(Sunt păstrate doar câmpurile discutate.)

\`Version\` are două părți: \`3.1\` e versiunea programului, iar \`2build1\` e numărul de ordine al împachetării în distribuție. De aceea o problemă de securitate poate fi rezolvată fără ca prima parte să se schimbe: distribuția aduce doar reparația, nu versiunea nouă.

Dependențele sunt de mai multe feluri:
• \`Depends\`: fără ele programul nu funcționează; se instalează mereu.
• \`Recommends\`: utile în mod obișnuit; apt le instalează implicit, dar le poți opri cu \`--no-install-recommends\`.
• \`Suggests\`: doar menționate, nu se instalează.
• \`Conflicts\`: pachete care nu pot sta împreună cu acesta.

## 2. Tipuri de pachete

Principalele formate de pachete:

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
• /var — fișiere variabile (baze de date, log-uri)

### Ce e înăuntru

Un \`.deb\` se poate cerceta fără să-l instalezi, ceea ce e o idee bună pentru unul descărcat de pe un site:
  dpkg -c pachet.deb          → lista fișierelor și locul în care ar ajunge
  dpkg -x pachet.deb dir/     → extrage fișierele într-un director, fără instalare
  dpkg -e pachet.deb dir/     → extrage metadatele și scripturile de instalare
  rpm -qlp pachet.rpm         → lista fișierelor dintr-un .rpm

Merită citite scripturile (\`preinst\`, \`postinst\`, \`prerm\`, \`postrm\`): rulează cu drepturi de root la instalare. De aici regula de a instala pachete doar din surse în care ai încredere.

### De ce nu merge un .rpm pe Ubuntu

Formatul se poate converti (cu alien), dar problema rămâne: numele dependențelor, versiunile bibliotecilor și scripturile sunt gândite pentru altă distribuție. Caută întâi pachetul echivalent în repository, apoi o variantă Flatpak, Snap sau AppImage.

## 3. APT — Debian/Ubuntu

APT (Advanced Package Tool) este managerul de pachete pentru distribuțiile din familia Debian.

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
  dpkg -i pachet.deb           → instalare directă dintr-un fișier .deb

### update nu actualizează programele

\`apt update\` descarcă doar lista: ce pachete există și în ce versiune. \`apt upgrade\` compară lista cu ce ai instalat și aduce versiunile noi. De aceea se dau împreună, în ordinea aceasta:
~~~terminal
$ sudo apt update
Hit:1 http://ro.archive.ubuntu.com/ubuntu bionic InRelease
Get:2 http://ro.archive.ubuntu.com/ubuntu bionic-updates InRelease [88.7 kB]
Reading package lists... Done
12 packages can be upgraded. Run 'apt list --upgradable' to see them.
$ sudo apt upgrade
~~~

\`Hit\` înseamnă că lista nu s-a schimbat, \`Get\` că a fost descărcată, \`Err\` că serverul nu a răspuns. Pe un sistem proaspăt instalat, fără \`apt update\`, \`apt install\` se plânge des că nu găsește pachetul sau că un fișier nu mai există pe server (404).

\`apt upgrade\` nu dezinstalează niciodată un pachet. Dacă o actualizare cere asta, pachetul rămâne „kept back”. \`apt full-upgrade\` acceptă și dezinstalări, deci citește lista înainte să confirmi.

### Înainte să apeși Y

apt îți arată ce urmează să facă. Uită-te mai ales la linia \`The following packages will be REMOVED\`. Dacă instalarea unui program mic ar șterge \`ubuntu-desktop\` sau jumătate de sistem, răspunde \`n\`. Pentru o repetiție fără urmări există \`-s\`:
  apt install -s pachet       → simulează, nu schimbă nimic
  apt list --upgradable       → ce s-ar actualiza
  apt list --installed        → ce e instalat
  apt policy pachet           → ce versiuni există și din ce repository vine fiecare
  apt-mark hold pachet        → îl ține la versiunea actuală
  apt-mark unhold pachet      → îl eliberează
  apt-mark showmanual         → pachetele instalate la cererea ta

### remove sau purge

\`remove\` lasă în \`/etc\` configurarea, ca să o găsești la o reinstalare. \`purge\` o șterge. Pachetele dezinstalate, dar cu configurarea rămasă, apar în \`dpkg -l\` cu starea \`rc\`:
~~~terminal
$ dpkg -l | grep '^rc'
rc  nginx-common  1.14.0-0ubuntu1.11  all  small, powerful, scalable web/proxy server - common files
~~~

Prima literă e starea dorită (\`i\` instalat, \`r\` scos), a doua e starea reală (\`i\` instalat, \`c\` doar configurarea). Un pachet sănătos are \`ii\`. Niciuna dintre comenzi nu atinge setările din directorul tău home.

### apt, apt-get și dpkg

dpkg instalează un fișier \`.deb\` și atât: nu caută dependențe. apt stă deasupra lui, știe de repository-uri și rezolvă dependențele. apt-get e varianta mai veche a lui apt, cu ieșire stabilă, potrivită în scripturi.

Pentru un \`.deb\` descărcat, lasă-l pe apt să se ocupe. Calea trebuie să conțină \`/\`, altfel e luată drept nume de pachet:
~~~bash
sudo apt install ./pachet.deb
~~~

Dacă ai folosit deja \`dpkg -i\` și s-a oprit la „dependency problems”, \`sudo apt install -f\` aduce ce lipsește și termină configurarea.

## 4. DNF/YUM — Fedora/RHEL și Pacman — Arch

DNF (Dandified YUM) — managerul modern pentru Fedora, CentOS, RHEL:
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

AUR (Arch User Repository): repository al comunității pentru Arch, cu pachete neoficiale. Se instalează cu yay sau paru (AUR helpers).

### Aceeași operație, trei manageri

| Vreau să | Debian/Ubuntu | Fedora/RHEL | Arch |
|---|---|---|---|
| actualizez lista și sistemul | \`apt update && apt upgrade\` | \`dnf upgrade\` | \`pacman -Syu\` |
| instalez | \`apt install p\` | \`dnf install p\` | \`pacman -S p\` |
| dezinstalez | \`apt remove p\` | \`dnf remove p\` | \`pacman -Rs p\` |
| caut | \`apt search p\` | \`dnf search p\` | \`pacman -Ss p\` |
| văd fișierele unui pachet instalat | \`dpkg -L p\` | \`rpm -ql p\` | \`pacman -Ql p\` |
| aflu cui aparține un fișier | \`dpkg -S /cale\` | \`rpm -qf /cale\` | \`pacman -Qo /cale\` |
| aflu ce pachet conține un fișier neinstalat | \`apt-file search cale\` | \`dnf provides cale\` | \`pacman -F cale\` |

Ce diferă dincolo de sintaxă:
• dnf își împrospătează singur lista când e veche, deci nu are nevoie de un pas separat. \`dnf update\` e un alt nume pentru \`dnf upgrade\`.
• dnf ține un istoric: \`dnf history\` arată tranzacțiile, iar \`dnf history undo 15\` o anulează pe a cincisprezecea.
• \`pacman -R\` lasă dependențele devenite inutile, \`-Rs\` le scoate și pe ele.
• Pe Arch nu se dă \`pacman -Sy pachet\`. Lista nouă cu restul sistemului vechi înseamnă o actualizare parțială, situație nesuportată, în care un program poate cere biblioteci pe care nu le ai încă.

Pachetele din AUR sunt rețete de construcție (\`PKGBUILD\`) scrise de utilizatori. yay și paru te lasă să citești rețeta înainte; e un script care rulează pe calculatorul tău.

## 5. Repository-uri și pachete all-in-one

Repository-urile (repo-uri) sunt servere de unde managerii de pachete descarcă pachete. Se configurează în:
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
  pip install pachet    → pachete Python
  npm install pachet    → pachete Node.js
  gem install pachet    → pachete Ruby
  cargo install pachet  → pachete Rust
  go get pachet         → pachete Go

Medii virtuale Python (izolează dependențele per-proiect):
  python3 -m venv myenv && source myenv/bin/activate

### Anatomia unei linii din sources.list

~~~terminal
$ grep '^deb ' /etc/apt/sources.list | head -2
deb http://ro.archive.ubuntu.com/ubuntu/ bionic main restricted
deb http://security.ubuntu.com/ubuntu bionic-security main restricted
~~~

Pe rând: \`deb\` (pachete binare; \`deb-src\` pentru surse), adresa serverului, numele de cod al versiunii și componentele. \`main\` e întreținut de Canonical, \`universe\` de comunitate, \`restricted\` și \`multiverse\` conțin software cu restricții de licență. Din Ubuntu 24.04 aceleași informații stau în \`/etc/apt/sources.list.d/ubuntu.sources\`, scrise pe câmpuri (\`URIs:\`, \`Suites:\`, \`Components:\`).

Listele sunt semnate cu cheia distribuției, iar pachetele sunt verificate după sumele de control din liste. Dacă apare \`NO_PUBKEY\`, sistemul nu are cheia unui repository adăugat. Ia cheia de pe site-ul oficial al proiectului; nu opri verificarea.

### Cât costă un PPA

Un PPA e o sursă în plus, cu aceleași drepturi ca distribuția: poate înlocui orice pachet și poate rula scripturi ca root. Folosește unul doar dacă știi cine îl întreține. La trecerea la o versiune nouă de Ubuntu, PPA-urile sunt o cauză obișnuită de conflicte. Se scoate cu:
  add-apt-repository --remove ppa:nume/repo  → scoate sursa, dar lasă pachetele instalate din ea

Aceeași prudență pentru instrucțiuni de forma \`curl https://... | sudo bash\`: descarcă un script și îl rulează ca root fără să-l fi văzut. Salvează-l, citește-l, apoi rulează-l.

### Lucrul cu Snap, Flatpak și AppImage

  snap list                      → aplicațiile instalate
  snap refresh                   → actualizează acum; altfel se face automat
  snap revert aplicație          → înapoi la versiunea anterioară
  flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo  → adaugă depozitul Flathub
  flatpak install flathub org.gimp.GIMP  → instalează după identificator
  flatpak run org.gimp.GIMP      → pornește aplicația
  chmod +x aplicatie.AppImage    → necesar înainte de prima pornire a unui AppImage

Prețul lor e spațiul pe disc (fiecare aduce bibliotecile lui sau un runtime comun mare) și uneori o pornire mai lentă. Izolarea explică și o surpriză frecventă: o aplicație Snap sau Flatpak poate să nu vadă fișiere din afara directorului home. O aplicație o iei din repository-ul distribuției dacă versiunea de acolo îți ajunge și în celelalte formate dacă ai nevoie de una mai nouă.

### Biblioteci Python, separat pentru fiecare proiect

Python-ul sistemului e folosit de unelte ale distribuției. Un \`sudo pip install\` poate schimba o bibliotecă de care depind ele. Pe versiunile noi (Debian 12, Ubuntu 23.04 și după) pip refuză:
~~~terminal
$ pip install requests
error: externally-managed-environment
$ python3 -m venv .venv
$ source .venv/bin/activate
(.venv) $ pip install requests
(.venv) $ pip freeze > requirements.txt
(.venv) $ deactivate
~~~

\`(.venv)\` din prompt arată că mediul e activ: \`python3\` și \`pip\` sunt acum cele din \`.venv/bin\`, pus la începutul lui PATH. \`requirements.txt\` ține versiunile, iar un coleg reface mediul cu \`pip install -r requirements.txt\`. Directorul \`.venv\` nu se pune în Git. Pe Debian și Ubuntu, modulul e în pachetul \`python3-venv\`.

La npm, un \`npm install pachet\` simplu instalează în proiectul curent, în \`node_modules\`; \`-g\` instalează pentru tot sistemul. La Go, executabilele se instalează acum cu \`go install cale@latest\`; \`go get\` a rămas pentru dependențele unui modul.

## 6. Când instalarea eșuează

Citește prima eroare, nu ultima. Restul mesajelor sunt de obicei urmări ale ei.

| Mesaj | Cauză | Rezolvare |
|---|---|---|
| \`Permission denied\` sau \`are you root?\` | lipsește sudo | repetă cu sudo |
| \`Unable to locate package x\` | nume greșit, listă veche sau componentă neactivată | \`apt update\`, apoi \`apt search\`; pe Ubuntu verifică dacă \`universe\` e activ |
| \`Could not get lock /var/lib/dpkg/lock-frontend\` | alt proces instalează ceva, adesea actualizarea automată | așteaptă; vezi cine e cu \`ps aux\`, căutând „apt” |
| \`404 Not Found\` | listă veche sau versiune de distribuție scoasă de pe servere | \`apt update\`; dacă persistă, verifică dacă versiunea mai e întreținută |
| \`unmet dependencies\` | pachete amestecate din surse diferite sau instalare întreruptă | \`apt install -f\`; \`apt policy\` arată sursa |
| \`dpkg was interrupted\` | calculatorul s-a oprit în timpul instalării | \`sudo dpkg --configure -a\` |
| \`No space left on device\` | partiție plină, adesea \`/boot\` sau \`/\` | \`df -h\`, apoi \`apt clean\` și \`apt autoremove\` |

> Atenție: nu șterge fișierul de blocare (\`lock\`) ca să „meargă”. Dacă alt proces chiar scrie în baza de date dpkg, două instalări simultane o pot strica.

### Programul s-a instalat, dar nu pornește

1. \`dpkg -L pachet | grep bin/\` arată cum se numește executabilul. Numele diferă uneori de cel al pachetului: pachetul \`ripgrep\` aduce comanda \`rg\`, pachetul \`imagemagick\` aduce \`convert\`.
2. \`type -a comandă\` arată dacă shell-ul îl găsește și dacă nu cumva rulează altă copie, din \`/usr/local/bin\`.
3. Dacă e un serviciu, \`systemctl status nume\` și \`journalctl -u nume\` ([9.5]) spun de ce s-a oprit.

## Exerciții

### Cine a adus fișierul?
Află din ce pachet vine comanda \`passwd\` și ce alte executabile aduce același pachet.
Rezolvare:
~~~terminal
$ dpkg -S /usr/bin/passwd
passwd: /usr/bin/passwd
$ dpkg -L passwd | grep bin/
/usr/sbin/useradd
/usr/sbin/usermod
/usr/bin/chage
/usr/bin/passwd
~~~
Lista reală e mai lungă. Pe sistemele cu \`/bin\` unit cu \`/usr/bin\`, unele pachete sunt înregistrate cu calea veche; dacă \`dpkg -S /usr/bin/ls\` nu găsește nimic, încearcă \`dpkg -S /bin/ls\` sau \`dpkg -S bin/ls\`.

### Repetiție fără instalare
Află câte pachete noi ar aduce instalarea lui \`vlc\`, fără să o faci. Compară cu varianta fără pachete recomandate.
Rezolvare:
~~~bash
apt install -s vlc | grep -c '^Inst'
apt install -s --no-install-recommends vlc | grep -c '^Inst'
~~~
\`-s\` simulează, iar fiecare pachet care s-ar instala are o linie care începe cu \`Inst\`. apt avertizează că ieșirea lui nu e stabilă pentru scripturi; într-un script s-ar folosi apt-get, cu aceleași opțiuni.

### Curăță resturile
Găsește pachetele dezinstalate care au lăsat configurarea în \`/etc\` și scrie comanda care le curăță de tot.
Rezolvare:
~~~bash
dpkg -l | awk '$1 == "rc" {print $2}'
dpkg -l | awk '$1 == "rc" {print $2}' | xargs -r sudo apt purge -y
~~~
Rulează întâi prima linie și citește lista. \`-r\` îi spune lui xargs să nu pornească nimic dacă lista e goală.

### Un proiect Python izolat
Creează un mediu virtual, instalează în el pachetul \`cowsay\`, demonstrează că nu e vizibil din afara mediului, apoi șterge tot.
Rezolvare:
~~~terminal
$ mkdir proba && cd proba
$ python3 -m venv .venv && source .venv/bin/activate
(.venv) $ pip install cowsay
(.venv) $ python3 -c 'import cowsay; print(cowsay.__file__)'
/home/student/proba/.venv/lib/python3.6/site-packages/cowsay/__init__.py
(.venv) $ deactivate
$ python3 -c 'import cowsay'
ModuleNotFoundError: No module named 'cowsay'
$ cd .. && rm -r proba
~~~
Mediul e doar un director, deci ștergerea lui dezinstalează tot. Versiunea de Python din cale poate fi alta la tine.

## Întrebări

? Care e diferența dintre \`apt update\` și \`apt upgrade\`?
= \`update\` descarcă lista pachetelor disponibile. \`upgrade\` instalează versiunile noi pentru ce ai deja.
? De ce e mai bun \`apt install ./pachet.deb\` decât \`dpkg -i pachet.deb\`?
= apt aduce și dependențele din repository-uri. dpkg instalează doar fișierul primit și se oprește dacă lipsesc.
? Ce rămâne pe sistem după \`apt remove\`, dar nu și după \`apt purge\`?
= Fișierele de configurare ale pachetului din \`/etc\`. Setările din directorul home rămân în ambele cazuri.
? Ce comandă spune cărui pachet îi aparține un fișier, pe Ubuntu și pe Fedora?
= \`dpkg -S /cale/fișier\` pe Ubuntu, \`rpm -qf /cale/fișier\` pe Fedora.
? De ce e riscant un PPA necunoscut?
= Pachetele lui se instalează cu drepturi de root și pot înlocui pachete ale distribuției.
? Ce avantaj și ce preț au Snap, Flatpak și AppImage?
= Merg pe distribuții diferite și aduc versiuni noi, pentru că vin cu dependențele lor. Ocupă mai mult spațiu, iar izolarea poate împiedica accesul la unele fișiere.
? De ce se folosește un mediu virtual Python?
= Ține bibliotecile proiectului separat de cele ale sistemului și de ale altor proiecte. Două proiecte pot folosi versiuni diferite ale aceleiași biblioteci.
? Ce faci dacă apt spune „Could not get lock”?
= Aștepți să termine procesul care instalează deja ceva, de obicei actualizarea automată. Nu ștergi fișierul de blocare.
`;export{e as default};
