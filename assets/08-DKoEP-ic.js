const e=`---
titlu: Componente hardware
rezumat: Arhitectura von Neumann, tipuri de sisteme de calcul, CPU, memorie, stocare, plăci de extensie, drivere și monitorizare hardware.
termeni: CPU | RAM | cache | HDD | SSD | NVMe | GPU | driver | modul kernel | lscpu | lspci | lsusb | lsmod | dmesg | PCIe | SATA | arhitectura von Neumann | x86_64 | ARM | MHz | GHz
---

## 1. Arhitectura von Neumann

Arhitectura von Neumann (1945) descrie structura logică a oricărui sistem de calcul modern:

• Unitate de procesare (CPU — Central Processing Unit) — execută instrucțiunile:
  - Unitatea de control — fetch + decode instrucțiuni
  - Unitatea aritmetică/logică (ALU) — execute (operații aritmetice și logice)
  - Registre — memorie ultrarapidă în interiorul CPU

• Unitate de memorie:
  - Memorie RAM (Random Access Memory) — volatilă, rapidă, stochează date și instrucțiunile procesului activ
  - Cache L1/L2/L3 — memorie ultrarapidă integrată în CPU, hierarhic mai mică dar mai rapidă

• Dispozitive de intrare/ieșire (I/O) — tastatură, mouse, monitor, disc, rețea

• Bus de date — magistrala care conectează toate componentele

Ciclul fetch-decode-execute: CPU preia instrucțiunea din memorie (fetch) → o decodifică (decode) → o execută (execute) → repetă.

### De ce există atâtea niveluri de memorie

Memoria rapidă e scumpă și mică, cea mare e lentă. Procesorul ține aproape ce a folosit recent și ce se află lângă. Ordinele de mărime merită reținute (valorile exacte diferă de la un model la altul):

| Nivel | Capacitate tipică | Timp de acces |
|---|---|---|
| registre | sute de octeți | sub 1 ns |
| L1 | 32 până la 64 KB pe nucleu | circa 1 ns |
| L2 | 256 KB până la câțiva MB | câteva ns |
| L3 | 8 până la zeci de MB | 10 până la 40 ns |
| RAM | GB | 60 până la 100 ns |
| SSD NVMe | sute de GB | zeci de µs |
| HDD | TB | 5 până la 10 ms |

Între RAM și un HDD e un factor de aproape o sută de mii. De aceea un calculator care și-a umplut memoria și folosește swap ([10.3]) pare blocat, iar Linux ține în RAM fișierele citite recent.

Același lucru se vede într-un program C: parcurgerea unei matrice mari linie cu linie e de câteva ori mai rapidă decât coloană cu coloană, deși numărul de operații e același. Elementele unei linii sunt vecine în memorie și vin împreună în cache.

### Întreruperi și DMA

Procesorul nu stă să întrebe tastatura dacă s-a apăsat ceva. Dispozitivul îi trimite o întrerupere, iar kernelul rulează rutina potrivită. La transferuri mari, controlerul discului scrie singur în RAM (DMA) și întrerupe procesorul abia la sfârșit. Contoarele se văd în \`/proc/interrupts\`.

## 2. Clasificarea sistemelor de calcul

După dimensiuni și scop:

| Tip | Exemple | Caracteristici |
|---|---|---|
| Supercomputer | IBM Summit, Fugaku | Milioane de nuclee, calcul intensiv |
| Mainframe | IBM Z Series | Disponibilitate 99.9999%, tranzacții bancare |
| Server | Dell PowerEdge, HP ProLiant | Rack, multi-procesor, ECC RAM |
| Desktop | PC tower, All-in-one | Performanță, extensibil |
| Laptop | MacBook, ThinkPad | Portabil, baterie |
| Tablet | iPad, Surface | Ecran tactil, ARM |
| Smartphone | iPhone, Android | ARM, senzori, conectivitate |
| Embedded | Arduino, Raspberry Pi, ESP32 | Scop specific, resurse limitate |
| IoT | Senzori, becuri inteligente | Conectat la Internet, consum mic |

Arhitecturi de procesor:
• x86_64 (amd64) — Intel și AMD, dominant pe desktop/server
• ARM (aarch64) — eficiență energetică, mobile, Apple M1/M2/M3, servere moderne
• RISC-V — arhitectură open source emergentă
• MIPS — folosit în routere (OpenWrt)

### Limitele dintre categorii

Categoriile se suprapun, așa că întrebarea bună e „pentru ce e optimizat?”. Un server nu are neapărat un procesor mai rapid decât un PC de jocuri. Are memorie cu corecție de erori, surse de alimentare duble, discuri care se schimbă în mers și administrare de la distanță: e făcut să nu se oprească.

În tabel, Raspberry Pi și Arduino stau pe același rând, dar sunt de naturi diferite: primul rulează un sistem de operare complet, al doilea un singur program, fără sistem de operare. Diferența e explicată în [15.2].

### Ce schimbă arhitectura pentru tine

Un pachet are în nume arhitectura: \`program_1.0_amd64.deb\` sau \`program_1.0_arm64.deb\`. Pe un Raspberry Pi cu sistem pe 64 de biți ai nevoie de al doilea. \`dpkg --print-architecture\` spune ce acceptă sistemul. Aceeași problemă apare la imaginile Docker făcute pe un Mac cu procesor ARM și pornite pe un server x86_64: \`exec format error\`.

## 3. CPU, memorie RAM și cache

Caracteristici CPU:
• Nuclee (cores) — procesare paralelă (2, 4, 8, 16, 32+ nuclee)
• Thread-uri (fire) — Hyper-Threading (Intel) / SMT (AMD): 2 thread-uri per nucleu
• Frecvența (GHz) — viteza ciclului de tact
• Cache L1/L2/L3 — L1 = cel mai rapid (~32-64KB), L3 = cel mai mare (~8-32MB)
• TDP (Thermal Design Power) — puterea disipată ca căldură

Comanda lscpu afișează detalii: arhitectura, numărul de nuclee, thread-uri, frecvența, cache.

Memoria RAM:
• Volatilă — datele se pierd la oprire
• Tipuri: DDR4, DDR5 (frecvența, bandă de memorie)
• Capacitate: 4GB, 8GB, 16GB, 32GB, 64GB+
• ECC RAM — cu corecție de erori (pentru servere)

Comenzile de monitorizare memorie:
  free -h              → utilizare RAM totală/folosită/liberă/buffere
  cat /proc/meminfo    → informații detaliate despre memorie
  vmstat              → statistici memorie virtuală

### lscpu, rând cu rând

~~~terminal
$ lscpu
Architecture:        x86_64
CPU(s):              8
On-line CPU(s) list: 0-7
Thread(s) per core:  2
Core(s) per socket:  4
Socket(s):           1
Model name:          Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz
CPU MHz:             800.041
CPU max MHz:         3400.0000
CPU min MHz:         400.0000
Virtualization:      VT-x
L1d cache:           32K
L2 cache:            256K
L3 cache:            6144K
~~~

• \`CPU(s): 8\` numără firele, nu nucleele: 1 socket × 4 nuclee × 2 fire. Acesta e numărul pe care îl dau nproc și top.
• Două fire pe un nucleu împart unitățile de calcul. Câștigul e de obicei sub 30%, nu 100%.
• Procesorul merge acum la 800 MHz pentru că e liber și economisește energie. Sub sarcină urcă spre 3400 MHz, iar dacă se încălzește, coboară din nou (throttling). MHz și GHz măsoară același lucru: 1 GHz = 1000 MHz.
• \`Virtualization: VT-x\` spune că poți rula mașini virtuale cu accelerare ([14.1]). La AMD apare \`AMD-V\`. Dacă rândul lipsește, funcția poate fi oprită din UEFI.

Frecvența singură nu compară două procesoare. Un model nou la 3 GHz face mai multă treabă pe tact decât unul vechi la 3 GHz.

### \`free\`, citit corect

~~~terminal
$ free -h
              total        used        free      shared  buff/cache   available
Mem:           7.7G        2.9G        412M        310M        4.4G        4.3G
Swap:          2.0G          0B        2.0G
~~~

\`free\` e 412 MB, dar memoria nu e pe terminate. \`buff/cache\` ține fișiere citite recent și se eliberează când o cere un program. Coloana care contează e \`available\`: 4.3 GB pot fi folosiți fără swap.

\`vmstat 1\` arată evoluția, câte un rând pe secundă. Primul rând e media de la pornire și se ignoră. \`si\` și \`so\` mari înseamnă că memoria chiar s-a terminat.

## 4. Stocare: HDD vs. SSD și interfețe

Hard Disk Drive (HDD):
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
  SAS — pentru servere (mai rapid și mai fiabil decât SATA)

### Viteza maximă și viteza simțită

Cifra de pe cutie e viteza secvențială: un singur fișier mare, citit de la cap la coadă. Pornirea unui sistem sau a unui browser înseamnă mii de fișiere mici, răspândite. Un HDD face cam 100 până la 200 de astfel de citiri pe secundă, pentru că mută capul la fiecare. Un SSD face zeci de mii. De aici diferența uriașă la pornire, deși la copierea unui film raportul e de numai câteva ori.

### M.2 e o formă, NVMe e un protocol

Un SSD în format M.2 poate fi SATA sau NVMe și arată aproape la fel. Unele sloturi acceptă doar un tip. Verifică manualul plăcii de bază înainte să cumperi. În Linux se deosebesc după nume: \`/dev/sda\` pentru SATA, \`/dev/nvme0n1\` pentru NVMe.
~~~terminal
$ lsblk -d -o NAME,SIZE,ROTA,TRAN,MODEL
NAME      SIZE ROTA TRAN MODEL
sda     931.5G    1 sata ST1000LM035-1RK172
nvme0n1 476.9G    0 nvme SAMSUNG MZVLB512HAJQ
~~~
\`ROTA 1\` înseamnă disc cu platane.

### De ce are discul de 1 TB doar 931 GB

Producătorul numără în puteri ale lui 10 (1 TB = 10^12 octeți), iar lsblk în puteri ale lui 2 (1 GiB = 2^30 octeți). 10^12 / 2^30 = 931. Nu lipsește nimic. \`df -H\` afișează în puteri ale lui 10, \`df -h\` în puteri ale lui 2.

### Sănătatea discului

  sudo smartctl -H /dev/sda        → verdictul general (pachetul smartmontools)
  sudo smartctl -a /dev/sda        → toate valorile, inclusiv orele de funcționare
  sudo hdparm -t /dev/sda          → viteză de citire secvențială, fără să scrie nimic
  systemctl status fstrim.timer    → anunțarea periodică a SSD-ului despre blocurile libere (TRIM)

La un HDD, creșterea lui \`Reallocated_Sector_Ct\` sau \`Current_Pending_Sector\` înseamnă că trebuie copiate datele acum. Un SSD poate ceda fără avertisment. Verdictul „PASSED” nu garantează nimic, deci nu ține loc de copie de rezervă.

## 5. Plăci de extensie, drivere și monitorizare

Plăci de extensie (PCIe):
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
  /proc/cpuinfo        → detalii procesor

### De la placă la driver

Pentru orice dispozitiv, întrebarea e dacă îl vede magistrala și dacă are driver:
~~~terminal
$ lspci -k | grep -A3 -i network
02:00.0 Network controller: Intel Corporation Wireless 8265 / 8275 (rev 78)
	Subsystem: Intel Corporation Dual Band Wireless-AC 8265
	Kernel driver in use: iwlwifi
	Kernel modules: iwlwifi
~~~

• Dispozitivul nu apare deloc în lspci: nu e alimentat, nu e bine fixat sau e oprit din UEFI.
• Apare, dar lipsește \`Kernel driver in use\`: nu are driver încărcat.
• Are driver, dar nu merge: caută mesajele lui cu \`sudo dmesg | grep iwlwifi\`. O cauză frecventă e lipsa firmware-ului, cu mesajul \`Direct firmware load ... failed\`; se rezolvă cu pachetul \`linux-firmware\` (pe Debian, \`firmware-iwlwifi\` și altele).

La USB, urmărește kernelul în timp ce conectezi dispozitivul:
~~~terminal
$ sudo dmesg -w
[ 5123.881] usb 1-2: new high-speed USB device number 7 using xhci_hcd
[ 5124.033] usb-storage 1-2:1.0: USB Mass Storage device detected
[ 5125.052] sd 3:0:0:0: [sdb] 30277632 512-byte logical blocks: (15.5 GB/14.4 GiB)
[ 5125.060]  sdb: sdb1
~~~
Stick-ul a devenit \`/dev/sdb\`, cu o partiție, \`/dev/sdb1\`. Dacă nu apare niciun rând, problema e la cablu, la port sau la dispozitiv.

### Module: dependențe și blocare

\`modprobe\` încarcă și modulele de care depinde cel cerut. Un modul folosit nu poate fi scos (\`Module is in use\`); coloana a treia din lsmod spune de câte ori e folosit și de cine.

Pentru ca un driver să nu se mai încarce la pornire:
~~~bash
echo 'blacklist nouveau' | sudo tee /etc/modprobe.d/blacklist-nouveau.conf
sudo update-initramfs -u
~~~
A doua comandă (Debian și Ubuntu) reface initramfs, din care modulul s-ar putea încărca înainte să fie citit \`/etc\`. Vezi [9.4].

Temperatura din \`sensors\` spune de ce un laptop merge încet după zece minute de lucru: peste 90 de grade, procesorul își scade frecvența. Curățarea ventilatorului ajută mai mult decât reinstalarea sistemului.

## Exerciții

### Fișa hardware
Scrie un raport cu: modelul procesorului, numărul de nuclee și de fire, RAM-ul total, discurile cu tipul lor (HDD sau SSD) și driverul plăcii de rețea.
Rezolvare:
~~~bash
lscpu | grep -E 'Model name|Core|Thread|Socket'
free -h | awk '/^Mem/ {print "RAM:", $2}'
lsblk -d -o NAME,SIZE,ROTA,TRAN,MODEL
lspci -k | grep -A3 -iE 'ethernet|network'
~~~
Numărul de nuclee e \`Core(s) per socket\` × \`Socket(s)\`; firele, rezultatul înmulțit cu \`Thread(s) per core\`. Într-o mașină virtuală, \`ROTA\` poate fi 1 și pe un SSD, pentru că discul virtual nu declară tipul celui real.

### Ce s-a întâmplat la conectare?
Conectează un stick USB și află, doar din terminal: numele dispozitivului, capacitatea și viteza portului.
Rezolvare:
~~~bash
sudo dmesg | tail
lsblk
lsusb -t
~~~
dmesg arată numele și capacitatea. \`lsusb -t\` arată viteza la sfârșitul fiecărui rând: \`480M\` e USB 2.0, \`5000M\` e USB 3.0. Un stick USB 3.0 care apare la 480M e într-un port vechi sau folosește un cablu vechi.

### Cache-ul la lucru
Citește de două ori același fișier mare și măsoară timpul. Explică diferența.
Rezolvare:
~~~terminal
$ time cat ubuntu.iso > /dev/null
real	0m4.812s
$ time cat ubuntu.iso > /dev/null
real	0m0.391s
~~~
A doua oară fișierul vine din RAM. \`free -h\` arată că \`buff/cache\` a crescut cu mărimea fișierului. Pentru a repeta experimentul, golești cache-ul cu \`sync; echo 3 | sudo tee /proc/sys/vm/drop_caches\` (nu pierde date, doar încetinește temporar sistemul).

## Întrebări

? Ce sunt cele patru componente din arhitectura von Neumann și ce au în comun datele cu instrucțiunile?
= Unitatea de procesare, memoria, dispozitivele de intrare/ieșire și magistrala care le leagă. Datele și instrucțiunile stau în aceeași memorie.
? De ce e accesul la RAM o problemă pentru procesor?
= Durează zeci de nanosecunde, adică sute de cicluri de tact. De aceea există cache-urile L1, L2 și L3.
? lscpu arată 8 CPU și 2 thread-uri per nucleu. Câte nuclee are procesorul?
= Patru nuclee fizice (dacă are un singur socket).
? \`free\` arată 200 MB liberi din 8 GB. E o problemă?
= Nu neapărat. Contează coloana \`available\`; restul e folosit drept cache și se eliberează la cerere.
? Un SSD M.2 e întotdeauna NVMe?
= Nu. M.2 e forma conectorului; SSD-ul poate folosi SATA sau NVMe.
? De ce apare un disc de 1 TB cu 931 GB?
= Producătorul socotește în puteri ale lui 10, sistemul în puteri ale lui 2. E aceeași capacitate.
? Cum afli ce driver folosește placa de rețea?
= \`lspci -k\`, rândul „Kernel driver in use”. Pentru o placă USB, \`lsusb -t\`.
? Ce diferență e între modprobe și lsmod?
= modprobe încarcă sau descarcă un modul, împreună cu dependențele. lsmod arată modulele încărcate.
`;export{e as default};
