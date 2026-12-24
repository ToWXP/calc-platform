const e=`---
titlu: Administrarea stocării
rezumat: Tipuri de discuri, partiționare, formatare, montare, monitorizarea spațiului, LVM, RAID și backup cu rsync.
termeni: HDD | SSD | NVMe | fdisk | gdisk | parted | gparted | mkfs | ext4 | Btrfs | XFS | mount | umount | fstab | UUID | df | du | lsblk | LVM | PV | VG | LV | RAID | mdadm | rsync | swap
---

## 1. Tipuri de discuri: HDD și SSD

Hard Disk Drive (HDD):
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

NVMe vs SATA: NVMe folosește interfața PCIe direct, eliminând overhead-ul protocolului SATA, rezultând viteze de 5-10x mai mari față de SSD SATA.

### Cum le numește Linux

| Nume | Ce este |
|---|---|
| \`/dev/sda\`, \`/dev/sdb\` | discuri SATA, SAS sau USB, în ordinea detectării |
| \`/dev/sda1\` | prima partiție de pe \`sda\` |
| \`/dev/nvme0n1\` | primul SSD NVMe |
| \`/dev/nvme0n1p1\` | prima lui partiție (cu \`p\` între nume și număr) |
| \`/dev/vda\` | disc virtual, într-o mașină KVM |
| \`/dev/mapper/vg0-lv_home\` | volum LVM sau disc criptat |
| \`/dev/loop0\` | un fișier prezentat ca disc |

Literele se dau în ordinea în care răspund discurile, deci \`sdb\` de ieri poate fi \`sdc\` azi. Înainte de orice operație care scrie, identifică discul după mărime, model și serie:
~~~terminal
$ lsblk -o NAME,SIZE,FSTYPE,MOUNTPOINT,MODEL,SERIAL
NAME     SIZE FSTYPE MOUNTPOINT MODEL           SERIAL
sda    476.9G                   Samsung_SSD_860 S3Z9NB0K123456A
├─sda1   512M vfat   /boot/efi
├─sda2     4G swap   [SWAP]
└─sda3 472.5G ext4   /
sdb     14.4G                   DataTraveler    60A44C413A
└─sdb1  14.4G vfat   /media/student/STICK
~~~

Un SSD nu șterge fizic blocurile unui fișier la rm; află de ele prin TRIM ([8.4]). Din acest motiv recuperarea datelor șterse e mult mai greu de făcut pe SSD decât pe HDD.

## 2. Partiționare

Partiționarea împarte un disc fizic în zone independente (partiții), fiecare putând fi formatată și montată separat.

Schema MBR (Master Boot Record):
• Max 4 partiții primare
• Sau 3 primare + 1 extinsă (care conține partiții logice la nesfârșit)
• Limitat la discuri de max 2TB

Schema GPT (GUID Partition Table):
• Implicit max 128 partiții (tabela standard are 128 de locuri, vezi [9.3])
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

  lsblk              → afișează structura discurilor și a partițiilor în formă arborescentă

### Exersează pe un fișier, nu pe disc

> Atenție: fdisk, gdisk, \`parted\` și mkfs aplicate discului greșit distrug datele de pe el. Pentru exerciții folosește un fișier sau o mașină virtuală, nu discul calculatorului.

Un fișier se comportă ca un disc, iar uneltele nu fac diferența:
~~~terminal
$ truncate -s 200M disc.img
$ fdisk disc.img
Command (m for help): g
Created a new GPT disklabel (GUID: 5C1A...).
Command (m for help): n
Partition number (1-128, default 1):
First sector (2048-409566, default 2048):
Last sector, +/-sectors or +/-size{K,M,G,T,P}: +100M
Created a new partition 1 of type 'Linux filesystem' and of size 100 MiB.
Command (m for help): w
The partition table has been altered.
~~~

Se vede și limita de 128 în întrebarea lui fdisk. Pașii sunt aceiași pe un disc adevărat, cu sudo și \`/dev/sdX\`:
  g  → tabelă GPT nouă (\`o\` pentru MBR)
  n  → partiție nouă; \`+100M\` dă mărimea
  t  → schimbă tipul, de exemplu în EFI sau swap
  d  → șterge o partiție din tabelă
  p  → afișează ce urmează să fie scris
  w  → scrie; până aici nu s-a schimbat nimic
  q  → iese fără să scrie

Dacă după \`w\` apare că kernelul folosește încă tabela veche, discul are o partiție montată. \`sudo partprobe\` sau o repornire o recitește.

### O singură partiție sau /home separat?

Cu \`/home\` separat, poți reinstala sistemul fără să atingi datele, iar un utilizator care umple discul nu blochează serviciile. Prețul e că spațiul liber se împarte: \`/\` poate fi plină în timp ce \`/home\` are 200 GB liberi. Pentru un laptop, o singură partiție e în regulă. Pe servere se separă des \`/var\`, unde cresc log-urile. LVM ([10.5]) reduce dilema, pentru că mărimile se pot ajusta.

## 3. Formatare și tipuri de sisteme de fișiere

Formatarea creează un sistem de fișiere pe o partiție (șterge toate datele!):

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
  tune2fs -l /dev/sda3    → afișează parametrii ext4

### Ce face mkfs de fapt

mkfs scrie structurile goale: tabela de inode-uri, harta blocurilor libere, jurnalul. Nu șterge conținutul vechi bloc cu bloc, dar pierde harta lui, deci pentru tine datele nu mai există. Partiționarea și formatarea sunt pași diferiți: întâi împarți discul, apoi pui câte un sistem de fișiere pe fiecare parte.

~~~terminal
$ truncate -s 100M fs.img
$ mkfs.ext4 -L PROBA fs.img
Creating filesystem with 102400 1k blocks and 25688 inodes
Filesystem UUID: 8c0b6b2e-5a0e-4d7e-9a55-0c6e3f0b9a11
Writing inode tables: done
Creating journal (4096 blocks): done
Writing superblocks and filesystem accounting information: done
$ file fs.img
fs.img: Linux rev 1.0 ext4 filesystem data, UUID=8c0b6b2e-..., volume name "PROBA" (extents) (64bit) (large files) (huge files)
~~~

Numărul de inode-uri se stabilește acum și la ext4 nu se mai poate schimba. Milioane de fișiere mici îl pot epuiza cu discul pe jumătate gol; vezi \`df -i\` la [10.5].

ext4 păstrează implicit 5% din spațiu pentru root, ca sistemul să poată lucra și cu discul plin. Pe o partiție mare, doar cu date, se poate reduce cu \`sudo tune2fs -m 1 /dev/sdb1\`.

### Swap

Swap-ul e spațiu pe disc folosit când RAM-ul nu ajunge. Kernelul mută acolo pagini de memorie nefolosite de mult. Nu înlocuiește RAM-ul: e de sute sau mii de ori mai lent, dar împiedică oprirea bruscă a programelor. Pentru hibernare trebuie să încapă conținutul memoriei. Poate fi și un fișier, mai ușor de redimensionat decât o partiție:
~~~bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
swapon --show
~~~

Ca să rămână după repornire, se adaugă în fstab linia \`/swapfile none swap sw 0 0\`. Permisiunile 600 contează: în swap ajung bucăți din memoria tuturor programelor.

### Verificarea

> Atenție: \`fsck\` pe o partiție montată cu drept de scriere o poate strica. Demonteaz-o întâi. Pentru \`/\`, verificarea se face la pornire sau dintr-un sistem live.

\`fsck -n\` doar verifică, fără să repare. Dacă fsck găsește fișiere fără nume, le pune în \`lost+found\`. Erori care reapar după fiecare reparație arată un disc care cedează: copiază datele și verifică \`smartctl\` ([8.4]).

## 4. Montare și /etc/fstab

Montarea atașează o partiție/dispozitiv la un punct de montare (un director) din ierarhia de fișiere.

Montare manuală:
  mount /dev/sda3 /mnt/punct    → montare
  mount -t ext4 /dev/sda3 /mnt  → cu tipul specificat explicit
  umount /mnt/punct              → demontare (sau umount /dev/sda3)
  umount -l /mnt/punct           → lazy unmount (demontare amânată)

/etc/fstab — definește montările automate la boot:

~~~
# dispozitiv  punct    FS      opțiuni            dump fsck
UUID=abc123   /        ext4    errors=remount-ro  0    1
UUID=def456   /home    ext4    defaults           0    2
UUID=ghi789   swap     swap    sw                 0    0
/dev/sr0      /media   iso9660 ro,noauto          0    0
~~~

  mount -a            → montează toate intrările din fstab
  blkid /dev/sda3     → afișează UUID-ul partiției

Opțiuni mount frecvente:
  defaults    → rw, suid, dev, exec, auto, nouser, async
  ro          → read-only
  noexec      → fișierele nu pot fi executate
  nosuid      → biții SUID/SGID ignorați
  noatime     → nu actualizează atime (mai rapid)

Se preferă UUID în fstab față de /dev/sdX (numele pot schimba ordinea la boot).

### O montare completă

~~~terminal
$ sudo mkdir -p /mnt/date
$ sudo mount /dev/sdb1 /mnt/date
$ findmnt /mnt/date
TARGET    SOURCE    FSTYPE OPTIONS
/mnt/date /dev/sdb1 ext4   rw,relatime
$ sudo umount /mnt/date
umount: /mnt/date: target is busy.
$ sudo lsof +f -- /mnt/date
COMMAND  PID    USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
bash    4410 student  cwd    DIR   8,17     4096    2 /mnt/date
~~~

„Target is busy” înseamnă că un proces are un fișier deschis acolo sau se află în director. Aici e un shell (\`cwd\`), poate chiar al tău: \`cd ~\`, apoi încearcă din nou. \`umount -l\` ascunde problema, nu o rezolvă; scrierile neterminate continuă în fundal, deci nu scoate stick-ul după el.

Dacă directorul de montare conținea fișiere, ele dispar din vedere până la demontare, dar nu sunt șterse. Ocupă în continuare spațiu, ceea ce explică uneori un disc plin fără motiv vizibil.

La un stick, scrierile se fac întâi în memorie. \`umount\` (sau \`sync\`) așteaptă să ajungă pe stick. De aceea copierea pare instantanee, iar demontarea durează.

### Un stick pe care nu poți scrie

FAT32, exFAT și NTFS nu au proprietari Linux. La montare se alege unul pentru toate fișierele. Montat de mână cu sudo, stick-ul aparține lui root:
~~~bash
sudo mount -o uid=1000,gid=1000,umask=022 /dev/sdb1 /mnt/date
~~~
La o partiție ext4 opțiunea \`uid\` nu există; acolo se folosește chown pe fișiere.

### fstab, câmp cu câmp

Pentru linia \`UUID=def456 /home ext4 defaults 0 2\`:
1. ce se montează, după UUID (sau \`LABEL=PROBA\`)
2. unde
3. tipul sistemului de fișiere
4. opțiunile, separate prin virgulă, fără spații
5. \`dump\`, nefolosit azi: 0
6. ordinea verificării cu fsck: 1 pentru \`/\`, 2 pentru restul, 0 pentru „niciodată” (swap, discuri de rețea, XFS)

> Atenție: o greșeală în fstab poate opri pornirea în „emergency mode”. Verifică înainte de repornire, cu cele două comenzi de mai jos.

~~~terminal
$ sudo findmnt --verify
Success, no errors or warnings detected
$ sudo mount -a
~~~

\`mount -a\` fără niciun mesaj e semn bun. Pentru discuri care pot lipsi (stick, disc extern), adaugă \`nofail\`, ca pornirea să continue fără ele. O linie sigură:
~~~
UUID=1b2c-...  /mnt/date  ext4  defaults,nofail,noatime  0  2
~~~

Dacă ai repornit deja și ai ajuns în emergency mode, partiția \`/\` e uneori montată doar pentru citire: \`mount -o remount,rw /\`, corectezi fișierul, repornești.

## 5. Monitorizare spațiu, LVM, RAID și backup

Monitorizarea spațiului:
  df -h               → spațiu pe toate partițiile montate (human-readable)
  du -sh director/    → spațiu ocupat de un director
  du -h --max-depth=1 /   → top directoare de la rădăcină
  lsblk               → structura discurilor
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
  rsync -av --delete /sursă/ /dest/         → șterge din dest ce nu e în sursă (mirror)

### Discul e plin. Cine l-a umplut?

~~~terminal
$ df -h /
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda3       465G  441G     0 100% /
$ sudo du -xh --max-depth=1 / 2>/dev/null | sort -h | tail -4
12G     /usr
48G     /home
376G    /var
441G    /
$ sudo du -xh --max-depth=1 /var | sort -h | tail -2
372G    /var/log
376G    /var
~~~

Se coboară din director în director până la vinovat. \`-x\` rămâne pe aceeași partiție, deci nu numără \`/proc\` sau discurile montate. \`Avail\` e 0 deși 465 − 441 = 24: sunt cei 5% rezervați lui root ([10.3]).

Dacă df și du nu se potrivesc:

| Situație | Cauză | Verificare |
|---|---|---|
| df spune plin, du găsește mult mai puțin | un proces ține deschis un fișier șters | \`sudo lsof +L1\`, apoi repornești serviciul |
| la fel, dar fără fișiere șterse | fișiere ascunse sub un punct de montare | demontezi și te uiți în director |
| \`No space left on device\`, dar df arată loc liber | s-au terminat inode-urile | \`df -i\` |

> Atenție: nu șterge un log uriaș folosit de un serviciu. Golește-l: \`sudo truncate -s 0 /var/log/nume.log\`. Spațiul se eliberează imediat, iar serviciul scrie mai departe. Apoi caută de ce a crescut și verifică logrotate.

Locuri în care se strâng gigabytes: \`/var/log\`, \`/var/cache/apt\` (\`sudo apt clean\`), jurnalul systemd (\`journalctl --vacuum-size=200M\`), imaginile Docker (\`docker system df\`), \`~/.cache\`.

### LVM, pas cu pas

Un grup de volume (VG) e un rezervor comun, în care pui discuri și din care iei bucăți:
~~~terminal
$ sudo pvcreate /dev/sdb /dev/sdc
$ sudo vgcreate vg0 /dev/sdb /dev/sdc
$ sudo lvcreate -L 20G -n lv_home vg0
$ sudo mkfs.ext4 /dev/vg0/lv_home
$ sudo vgs
  VG  #PV #LV #SN Attr   VSize  VFree
  vg0   2   1   0 wz--n- 39.99g 19.99g
~~~

> Atenție: \`pvcreate\` pregătește discul pentru LVM și face inaccesibile datele existente pe el.

Când \`/home\` se umple, îl mărești fără să-l demontezi, cât timp \`VFree\` arată loc:
~~~bash
sudo lvextend -r -L +10G /dev/vg0/lv_home
~~~

\`-r\` mărește și sistemul de fișiere, deci ține loc și de \`resize2fs\`, și de \`xfs_growfs\`. Fără el, volumul e mai mare, dar df arată aceeași mărime. Micșorarea e mai delicată: sistemul de fișiere trebuie demontat și redus înaintea volumului, iar XFS nu se poate micșora deloc.

Un snapshot păstrează starea unui volum la un moment dat, de exemplu înaintea unei actualizări: \`sudo lvcreate -s -L 5G -n inainte /dev/vg0/lv_home\`. Cei 5 GB sunt pentru diferențe; dacă se umplu, snapshot-ul devine inutilizabil. E un punct de întoarcere pe același disc, nu o copie de rezervă.

### RAID: câtă capacitate rămâne

Pentru patru discuri de câte 4 TB:

| Nivel | Capacitate | Suportă pierderea a |
|---|---|---|
| RAID 0 | 16 TB | niciunuia: se pierde tot |
| RAID 1 | 4 TB | trei discuri |
| RAID 5 | 12 TB | un disc |
| RAID 6 | 8 TB | două discuri |
| RAID 10 | 8 TB | un disc sigur, două dacă sunt din perechi diferite |

RAID 10 e o împărțire (RAID 0) peste perechi în oglindă (RAID 1): fără calcul de paritate, deci mai rapid la scriere decât RAID 5.

~~~terminal
$ cat /proc/mdstat
md0 : active raid1 sdc1[1] sdb1[0]
      976630464 blocks super 1.2 [2/2] [UU]
~~~

\`[UU]\` înseamnă că ambele discuri sunt bune, \`[U_]\` că unul lipsește. Matricea merge în continuare, așa că trebuie să afli din monitorizare, nu din întâmplare. La RAID 5 cu discuri mari, reconstrucția durează ore sau zile, iar o a doua defecțiune în timpul ei pierde tot.

### RAID nu e copie de rezervă

RAID te apără de un disc defect. Nu te apără de \`rm\`, de un program care strică un fișier, de un virus, de furt sau de incendiu: greșeala se scrie instantaneu pe toate discurile. Regula 3-2-1: trei copii, pe două feluri de suport, una în altă clădire. O copie din care nu ai încercat niciodată să restaurezi e doar o presupunere.

### rsync și bara de la sfârșit

  rsync -av poze /backup/         → creează /backup/poze
  rsync -av poze/ /backup/        → pune conținutul direct în /backup
  rsync -avn --delete a/ b/       → \`-n\` arată ce ar face, fără să schimbe nimic

> Atenție: \`--delete\` cu sursa și destinația inversate sau cu o sursă goală (disc nemontat) șterge copia de rezervă. Rulează întâi cu \`-n\`.

rsync trimite doar diferențele, deci a doua rulare e rapidă. Automatizarea și păstrarea mai multor versiuni sunt în [13.5].

## Exerciții

### Un disc într-un fișier
Creează un fișier de 100 MB, formatează-l ext4, montează-l, scrie în el, demontează-l. Verifică ce s-a întâmplat cu fișierul scris.
Rezolvare:
~~~terminal
$ truncate -s 100M disc.img
$ mkfs.ext4 -q disc.img
$ sudo mkdir -p /mnt/proba
$ sudo mount -o loop disc.img /mnt/proba
$ df -h /mnt/proba
Filesystem      Size  Used Avail Use% Mounted on
/dev/loop12      93M  1.6M   85M   2% /mnt/proba
$ echo salut | sudo tee /mnt/proba/test.txt
salut
$ sudo umount /mnt/proba
$ ls /mnt/proba
$ sudo mount -o loop disc.img /mnt/proba && cat /mnt/proba/test.txt
salut
~~~
După demontare, directorul e gol, dar fișierul există în \`disc.img\`. Cei 100 MB apar ca 93 pentru că o parte e ocupată de inode-uri și jurnal, iar din rest 5% sunt rezervați. Valorile exacte pot diferi. La sfârșit: \`sudo umount /mnt/proba\` și \`rm disc.img\`.

### Umple discul de probă
Cu discul de mai sus montat, umple-l și observă diferența dintre \`Used\` și \`Avail\`. Apoi șterge fișierul în timp ce un proces îl ține deschis.
Rezolvare:
~~~bash
sudo chown "$USER" /mnt/proba
dd if=/dev/zero of=/mnt/proba/mare bs=1M      # se oprește cu „No space left on device”
df -h /mnt/proba
tail -f /mnt/proba/mare > /dev/null &
rm /mnt/proba/mare
df -h /mnt/proba        # tot plin
sudo lsof +L1 /mnt/proba
kill %1
df -h /mnt/proba        # spațiul a revenit
~~~
Cât timp \`tail\` ține fișierul deschis, inode-ul și blocurile lui rămân ocupate, deși numele a dispărut. \`of=\` indică aici un fișier; cu dd verifică de fiecare dată destinația, pentru că scrie fără să întrebe.

### O linie de fstab
Ai o partiție \`/dev/sdb1\`, ext4, pe un disc extern care nu e mereu conectat. Vrei s-o montezi în \`/mnt/backup\`, fără programe executabile. Scrie pașii și linia.
Rezolvare:
~~~bash
sudo mkdir -p /mnt/backup
sudo blkid /dev/sdb1
echo 'UUID=<cel afișat de blkid>  /mnt/backup  ext4  defaults,noexec,nosuid,nofail  0  2' | sudo tee -a /etc/fstab
sudo findmnt --verify
sudo mount -a
findmnt /mnt/backup
~~~
\`tee -a\` adaugă la sfârșit. Fără \`-a\` ar înlocui tot fișierul. UUID-ul se scrie fără paranteze și fără ghilimele.

### Alege nivelul RAID
Un server are șase discuri de 2 TB. Datele nu trebuie să se piardă dacă cedează două discuri oarecare. Ce nivel alegi și câtă capacitate rămâne?
Rezolvare:
RAID 6: (6 − 2) × 2 TB = 8 TB, rezistă la oricare două discuri. RAID 10 ar da 6 TB și ar rezista la două discuri doar dacă nu sunt din aceeași pereche. În ambele cazuri mai e nevoie de o copie de rezervă în altă parte.

### Copie cu rsync, întâi pe uscat
Copiază \`~/Documente\` în \`/mnt/backup/Documente\`, astfel încât la destinație să fie exact ce e la sursă. Arată cum verifici înainte.
Rezolvare:
~~~bash
rsync -avn --delete ~/Documente/ /mnt/backup/Documente/
rsync -av  --delete ~/Documente/ /mnt/backup/Documente/
~~~
Bara de la sfârșitul sursei înseamnă „conținutul”. Liniile \`deleting ...\` din prima rulare arată ce ar dispărea de la destinație.

## Întrebări

? Care sunt pașii de la un disc nou la un director în care poți scrie, montat și după repornire?
= Partiționare (fdisk sau gdisk), formatare (\`mkfs\`), crearea directorului, montare, apoi o linie în \`/etc/fstab\` cu UUID-ul, verificată cu \`mount -a\`.
? De ce se folosește UUID în fstab și nu \`/dev/sdb1\`?
= Literele se dau în ordinea detectării și se pot schimba. UUID-ul aparține sistemului de fișiere și rămâne același.
? umount spune „target is busy”. Ce faci?
= Găsești procesul cu \`lsof +f -- /punct\` sau \`fuser -vm /punct\`, îl închizi sau ieși din director, apoi încerci din nou.
? df arată 100%, dar du găsește mult mai puțin. De ce?
= De obicei un proces ține deschis un fișier șters: \`lsof +L1\`. Altă cauză: fișiere ascunse sub un punct de montare.
? „No space left on device” cu spațiu liber în \`df -h\`. Ce verifici?
= \`df -i\`: s-au terminat inode-urile, din cauza unui număr foarte mare de fișiere mici.
? De ce nu e RAID 1 o copie de rezervă?
= O ștergere sau o corupere se scrie imediat pe ambele discuri. RAID acoperă doar defectarea unui disc.
? Câtă capacitate dau patru discuri de 4 TB în RAID 5? Dar în RAID 6?
= 12 TB, respectiv 8 TB.
? Ce face \`-r\` la lvextend?
= Mărește și sistemul de fișiere, nu doar volumul logic.
? Ce diferență e între \`rsync -av poze /b/\` și \`rsync -av poze/ /b/\`?
= Prima creează \`/b/poze\`. A doua pune conținutul lui \`poze\` direct în \`/b\`.
? Ce se întâmplă cu fișierele dintr-un director peste care montezi o partiție?
= Rămân pe disc, dar nu se văd până la demontare.
? Ce ține loc de \`w\` la \`parted\`?
= Nimic: \`parted\` aplică imediat fiecare comandă. fdisk așteaptă \`w\`.
`;export{e as default};
