const e=`---
titlu: Rețelistică și Internet
rezumat: Modelul TCP/IP, adresare IP, configurare interfețe, DNS, DHCP, SSH, protocoale web și utilitare de rețea.
termeni: Internet | TCP | UDP | IP | DNS | DHCP | IPv4 | IPv6 | CIDR | switch | router | SSH | scp | rsync | ip | NetworkManager | Netplan | ping | traceroute | nmap | curl | wget | firewall | iptables
---

## 1. Rețele și Internet — concepte de bază

Internetul este ansamblul tuturor rețelelor de pe glob, interconectate între ele — o rețea de rețele.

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

Internet of Things (IoT) — dispozitive conectate la Internet: senzori, termostate, becuri inteligente, camere, vehicule autonome. Estimare: 25+ miliarde de dispozitive IoT.

### Trei adrese, trei roluri

Ca să ajungă la destinație, un mesaj poartă trei feluri de adrese:

| Adresă | Exemplu | Valabilă | Folosită de |
|---|---|---|---|
| MAC | \`08:00:27:4e:66:a1\` | doar în rețeaua locală | switch, placa de rețea |
| IP | \`192.168.1.100\` | de la un capăt la altul | routere |
| port | \`443\` | în interiorul calculatorului | sistemul de operare, ca să găsească programul |

La fiecare router adresele MAC se schimbă, iar adresele IP rămân (cu excepția NAT, mai jos). Un switch nu se uită la IP, un router nu trimite mai departe pe baza MAC-ului.

### De ce toată casa are aceeași adresă

Adresele private ([11.2]) nu circulă pe Internet. Routerul de acasă le înlocuiește, la ieșire, cu adresa lui publică și ține minte cărui calculator îi aparține fiecare conexiune. Mecanismul se numește NAT. Urmarea: poți deschide conexiuni spre exterior, dar cineva din exterior nu poate deschide una spre tine dacă routerul nu redirecționează un port.
~~~terminal
$ ip -br addr show enp0s3
enp0s3           UP             192.168.1.100/24
$ curl -s https://ifconfig.me
86.120.14.7
~~~
Prima e adresa ta în rețeaua locală, a doua e cea sub care te vede Internetul.

### Megabiți și megaocteți

Furnizorii vorbesc în megabiți pe secundă, programele în megaocteți. O conexiune de 300 Mbps descarcă cel mult 300 / 8 = 37,5 MB/s. Latența (timpul dus-întors, măsurat de ping) e altă mărime: o conexiune prin satelit poate avea multă bandă și totuși să pară lentă.

## 2. Modelul TCP/IP și adresarea IP

Stiva de protocoale TCP/IP (4 straturi):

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
  172.16.0.0/12     → 172.16.0.0 - 172.31.255.255
  192.168.0.0/16    → rețele de acasă/mici

IPv6: 128 biți, 8 grupuri de 4 cifre hexazecimale: 2001:0db8:85a3::8a2e:0370:7334/64

### Ce adaugă fiecare strat

Când browserul cere o pagină, cererea HTTP e pusă într-un segment TCP (cu porturile), acesta într-un pachet IP (cu adresele IP), iar pachetul într-un cadru Ethernet (cu adresele MAC). La destinație se despachetează în ordine inversă. Împărțirea permite schimbarea unui strat fără celelalte: treci de pe cablu pe Wi-Fi și browserul nu află.

### Rețea, mască, calcul

\`/24\` spune că primii 24 de biți sunt ai rețelei, iar ceilalți 8 ai calculatorului. Pentru \`192.168.1.130/26\`:
1. Rămân 32 − 26 = 6 biți pentru calculatoare, adică 2^6 = 64 de adrese în fiecare rețea.
2. Rețelele încep din 64 în 64: 0, 64, 128, 192. Adresa 130 e în cea care începe la 128.
3. Adresa rețelei: \`192.168.1.128\`. Broadcast: \`192.168.1.191\`.
4. Prima și ultima adresă nu se dau calculatoarelor, deci rămân 62: de la 129 la 190.

| Prefix | Mască | Adrese pentru calculatoare |
|---|---|---|
| /8 | 255.0.0.0 | 16 777 214 |
| /16 | 255.255.0.0 | 65 534 |
| /24 | 255.255.255.0 | 254 |
| /26 | 255.255.255.192 | 62 |
| /30 | 255.255.255.252 | 2 |

Verificarea se poate face din Python:
~~~terminal
$ python3 -c "import ipaddress as i; print(i.ip_interface('192.168.1.130/26').network)"
192.168.1.128/26
~~~

La ce folosește: calculatorul compară destinația cu rețeaua lui. Dacă e în aceeași rețea, trimite direct. Altfel, trimite la gateway. Cu o mască greșită, vecinii par departe sau cei de departe par vecini, iar conexiunea merge doar pe jumătate.

### Porturi

Un port e un număr între 1 și 65535. Un server ascultă pe unul cunoscut, clientul primește unul oarecare, mare. Sub 1024 doar root (sau un program cu dreptul special) poate asculta.

| Port | Serviciu |
|---|---|
| 22 | SSH |
| 53 | DNS |
| 80, 443 | HTTP, HTTPS |
| 25, 587 | SMTP |
| 3306, 5432 | MySQL, PostgreSQL |

### Cum începe o conexiune TCP

Clientul trimite SYN, serverul răspunde SYN-ACK, clientul confirmă cu ACK. De aici trei răspunsuri posibile, foarte diferite la depanare:
• Conexiunea se stabilește: programul ascultă.
• \`Connection refused\`: calculatorul a răspuns imediat că pe portul acela nu ascultă nimeni. Rețeaua e bună, serviciul e oprit sau pe alt port.
• \`Connection timed out\`: nu a răspuns nimeni. Calculator oprit, adresă greșită sau un firewall care aruncă pachetele.

### IPv6, pe scurt

\`::\` înlocuiește o singură dată un șir de grupuri zero, iar zerourile din fața unui grup se omit: \`2001:0db8:0000:0000:0000:0000:0000:0001\` devine \`2001:db8::1\`. \`::1\` e echivalentul lui 127.0.0.1. Orice interfață are și o adresă care începe cu \`fe80\`, valabilă doar în rețeaua locală; la ping se scrie împreună cu interfața: \`ping fe80::1%eth0\`.

## 3. Configurarea interfețelor de rețea

Comanda ip (înlocuiește ifconfig):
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
  ~~~yaml
  network:
    version: 2
    ethernets:
      eth0:
        dhcp4: true
  ~~~
  sudo netplan apply

• /etc/network/interfaces — configurare clasică Debian
• ifcfg-* files — configurare RHEL/CentOS (/etc/sysconfig/network-scripts/)

### Ieșirea lui \`ip addr\`

~~~terminal
$ ip addr show enp0s3
2: enp0s3: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.100/24 brd 192.168.1.255 scope global dynamic enp0s3
       valid_lft 85411sec preferred_lft 85411sec
    inet6 fe80::a00:27ff:fe4e:66a1/64 scope link
~~~

• \`UP\` înseamnă activată de administrator, \`LOWER_UP\` că există semnal (cablu conectat sau Wi-Fi asociat). \`UP\` fără \`LOWER_UP\`, cu \`NO-CARRIER\`, înseamnă cablu scos.
• \`dynamic\` arată că adresa vine de la DHCP, iar \`valid_lft\` cât mai e valabilă.
• O adresă \`169.254.x.x\` înseamnă că DHCP nu a răspuns.
• \`lo\`, cu 127.0.0.1, e interfața prin care calculatorul vorbește cu el însuși.

Pe sistemele noi numele nu mai sunt \`eth0\`, ci \`enp0s3\` sau \`wlp2s0\`: \`en\` Ethernet, \`wl\` Wi-Fi, apoi poziția pe magistrală. Avantajul e că nu se schimbă de la o pornire la alta. Unde în exemple apare \`eth0\`, pune numele de la tine.

### Tabela de rutare

~~~terminal
$ ip route
default via 192.168.1.1 dev enp0s3 proto dhcp metric 100
192.168.1.0/24 dev enp0s3 proto kernel scope link src 192.168.1.100 metric 100
$ ip route get 8.8.8.8
8.8.8.8 via 192.168.1.1 dev enp0s3 src 192.168.1.100 uid 1000
~~~

Câștigă ruta cea mai specifică (prefixul cel mai lung). \`default\` e folosită când nu se potrivește nimic altceva. Fără ea, rețeaua locală merge, iar Internetul răspunde \`Network is unreachable\`. \`ip route get\` spune direct ce rută se alege pentru o adresă.

### Vechi și nou

| Vechi (net-tools) | Actual (iproute2) |
|---|---|
| \`ifconfig\` | \`ip addr\`, \`ip link\` |
| \`route -n\` | \`ip route\` |
| \`netstat -tulnp\` | \`ss -tulnp\` |
| \`arp -a\` | \`ip neigh\` |

Pachetul net-tools nu mai e instalat implicit pe multe distribuții. Comenzile vechi apar în materiale și merită recunoscute.

### Temporar sau permanent

Ce setezi cu \`ip\` dispare la repornire. E bun pentru teste: dacă te-ai încurcat, repornești. Pentru setări permanente folosești managerul care se ocupă deja de interfață; doi manageri pentru aceeași interfață se vor contrazice.

Adresă fixă cu Netplan (Ubuntu Server):
~~~yaml
network:
  version: 2
  ethernets:
    enp0s3:
      addresses: [192.168.1.50/24]
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses: [1.1.1.1, 8.8.8.8]
~~~

Pe Ubuntu 18.04 ruta implicită se scrie \`gateway4: 192.168.1.1\`; în versiunile noi forma aceasta e depășită. YAML acceptă doar spații, nu Tab, iar alinierea contează. \`sudo netplan try\` aplică și revine singur după 120 de secunde dacă nu confirmi, ceea ce te scapă de un drum până la server când greșești prin SSH.

Aceeași setare cu NetworkManager:
~~~bash
nmcli con mod "Wired connection 1" ipv4.method manual \\
  ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns 1.1.1.1
nmcli con up "Wired connection 1"
~~~

Alege o adresă din afara intervalului împărțit de routerul DHCP, altfel două calculatoare pot ajunge cu aceeași adresă.

## 4. DNS, DHCP și rezoluție de nume

DNS (Domain Name System) — traduce nume de domenii în adrese IP:
  google.com → 142.250.185.78

Fișiere de configurare DNS:
• /etc/resolv.conf — serverele DNS utilizate:
  nameserver 8.8.8.8     → Google DNS
  nameserver 1.1.1.1     → Cloudflare DNS
  search example.com     → domeniu implicit de căutare

• /etc/hosts — mapări locale (au prioritate față de DNS):
  ~~~
  127.0.0.1    localhost
  192.168.1.10 server.local
  ~~~

Comenzile de interogare DNS:
  host google.com              → rezoluție simplă
  dig google.com               → detaliat (tip A — adrese IPv4)
  dig MX google.com            → înregistrări mail exchanger
  dig @8.8.8.8 google.com      → interogare server DNS specific
  nslookup google.com          → interactiv sau dintr-o singură comandă
  dig -x 142.250.185.78        → reverse DNS (IP → nume)

DHCP (Dynamic Host Configuration Protocol) — atribuie automat: IP, mască de rețea, gateway implicit, serverele DNS
  dhclient eth0    → solicită adresă DHCP pentru interfața eth0

/etc/nsswitch.conf — ordinea de rezoluție a numelor:
  hosts: files dns myhostname  → mai întâi /etc/hosts, apoi DNS

### Drumul unui nume

Pentru \`ssh server.local\`, programul nu întreabă direct DNS-ul. Cere bibliotecii C numele, iar aceasta urmează ordinea din \`/etc/nsswitch.conf\`: întâi \`/etc/hosts\`, apoi DNS. dig, \`host\` și nslookup întreabă direct serverul DNS și nu se uită în \`/etc/hosts\`. De aceea \`ping server.local\` poate merge, în timp ce \`dig server.local\` nu găsește nimic. Pentru răspunsul pe care îl primesc programele, folosește \`getent hosts server.local\`.

### resolv.conf nu mai e scris de tine

~~~terminal
$ grep -v '^#' /etc/resolv.conf
nameserver 127.0.0.53
options edns0
~~~

Pe Ubuntu, 127.0.0.53 e systemd-resolved, un serviciu local care ține minte răspunsurile. Fișierul e generat, deci modificările făcute în el se pierd. Serverele reale se văd cu \`resolvectl status\` (pe 18.04, \`systemd-resolve --status\`) și se schimbă din Netplan sau NetworkManager. Memoria se golește cu \`sudo resolvectl flush-caches\`.

### Răspunsul lui dig

~~~terminal
$ dig example.com
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 31337
;; ANSWER SECTION:
example.com.		86400	IN	A	93.184.215.14
;; Query time: 23 msec
;; SERVER: 127.0.0.53#53(127.0.0.53)
~~~

(Adresa poate fi alta când încerci.)

• \`status: NOERROR\` e bine, \`NXDOMAIN\` înseamnă că numele nu există, \`SERVFAIL\` că serverul DNS nu a putut afla.
• \`86400\` e TTL-ul, în secunde: atât timp ceilalți pot folosi răspunsul fără să întrebe din nou. De aceea o schimbare de DNS nu se vede peste tot imediat.
• \`SERVER\` arată cine a răspuns.

  dig +short example.com     → doar răspunsul
  dig +trace example.com     → drumul complet, de la serverele rădăcină

| Tip | Conține |
|---|---|
| A, AAAA | adresa IPv4, respectiv IPv6 |
| CNAME | alt nume pentru același loc |
| MX | serverele de mail ale domeniului |
| NS | serverele DNS ale domeniului |
| TXT | text, folosit la verificări și împotriva spamului |

### Cum primești adresa

DHCP are patru mesaje: Discover (clientul întreabă toată rețeaua cine împarte adrese), Offer (serverul propune una), Request (clientul o cere), Ack (serverul confirmă). Primul e trimis către toți, pentru că în momentul acela clientul nu are adresă și nu știe pe cine să întrebe. Adresa e dată pe o perioadă limitată, iar clientul o reînnoiește pe la jumătatea ei.

Pe sistemele cu NetworkManager, reînnoirea se cere prin \`nmcli con down nume && nmcli con up nume\`. dhclient lipsește din distribuțiile noi.

## 5. SSH și utilitare de rețea

SSH (Secure Shell) — conexiune securizată la distanță:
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
  scp fișier user@host:/cale       → copiere securizată simplă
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
  ufw allow 22/tcp                 → firewall simplificat (Ubuntu)

### Prima conectare

~~~terminal
$ ssh student@192.168.1.50
The authenticity of host '192.168.1.50 (192.168.1.50)' can't be established.
ED25519 key fingerprint is SHA256:Nemku8i/HISuNXyTyErjuy7cSImKMfkwsAYmtxAKpN8.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
~~~

Clientul nu cunoaște serverul și îți arată amprenta cheii lui. Pe server, amprenta se vede cu \`ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub\`. După \`yes\`, cheia e reținută în \`~/.ssh/known_hosts\`.

Dacă mai târziu apare \`REMOTE HOST IDENTIFICATION HAS CHANGED!\`, serverul are altă cheie: a fost reinstalat, adresa a fost dată altui calculator sau cineva s-a așezat la mijloc. Abia după ce afli motivul, \`ssh-keygen -R 192.168.1.50\` șterge cheia veche.

### Fișierul ~/.ssh/config

~~~
Host lab
    HostName 192.168.1.50
    User student
    Port 2222
    IdentityFile ~/.ssh/id_ed25519

Host intern
    HostName 10.0.0.12
    User student
    ProxyJump lab
~~~

\`ssh lab\` înlocuiește toată comanda, iar scp, rsync și \`git\` folosesc același nume. \`ssh intern\` trece prin \`lab\` până la un calculator care nu e accesibil direct.

### Tuneluri

\`ssh -L 8080:localhost:80 user@host\` ascultă pe portul 8080 de la tine și trimite totul la \`localhost:80\`, așa cum se vede de pe server. Un serviciu accesibil doar de pe server se deschide deci la tine la \`http://localhost:8080\`.
  ssh -N -L 5433:db.intern:5432 lab  → doar tunelul, fără shell, spre o bază de date din rețeaua serverului
  ssh -R 9000:localhost:3000 lab     → invers: portul 9000 de pe server duce la aplicația ta de pe 3000
  ssh -D 1080 lab                    → proxy SOCKS prin server

### Copiere: detalii care încurcă

  scp -P 2222 fișier lab:/tmp/       → la scp portul e cu \`P\` mare, la ssh cu \`p\` mic
  scp raport.txt lab:                → în directorul home; fără \`:\` ar face o copie locală numită „lab”
  rsync -avP dir/ lab:copie/         → arată progresul și continuă un transfer întrerupt

### Cine ascultă aici?

~~~terminal
$ sudo ss -tulnp
Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
udp   UNCONN 0      0      127.0.0.53%lo:53         0.0.0.0:*    users:(("systemd-resolve",pid=612,fd=12))
tcp   LISTEN 0      128          0.0.0.0:22         0.0.0.0:*    users:(("sshd",pid=845,fd=3))
tcp   LISTEN 0      80         127.0.0.1:3306       0.0.0.0:*    users:(("mysqld",pid=912,fd=21))
~~~

Adresa locală spune cine poate ajunge la serviciu: \`0.0.0.0\` (sau \`[::]\`) înseamnă din orice rețea, \`127.0.0.1\` doar de pe același calculator. sshd e accesibil din afară, MySQL nu. Literele: \`t\` TCP, \`u\` UDP, \`l\` doar cele care ascultă, \`n\` numere în loc de nume, \`p\` procesul (celelalte procese decât ale tale se văd doar cu sudo).

### curl pentru verificări

  curl -I http://exemplu.ro          → doar antetul răspunsului: codul, tipul, redirectarea
  curl -L -o pagina.html URL         → urmează redirectările și salvează în fișier
  curl -v https://exemplu.ro         → toată conversația: rezolvarea numelui, conectarea, TLS, antetele
  curl -s -o /dev/null -w '%{http_code}\\n' URL  → numai codul de răspuns, pentru scripturi

~~~terminal
$ curl -sI http://github.com
HTTP/1.1 301 Moved Permanently
Content-Length: 0
Location: https://github.com/
~~~

Codurile HTTP: 2xx succes, 3xx mutat în altă parte, 4xx greșeala cererii (401 neautentificat, 403 interzis, 404 inexistent), 5xx greșeala serverului. Codul de ieșire al lui curl e altceva: 6 e nume negăsit, 7 e conexiune refuzată, 28 e timp depășit.

### Firewall, în ordinea corectă

> Atenție: dacă activezi ufw prin SSH fără să permiți întâi portul SSH, îți închizi singur accesul.

~~~bash
sudo ufw allow 22/tcp
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status numbered
~~~

ufw și iptables sunt fețe ale aceluiași filtru din kernel. Pe sistemele noi, regulile stau în nftables și se citesc cu \`sudo nft list ruleset\`. Porturile publicate de Docker trec pe lângă regulile ufw ([14.5]).

nmap se folosește doar pe calculatoarele tale sau cu acordul scris al proprietarului.

## 6. Nu merge rețeaua: pașii

Se verifică de jos în sus, de la cablu la aplicație. Primul pas care eșuează e locul problemei.

| Pas | Comandă | Dacă eșuează |
|---|---|---|
| 1. Există legătură? | \`ip -br link\` | cablu, Wi-Fi oprit, \`sudo ip link set enp0s3 up\` |
| 2. Am adresă? | \`ip -br addr\` | DHCP: router oprit sau rețea greșită |
| 3. Am gateway? | \`ip route\` | lipsește ruta \`default\` |
| 4. Răspunde gateway-ul? | \`ping -c 3 192.168.1.1\` | problemă în rețeaua locală |
| 5. Răspunde Internetul? | \`ping -c 3 1.1.1.1\` | problemă la router sau la furnizor |
| 6. Merg numele? | \`getent hosts example.com\` | DNS: vezi [11.4] |
| 7. Răspunde serviciul? | \`nc -zv example.com 443\` | firewall sau serviciu oprit |
| 8. Răspunde aplicația? | \`curl -v https://example.com\` | certificat, configurare, eroare a serverului |

\`ping -c 3\` trimite trei pachete și se oprește; fără \`-c\` continuă până la Ctrl+C. Un ping fără răspuns nu dovedește că gazda e oprită, pentru că unele rețele blochează ICMP. De aceea există pasul 7.

### Exemplu

Browserul spune „Server not found”.
~~~terminal
$ ping -c 1 1.1.1.1
64 bytes from 1.1.1.1: icmp_seq=1 ttl=57 time=8.41 ms
$ ping -c 1 example.com
ping: example.com: Temporary failure in name resolution
$ dig +short @1.1.1.1 example.com
93.184.215.14
~~~

Pachetele ajung pe Internet, deci cablul, adresa și gateway-ul sunt bune. Alt server DNS răspunde, deci problema e serverul DNS configurat. Se schimbă din NetworkManager sau Netplan.

### Serviciul meu merge la mine, dar nu și de pe alt calculator

1. \`sudo ss -tlnp\`: ascultă pe \`0.0.0.0\` sau doar pe \`127.0.0.1\`? Aplicațiile în dezvoltare pornesc des doar pe 127.0.0.1.
2. \`sudo ufw status\`: e permis portul?
3. Sunteți în aceeași rețea? O mașină virtuală cu NAT nu e accesibilă din afară fără redirecționare de port ([14.4]).

### Unde se oprește drumul

\`traceroute\` (sau \`tracepath\`, care nu cere instalare pe Ubuntu) arată fiecare router. \`* * *\` pe un rând înseamnă că routerul acela nu răspunde la astfel de pachete, nu că e stricat; contează dacă rândurile de după el apar. \`mtr host\` face același lucru continuu și arată unde se pierd pachete.

## Exerciții

### Fișa rețelei tale
Află adresa IP locală cu masca, gateway-ul, serverul DNS și adresa publică.
Rezolvare:
~~~bash
ip -br addr
ip route | awk '/^default/ {print $3}'
resolvectl status | grep 'DNS Servers'
curl -s https://ifconfig.me; echo
~~~
Dacă adresa locală și cea publică diferă, ești în spatele unui NAT.

### Calcul de rețea
Pentru \`172.16.5.200/20\`: care e adresa rețelei, cea de broadcast și câte calculatoare încap? Calculatorul \`172.16.17.3\` e în aceeași rețea?
Rezolvare:
Rămân 12 biți pentru calculatoare: 4096 de adrese, 4094 folosibile. În al treilea octet rețelele merg din 16 în 16 (0, 16, 32), iar 5 e în cea de la 0. Rețeaua e \`172.16.0.0/20\`, broadcast \`172.16.15.255\`. \`172.16.17.3\` e în rețeaua următoare, \`172.16.16.0/20\`, deci se ajunge la el prin gateway.
~~~terminal
$ python3 -c "
import ipaddress as i
n = i.ip_interface('172.16.5.200/20').network
print(n, n.broadcast_address, n.num_addresses - 2, i.ip_address('172.16.17.3') in n)"
172.16.0.0/20 172.16.15.255 4094 False
~~~

### Refuzat sau fără răspuns
Încearcă să te conectezi la un port închis de pe calculatorul tău și la o adresă la care nu răspunde nimeni. Compară mesajele și timpul.
Rezolvare:
~~~terminal
$ nc -zv 127.0.0.1 59999
nc: connect to 127.0.0.1 port 59999 (tcp) failed: Connection refused
$ nc -zv -w 3 192.0.2.1 80
nc: connect to 192.0.2.1 port 80 (tcp) timed out: Operation now in progress
~~~
Primul răspuns vine imediat: calculatorul există, dar nu ascultă nimeni. Al doilea vine după trei secunde (\`-w 3\`). \`192.0.2.0/24\` e un interval rezervat pentru documentație, deci nu răspunde nimeni. Formularea exactă depinde de versiunea lui nc.

### Un server într-o linie
Pornește un server web din directorul curent pe portul 8000, accesibil doar de pe calculatorul tău. Verifică pe ce adresă ascultă și cere o pagină.
Rezolvare:
~~~bash
python3 -m http.server 8000 --bind 127.0.0.1 &
ss -tln | grep 8000
curl -I http://127.0.0.1:8000/
kill %1
~~~
Fără \`--bind 127.0.0.1\` ar asculta pe toate interfețele, iar oricine din rețea ar putea descărca fișierele din director.

### Tunel spre un serviciu ascuns
Pe serverul \`lab\` rulează o aplicație web care ascultă doar pe \`127.0.0.1:3000\`. Cum o deschizi în browserul tău?
Rezolvare:
~~~bash
ssh -N -L 3000:localhost:3000 lab
~~~
Apoi \`http://localhost:3000\` în browser. \`localhost\` din comandă e văzut de pe server. Dacă portul 3000 e ocupat la tine, schimbă primul număr: \`-L 8080:localhost:3000\`.

## Întrebări

? Ce diferență e între adresa MAC, adresa IP și port?
= MAC identifică placa în rețeaua locală, IP-ul identifică gazda pe tot drumul, portul identifică programul de pe gazdă.
? Câte calculatoare încap într-o rețea /26 și de ce?
= 62: 6 biți înseamnă 64 de adrese, minus adresa rețelei și cea de broadcast.
? Ce diferență e între „Connection refused” și „Connection timed out”?
= Refused: gazda a răspuns că nu ascultă nimeni pe port. Timed out: nu a răspuns nimeni, de obicei gazdă oprită sau firewall.
? Merge \`ping 1.1.1.1\`, dar nu merge \`ping example.com\`. Unde e problema?
= La DNS. Conectivitatea IP e bună.
? Ce înseamnă \`0.0.0.0:22\` și \`127.0.0.1:3306\` în ieșirea lui ss?
= Primul serviciu ascultă pe toate interfețele, deci e accesibil din rețea. Al doilea ascultă doar local.
? Ce înseamnă o adresă 169.254.x.x?
= Calculatorul și-a ales-o singur pentru că nu a primit răspuns de la DHCP.
? De ce dig nu găsește un nume pus în \`/etc/hosts\`?
= dig întreabă direct serverul DNS. Programele obișnuite trec prin nsswitch, care se uită întâi în \`/etc/hosts\`; \`getent hosts\` arată răspunsul lor.
? Ce face \`ssh -L 8080:localhost:80 server\`?
= Portul 8080 local duce, prin conexiunea SSH, la portul 80 de pe server.
? Când folosești TCP și când UDP?
= TCP când trebuie să ajungă totul, în ordine (web, SSH, fișiere). UDP când contează timpul mai mult decât o pierdere (voce, jocuri) sau când schimbul e foarte scurt (DNS).
? De ce dai întâi \`ufw allow 22/tcp\` și abia apoi \`ufw enable\`?
= Altfel regula implicită blochează conexiunile noi și pierzi accesul SSH.
? Ce se schimbă la un pachet când trece printr-un router obișnuit?
= Adresele MAC. Adresele IP rămân, cu excepția cazului în care routerul face NAT.
`;export{e as default};
