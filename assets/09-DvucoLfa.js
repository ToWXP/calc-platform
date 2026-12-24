const e=`---
titlu: Pornirea sistemului
rezumat: Secvența de boot: BIOS/UEFI, MBR/GPT, GRUB, kernel Linux, initrd/initramfs, systemd și gestiunea serviciilor.
termeni: boot | BIOS | UEFI | POST | Secure Boot | MBR | GPT | GRUB | kernel | vmlinuz | initrd | initramfs | systemd | PID 1 | systemctl | journalctl | target | serviciu | unit | ESP
---

## 1. Secvența de boot — pașii principali

Boot-ul (bootstrapping) este procesul prin care un sistem, din momentul pornirii fizice (power on), ajunge să ofere o interfață utilizatorului.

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

Fiecare pas are capacitate limitată și transferă controlul pașului următor.

### Cine stă la ștafetă

Fiecare etapă face puțin și predă controlul uneia mai capabile. Firmware-ul știe să citească un singur fel de sistem de fișiere, GRUB știe mai multe, kernelul le știe pe toate, dar are nevoie de module, iar modulele sunt pe disc. De aici vine și initramfs: rezolvă problema de a citi un disc folosind un driver aflat pe discul acela.

Cunoașterea etapelor îți spune unde să cauți când ceva nu pornește: ultimul lucru văzut pe ecran arată ultima etapă reușită (tabelul din [9.6]).

### Cât durează fiecare etapă

~~~terminal
$ systemd-analyze
Startup finished in 5.112s (firmware) + 2.318s (loader) + 3.021s (kernel) + 14.207s (userspace) = 24.659s
graphical.target reached after 14.102s in userspace
$ systemd-analyze blame | head -3
          8.114s NetworkManager-wait-online.service
          2.930s snapd.service
          1.406s dev-sda3.device
~~~

\`firmware\` și \`loader\` apar doar pe sisteme UEFI. În \`loader\` intră și timpul în care meniul GRUB așteaptă o tastă. Valorile din \`blame\` nu se adună: serviciile pornesc în paralel. Un serviciu lent contează doar dacă altele îl așteaptă, ceea ce arată \`systemd-analyze critical-chain\`.

## 2. BIOS vs. UEFI

BIOS (Basic Input/Output System) — firmware tradițional (pre-2010):
• Stocat în memorie ROM/Flash pe placa de bază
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

Accesare UEFI: Del, F2, F10, F12 etc. (depinde de producător) la pornire.

### Ce mod folosește calculatorul tău

~~~terminal
$ [ -d /sys/firmware/efi ] && echo UEFI || echo BIOS
UEFI
$ sudo efibootmgr
BootCurrent: 0001
Timeout: 1 seconds
BootOrder: 0001,0000
Boot0000* Windows Boot Manager
Boot0001* ubuntu
~~~

BIOS citește primii 512 octeți ai discului și îi execută, fără să știe ce conțin. UEFI citește un sistem de fișiere FAT de pe partiția EFI și pornește un fișier \`.efi\` anume, ales dintr-o listă ținută în memoria plăcii de bază. De aceea pe UEFI mai multe sisteme pot sta unul lângă altul, fără să-și suprascrie bootloader-ul.

Dacă după instalarea Windows calculatorul nu mai arată GRUB, de multe ori nu s-a șters nimic, ci s-a schimbat ordinea: \`sudo efibootmgr -o 0001,0000\` dintr-un sistem live sau alegerea intrării „ubuntu” din UEFI o repară.

### Capcane

• Sistemul se instalează în modul în care a pornit stick-ul. Dacă firmware-ul oferă același stick de două ori, o dată cu „UEFI:” în față, alege varianta care se potrivește cu sistemul existent.
• „Legacy” sau „CSM” e modul în care UEFI imită un BIOS. Pe multe calculatoare noi nu mai există.
• Secure Boot acceptă GRUB-ul marilor distribuții, care e semnat, dar refuză modulele kernel nesemnate. Driverul NVIDIA sau modulele VirtualBox compilate local cer înregistrarea unei chei (MOK) la prima repornire. Mesajul la încărcare e \`Key was rejected by service\` sau \`Required key not available\`.

## 3. Scheme de partiționare: MBR vs. GPT

MBR (Master Boot Record) — schema tradițională:
• Primii 512 octeți ai discului
• Conține: codul de boot (446 bytes) + tabla de partiții (64 bytes) + semnătura (2 bytes)
• Limitări: max 4 partiții primare (sau 3 primare + 1 extinsă cu partiții logice), max 2TB per disc
• Folosit cu BIOS

GPT (GUID Partition Table) — schema modernă:
• Parte din standardul UEFI
• Implicit max 128 partiții per disc: tabela standard are 128 de locuri. Formatul permite o tabelă mai mare, dar Windows și multe unelte se opresc la 128
• Suportă discuri > 2TB
• Redundanță: copie a tabelei de partiții la sfârșitul discului
• Fiecare partiție are un GUID unic
• Necesar pentru Secure Boot și UEFI

Unelte de partiționare:
  fdisk /dev/sda    → interactiv, suportă MBR și GPT
  gdisk /dev/sda    → dedicat GPT
  parted /dev/sda   → avansat, suportă ambele
  gparted           → varianta grafică (GUI)
  lsblk             → afișează structura discurilor și partițiile

### De ce 2 TB

MBR memorează poziția și lungimea fiecărei partiții pe 32 de biți, în sectoare de 512 octeți: 2^32 × 512 octeți = 2 TiB. Ce e dincolo nu poate fi descris. GPT folosește 64 de biți. Tot din aritmetică vine și limita de patru partiții: 64 de octeți pentru tabelă, câte 16 de partiție.

Primul sector al unui disc GPT conține un MBR „de protecție”, cu o singură partiție care pare să ocupe tot discul. Rolul lui e să împiedice uneltele vechi să creadă că discul e gol.

GRUB poate porni și de pe un disc GPT pe un calculator cu BIOS, dacă există o partiție mică (1 MB), nefolosită, de tip „BIOS boot”. MBR cu UEFI e posibil, dar Windows nu îl acceptă.

~~~terminal
$ sudo fdisk -l /dev/sda
Disk /dev/sda: 476.9 GiB, 512110190592 bytes, 1000215216 sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: gpt

Device         Start        End   Sectors   Size Type
/dev/sda1       2048    1050623   1048576   512M EFI System
/dev/sda2    1050624    9439231   8388608     4G Linux swap
/dev/sda3    9439232 1000214527 990775296 472.5G Linux filesystem
~~~

\`Disklabel type\` spune schema: \`gpt\` sau \`dos\` (adică MBR). Prima partiție începe la sectorul 2048, adică la 1 MiB, pentru aliniere cu blocurile interne ale discului.

> Atenție: \`fdisk -l\`, \`parted -l\` și \`lsblk\` doar afișează. Fără \`-l\`, aceleași unelte modifică tabela de partiții. În fdisk nimic nu se scrie până la \`w\`; \`q\` iese fără modificări. \`parted\` scrie imediat, la fiecare comandă.

## 4. GRUB, kernel Linux și initrd/initramfs

GRUB2 (Grand Unified Bootloader) — bootloader-ul standard Linux:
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
• La pornire, GRUB încarcă în RAM kernel-ul comprimat, care apoi se decomprimă singur
• Kernel-ul inițializează hardware-ul detectat

initrd / initramfs (Initial RAM Disk/Filesystem):
• /boot/initrd.img sau /boot/initramfs.img
• Filesystem temporar în RAM care conține driverele esențiale necesare pentru montarea rootfs-ului real
• Fără initramfs, kernel-ul nu ar putea accesa discul (nu ar avea driverele)
• Secvență: kernel pornit → montează initramfs → rulează /init din initramfs → găsește rootfs real → montează rootfs real → pornește /sbin/init

### Schimbarea unei opțiuni de pornire

\`grub.cfg\` se regenerează la fiecare actualizare de kernel, deci o modificare făcută direct în el se pierde. Se editează \`/etc/default/grub\`:
~~~bash
GRUB_DEFAULT=0
GRUB_TIMEOUT_STYLE=menu
GRUB_TIMEOUT=5
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash"
~~~

Apoi \`sudo update-grub\`, comandă fără de care nu se întâmplă nimic. (Pe Fedora și Arch: \`grub-mkconfig -o /boot/grub/grub.cfg\`, la Fedora numită \`grub2-mkconfig\`.) Scoaterea lui \`quiet splash\` arată mesajele kernelului la pornire, ceea ce ajută când sistemul se blochează.

Cu \`GRUB_TIMEOUT_STYLE=hidden\`, implicit pe un Ubuntu instalat singur, meniul nu apare. Îl deschizi ținând Shift apăsat (BIOS) sau apăsând Esc (UEFI) imediat după logo.

### Parametrii kernelului

În meniul GRUB, tasta \`e\` deschide intrarea selectată. Ce adaugi la sfârșitul liniei \`linux\` e valabil o singură dată, apoi pornești cu Ctrl+X:
  nomodeset                          → fără driverul video obișnuit; pentru ecran negru după instalare
  systemd.unit=rescue.target         → servicii minime; cere parola lui root
  systemd.unit=multi-user.target     → fără interfață grafică
  init=/bin/bash                     → un shell în locul lui systemd

Pe Ubuntu root nu are parolă, deci pentru reparații se folosește intrarea „recovery mode” din „Advanced options”.

Ce a primit kernelul curent:
~~~terminal
$ cat /proc/cmdline
BOOT_IMAGE=/boot/vmlinuz-4.15.0-213-generic root=UUID=5d1c...e7 ro quiet splash
~~~

\`root=\` spune ce partiție devine \`/\`, iar \`ro\` că e montată întâi doar pentru citire, ca să poată fi verificată.

### Mai multe kerneluri

O actualizare de kernel nu îl înlocuiește pe cel vechi, ci adaugă unul. Dacă noul kernel nu pornește, îl alegi pe cel dinainte din „Advanced options for Ubuntu”. Kernelurile vechi umplu în timp o partiție \`/boot\` separată; \`sudo apt autoremove\` le șterge și le păstrează pe cele necesare. Kernelul nou e folosit abia după repornire: compară \`uname -r\` cu \`ls /boot/vmlinuz-*\`.

initramfs se reface singur la instalarea unui kernel. O faci de mână după ce schimbi module sau \`/etc/modprobe.d\`: \`sudo update-initramfs -u\` pe Debian și Ubuntu, \`sudo dracut -f\` pe Fedora, \`sudo mkinitcpio -P\` pe Arch.

## 5. systemd, servicii și module kernel

systemd — inițializatorul modern (PID 1):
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

udev gestionează evenimentele hardware și creează fișierele în /dev

### Un serviciu scris de tine

Vrei ca un script să pornească la boot și să fie repornit dacă se oprește. Fișierul \`/etc/systemd/system/raport.service\`:
~~~ini
[Unit]
Description=Raport de stare
Wants=network-online.target
After=network-online.target

[Service]
ExecStart=/usr/local/bin/raport.sh
User=student
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
~~~

• \`After\` stabilește doar ordinea. \`Wants\` cere ca unitatea să fie pornită și ea. De obicei se scriu amândouă.
• \`ExecStart\` are nevoie de cale absolută și nu trece prin shell, deci \`|\`, \`>\` și \`~\` nu merg. Pune-le în script.
• \`Restart=on-failure\` repornește programul după o eroare, dar nu după un \`systemctl stop\`.
• \`WantedBy\` spune ce target îl trage după el când e activat.

~~~terminal
$ sudo systemctl daemon-reload
$ sudo systemctl enable --now raport
Created symlink /etc/systemd/system/multi-user.target.wants/raport.service → /etc/systemd/system/raport.service.
$ systemctl status raport
● raport.service - Raport de stare
   Loaded: loaded (/etc/systemd/system/raport.service; enabled; vendor preset: enabled)
   Active: active (running) since Fri 2025-03-14 13:20:07 EET; 4s ago
 Main PID: 5230 (raport.sh)
~~~

\`daemon-reload\` e necesar după orice modificare a unui fișier de unitate. Se vede și ce face \`enable\`: o legătură simbolică ([2.7]) în directorul target-ului.

Fișierele pachetelor stau în \`/lib/systemd/system\` și nu se editează. \`sudo systemctl edit nume\` creează un fișier separat, cu doar ce vrei să schimbi, care rămâne după actualizări.

### Când un serviciu nu pornește

1. \`systemctl status nume\` arată starea și ultimele rânduri din jurnal. Caută codul: \`status=203/EXEC\` înseamnă că fișierul din \`ExecStart\` nu există, nu e executabil sau are o primă linie greșită; \`status=1/FAILURE\` înseamnă că programul a pornit și s-a oprit singur cu eroare.
2. \`journalctl -u nume -b\` arată tot ce a scris de la pornirea sistemului.
3. Pornește de mână, ca același utilizator, comanda din \`ExecStart\`.
4. \`systemctl cat nume\` arată fișierul așa cum îl vede systemd.

### disable sau mask

Un serviciu dezactivat poate fi pornit în continuare de mână sau de alt serviciu. \`systemctl mask nume\` îl face imposibil de pornit până la \`unmask\`.

### Căutarea în jurnal

  journalctl -b -1               → pornirea anterioară, utilă după o blocare
  journalctl -p err -b           → doar erorile de la pornirea curentă
  journalctl -k                  → doar mesajele kernelului
  journalctl -u ssh --since '1 hour ago'  → un serviciu, ultima oră
  journalctl --disk-usage        → cât ocupă jurnalul
  sudo journalctl --vacuum-time=2weeks  → păstrează doar ultimele două săptămâni

\`journalctl -b -1\` are nevoie de un jurnal păstrat pe disc. Dacă directorul \`/var/log/journal\` nu există, jurnalul se pierde la oprire.

  systemctl get-default                    → target-ul de pornire
  sudo systemctl set-default multi-user.target  → pornire fără interfață grafică
  sudo systemctl isolate multi-user.target → trece acum la modul text și oprește sesiunea grafică

## 6. Când sistemul nu pornește

| Ce vezi | Etapa | De verificat |
|---|---|---|
| nimic pe ecran, bipuri | hardware, POST | alimentare, memorie, cabluri |
| \`No bootable device\` | firmware | ordinea de boot, discul apare în UEFI? |
| \`grub rescue>\` | GRUB nu-și găsește fișierele | partiție ștearsă sau renumerotată; reinstalare GRUB dintr-un sistem live |
| \`grub>\` | GRUB fără configurare | lipsește \`grub.cfg\` |
| \`Kernel panic - not syncing: VFS: Unable to mount root fs\` | kernel, initramfs | initramfs lipsă sau stricat; pornește kernelul anterior |
| prompt \`(initramfs)\` | initramfs nu găsește sau nu poate monta \`/\` | UUID greșit sau sistem de fișiere stricat: \`fsck /dev/sda3\` |
| „You are in emergency mode” | systemd | aproape mereu \`/etc/fstab\` ([10.4]) |
| ecran negru după logo | driver video | \`nomodeset\`, apoi driverul potrivit |
| revine la ecranul de autentificare | sesiunea grafică | disc plin sau fișiere ale lui root în home: Ctrl+Alt+F3, \`df -h\`, \`ls -l ~/.Xauthority\` |

### Parola lui root uitată sau fstab greșit

Cine are acces fizic la un calculator cu discul necriptat poate face orice, ceea ce e util la reparații și e un motiv pentru criptarea discului.
1. În GRUB, \`e\` pe intrarea obișnuită, adaugi \`init=/bin/bash\` la sfârșitul liniei \`linux\`, Ctrl+X.
2. \`mount -o remount,rw /\`, pentru că partiția e montată doar pentru citire.
3. Repari: \`passwd student\` sau \`nano /etc/fstab\`.
4. \`sync\`, apoi \`exec /sbin/init\` sau repornire forțată.

### Reparare dintr-un sistem live

Când GRUB nu mai pornește, intri în sistemul instalat dintr-un stick live, cu chroot. Numele partițiilor sunt cele din exemplul de la [9.3]; verifică-le pe ale tale cu lsblk:
~~~bash
sudo mount /dev/sda3 /mnt
sudo mount /dev/sda1 /mnt/boot/efi
for d in dev proc sys run; do sudo mount --rbind /$d /mnt/$d; done
sudo chroot /mnt
grub-install          # pe BIOS: grub-install /dev/sda
update-grub
exit
~~~

\`chroot\` face ca \`/mnt\` să devină \`/\` pentru comenzile care urmează. Directoarele montate cu \`--rbind\` le dau acces la dispozitive și la kernelul care rulează. Pe UEFI, \`/sys\` trebuie să conțină și variabilele firmware-ului, deci sistemul live trebuie pornit tot în mod UEFI.

## Exerciții

### Portretul pornirii
Află dacă sistemul folosește UEFI sau BIOS, ce schemă are discul, ce kernel rulează, cu ce parametri a pornit și care e target-ul implicit.
Rezolvare:
~~~bash
[ -d /sys/firmware/efi ] && echo UEFI || echo BIOS
sudo fdisk -l | grep 'Disklabel type'
uname -r
cat /proc/cmdline
systemctl get-default
~~~
O mașină virtuală VirtualBox cu setările implicite răspunde de obicei BIOS și \`dos\`.

### Ce ține pornirea în loc?
Găsește cele mai lente trei servicii la pornire și spune dacă au întârziat ecranul de autentificare.
Rezolvare:
~~~bash
systemd-analyze blame | head -3
systemd-analyze critical-chain graphical.target
~~~
Un serviciu din prima listă a întârziat pornirea numai dacă apare și în lanțul critic. Acolo, \`@\` arată când a pornit unitatea, iar \`+\` cât a durat.

### Un serviciu care numără
Scrie un script care adaugă data într-un fișier la fiecare 10 secunde și fă-l serviciu, rulat de utilizatorul tău. Verifică dacă e repornit după \`kill -9\`.
Rezolvare:
~~~bash
#!/bin/bash
# /usr/local/bin/ceas.sh, cu chmod +x
while true; do
    date >> "$HOME/ceas.log"
    sleep 10
done
~~~
~~~ini
[Unit]
Description=Ceas de test

[Service]
ExecStart=/usr/local/bin/ceas.sh
User=student
Restart=on-failure

[Install]
WantedBy=multi-user.target
~~~
~~~bash
sudo systemctl daemon-reload
sudo systemctl start ceas
sudo kill -9 "$(systemctl show -p MainPID --value ceas)"
systemctl status ceas
journalctl -u ceas -n 5
~~~
Un proces oprit de SIGKILL e socotit eșuat, deci systemd îl repornește și în status apare alt PID. La sfârșit: \`sudo systemctl stop ceas\` și ștergerea fișierelor.

### Greșeala din unitate
Serviciul de mai sus are în \`ExecStart\` valoarea \`~/ceas.sh > /tmp/log\`. Ce nu e bine?
Rezolvare:
Două lucruri: \`~\` nu e înlocuit, iar \`>\` nu e redirectare, pentru că linia nu trece prin shell. systemd cere cale absolută și refuză unitatea sau trimite \`>\` și \`/tmp/log\` scriptului ca argumente. Ieșirea ajunge oricum în jurnal. Dacă vrei un fișier, folosește \`StandardOutput=append:/tmp/log\` (systemd 240 sau mai nou; pe Ubuntu 18.04 redirectează în script). \`systemd-analyze verify /etc/systemd/system/ceas.service\` semnalează astfel de greșeli.

## Întrebări

? Enumeră etapele de la apăsarea butonului până la ecranul de autentificare.
= Firmware (BIOS sau UEFI, cu POST), bootloader (GRUB), kernel, initramfs, systemd (PID 1), servicii, autentificare.
? De ce are nevoie kernelul de initramfs?
= Conține driverele și uneltele necesare ca să monteze adevăratul \`/\`. Fără ele, kernelul ar trebui să citească driverul de pe discul pe care nu știe încă să-l citească.
? De unde vine limita de 2 TB la MBR?
= Pozițiile sunt memorate pe 32 de biți, în sectoare de 512 octeți: 2^32 × 512 = 2 TiB.
? Ce conține partiția EFI și ce sistem de fișiere are?
= Bootloader-ele, ca fișiere \`.efi\`. Are FAT32, pentru că firmware-ul știe să-l citească.
? Ai modificat \`/etc/default/grub\` și nu s-a schimbat nimic. De ce?
= Trebuie regenerat \`grub.cfg\`: \`sudo update-grub\` pe Debian și Ubuntu, \`grub-mkconfig -o ...\` pe alte distribuții.
? Ce diferență e între \`systemctl start\` și \`systemctl enable\`?
= \`start\` pornește serviciul acum. \`enable\` îl face să pornească la boot. \`enable --now\` le face pe amândouă.
? Ce faci după ce ai editat un fișier \`.service\`?
= \`systemctl daemon-reload\`, apoi \`systemctl restart\` pentru serviciul respectiv.
? Sistemul intră în „emergency mode” după ce ai adăugat un disc. Ce verifici întâi?
= \`/etc/fstab\`: o linie cu UUID greșit sau un disc absent. Opțiunea \`nofail\` evită blocarea.
? Cum citești mesajele de dinaintea unei blocări?
= \`journalctl -b -1\`, eventual cu \`-p err\`. Merge dacă jurnalul e păstrat pe disc.
? Ce face Secure Boot?
= Verifică semnătura programelor încărcate la pornire (bootloader, kernel), ca să nu poată fi înlocuite cu unele modificate.
? Un kernel nou nu pornește. Care e cea mai scurtă cale înapoi?
= În GRUB, „Advanced options” și kernelul anterior, rămas instalat.
`;export{e as default};
