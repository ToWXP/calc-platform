const e=`---
titlu: Securitatea sistemului
rezumat: Triada CIA, criptare simetrică/asimetrică, funcții hash, TLS/HTTPS, autentificare cu chei SSH și bune practici de securitate.
termeni: CIA | confidențialitate | integritate | disponibilitate | criptare simetrică | criptare asimetrică | AES | RSA | Ed25519 | hash | SHA-256 | bcrypt | TLS | HTTPS | certificat | CA | Let's Encrypt | SSH | cheie publică | cheie privată | fail2ban | firewall | openssl
---

## 1. Principii de securitate — Triada CIA

Securitatea informatică se bazează pe 3 proprietăți fundamentale (triada CIA):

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

Securitatea nu urmărește un sistem perfect (imposibil), ci REDUCEREA RISCURILOR.

### Riscul, nu frica

O măsură de securitate răspunde la trei întrebări: ce am de protejat, de cine și ce se întâmplă dacă pierd. Pentru laptopul unui student, pericolele reale sunt pierderea lui, o parolă refolosită pe un site spart și lipsa unei copii de rezervă, nu un atac anume îndreptat împotriva sa. Un server public e altceva: e scanat automat din primele minute, de programe care încearcă parole și vulnerabilități cunoscute.

~~~terminal
$ sudo journalctl -u ssh --since today | grep -c 'Failed password'
1843
~~~

1843 de încercări într-o zi, pe un server despre care nu știe nimeni, e obișnuit. De aceea contează măsurile simple, aplicate peste tot: actualizări, chei SSH, cât mai puține servicii deschise.

### Aceeași problemă, trei proprietăți

| Întâmplare | Ce s-a pierdut | Ce ar fi ajutat |
|---|---|---|
| laptop furat, disc necriptat | confidențialitatea | criptarea discului (LUKS) |
| un fișier descărcat a fost modificat pe drum | integritatea | sumă de control sau semnătură verificată |
| ransomware criptează fișierele | disponibilitatea și, des, confidențialitatea | copie de rezervă deconectată |
| disc defect fără copie | disponibilitatea | RAID și copie de rezervă ([10.5]) |

Măsurile se pot contrazice: un disc criptat a cărui parolă ai uitat-o e confidențial, dar indisponibil.

### Factorul om

Multe breșe încep cu un mesaj care cere o parolă sau cu o parolă refolosită. Un manager de parole și autentificarea în doi pași rezolvă mai mult decât orice opțiune din \`sshd_config\`. Parolele bune sunt lungi, diferite și generate: \`openssl rand -base64 18\` dă una de 24 de caractere.

## 2. Criptare simetrică și asimetrică

Criptarea transformă datele într-o formă ilizibilă (ciphertext) fără cheia de decriptare.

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
Best of both worlds: securitatea asimetrică + viteza simetrică.

### Simetric, din terminal

~~~terminal
$ echo 'examen vineri' > mesaj.txt
$ openssl enc -aes-256-cbc -pbkdf2 -salt -in mesaj.txt -out mesaj.enc
enter AES-256-CBC encryption password:
Verifying - enter AES-256-CBC encryption password:
$ file mesaj.enc
mesaj.enc: openssl enc'd data with salted password
$ openssl enc -d -aes-256-cbc -pbkdf2 -in mesaj.enc
enter AES-256-CBC decryption password:
examen vineri
~~~

Cu parola greșită, răspunsul e \`bad decrypt\`. \`-pbkdf2\` transformă parola în cheie prin mii de pași, ca încercarea multor parole să dureze. Fără el, OpenSSL folosește o metodă veche și avertizează. Opțiunea există de la OpenSSL 1.1.1.

Pentru fișiere obișnuite, \`gpg -c fișier\` face același lucru mai simplu și verifică și integritatea: dacă fișierul criptat a fost modificat, refuză să-l deschidă. \`openssl enc\` nu are această verificare.

### Semnătura, din terminal

~~~terminal
$ openssl genpkey -algorithm ed25519 -out priv.pem
$ openssl pkey -in priv.pem -pubout -out pub.pem
$ openssl pkeyutl -sign -inkey priv.pem -rawin -in mesaj.txt -out sem.bin
$ openssl pkeyutl -verify -pubin -inkey pub.pem -rawin -in mesaj.txt -sigfile sem.bin
Signature Verified Successfully
$ echo x >> mesaj.txt
$ openssl pkeyutl -verify -pubin -inkey pub.pem -rawin -in mesaj.txt -sigfile sem.bin
Signature Verification Failure
~~~
(Necesită OpenSSL 3.)

Semnătura nu ascunde mesajul. Dovedește două lucruri: a fost făcută de posesorul cheii private și mesajul nu s-a schimbat de atunci. Așa verifică apt listele de pachete ([3.5]).

### Ce cheie, pentru ce

| Vreau | Folosesc |
|---|---|
| să-ți trimit ceva doar ție | cheia ta publică, la criptare |
| să citesc ce mi s-a trimis | cheia mea privată |
| să dovedesc că eu am scris | cheia mea privată, la semnare |
| să verific că tu ai scris | cheia ta publică |

Regula: cheia publică face ce poate face oricine, cea privată ce poți face doar tu.

### Cum se ajunge la cheia comună

În TLS 1.3 și în SSH, cheia simetrică nu e trimisă, nici măcar criptată. Cele două părți schimbă valori publice și calculează fiecare aceeași cheie (schimb Diffie-Hellman). Perechea de chei a serverului doar semnează schimbul, ca să dovedească cine e. Avantajul: valorile sunt aruncate după fiecare sesiune, deci cine fură mai târziu cheia privată a serverului nu poate citi conversațiile înregistrate. Proprietatea se numește forward secrecy.

## 3. Funcții hash

O funcție hash produce o amprentă digitală (digest) de dimensiune fixă a datelor de intrare.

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
  openssl dgst -sha256 fișier

### Avalanșa, văzută

~~~terminal
$ echo 'Salut' | sha256sum
5f679d2ea8f37faee7659bdb3d499063e35b523c9ccae5d384b99e64c437aa9e  -
$ echo 'salut' | sha256sum
88de64a41e9441c36bf24601eed66fc8bc52952178403d3cd3cd8c770edd7979  -
~~~

O singură literă, un rezultat fără nicio asemănare. Atenție la \`echo\`: adaugă un sfârșit de rând, care intră și el în calcul. \`echo -n 'text' | sha256sum\` dă alt rezultat decât \`echo 'text' | sha256sum\`, motiv obișnuit pentru care un hash calculat de mână nu se potrivește cu cel de pe un site.

### Verificarea mai multor fișiere

~~~terminal
$ sha256sum acces.log > SUME
$ sha256sum -c SUME
acces.log: OK
$ echo z >> acces.log
$ sha256sum -c SUME
acces.log: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
~~~

O sumă de control luată de pe același site cu fișierul arată doar că descărcarea nu s-a stricat. Cine poate schimba fișierul poate schimba și suma. Dacă vrei să știi că vine de la autor, ai nevoie de o semnătură: distribuțiile publică \`SHA256SUMS\` împreună cu \`SHA256SUMS.gpg\`.

### Hash nu înseamnă criptare

Un text criptat se poate recupera cu cheia. Un hash nu are cheie și nu are drum înapoi. Un site păstrează hash-ul parolei: la autentificare calculează din nou și compară. Dacă un site îți poate trimite prin e-mail parola uitată, o păstrează greșit.

Nici SHA-256 nu e potrivit pentru parole, tocmai pentru că e rapid: o placă video încearcă miliarde pe secundă. bcrypt, Argon2 și yescrypt sunt făcute să dureze și să consume memorie. În plus, fiecare parolă primește un salt, un text aleator păstrat lângă hash. Datorită lui, doi utilizatori cu aceeași parolă au hash-uri diferite, iar tabelele calculate dinainte nu ajută. Formatul din \`/etc/shadow\` e explicat în [5.1].

## 4. TLS/HTTPS și certificate digitale

TLS (Transport Layer Security) — protocolul care criptează comunicația între client și server.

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

Certificatele sunt valabile 90 de zile (perioada se scurtează treptat, până la 45 de zile în 2028). certbot le reînnoiește singur din timp, când a mai rămas cel mult o treime din valabilitate

OpenSSL — tool CLI pentru criptografie:
  openssl s_client -connect google.com:443    → inspectează certificatul TLS
  openssl x509 -in cert.pem -text            → detalii certificat
  openssl genrsa -out privkey.pem 4096       → generare cheie RSA
  openssl req -new -key privkey.pem -out req.csr  → CSR (Certificate Signing Request)

### Ce verifică browserul

La deschiderea unei pagini \`https://\`, clientul verifică patru lucruri și se oprește la primul care nu e în regulă:
1. Numele din adresă e în certificat (câmpul Subject Alternative Name).
2. Data de azi e în perioada de valabilitate.
3. Lanțul de semnături ajunge la o autoritate din lista sistemului.
4. Serverul deține cheia privată corespunzătoare: semnează o valoare nouă la fiecare conexiune.

Lacătul spune că vorbești criptat cu domeniul din bara de adrese. Nu spune că domeniul e cinstit: și \`banca-ta-login.xyz\` poate avea un certificat valid.

### Inspectarea unui certificat

~~~terminal
$ echo | openssl s_client -connect letsencrypt.org:443 -servername letsencrypt.org 2>/dev/null | openssl x509 -noout -subject -issuer -dates
subject=CN = letsencrypt.org
issuer=C = US, O = Let's Encrypt, CN = YE1
notBefore=Dec  7 18:53:16 2026 GMT
notAfter=Mar  7 18:53:15 2027 GMT
~~~

\`echo |\` închide conexiunea imediat, altfel \`s_client\` așteaptă să scrii. \`-servername\` trimite numele dorit, pentru că pe aceeași adresă IP pot sta multe site-uri. Aici se vede și valabilitatea de 90 de zile.

| Eroare | Cauză |
|---|---|
| \`certificate has expired\` | nu s-a reînnoit sau ceasul calculatorului e greșit |
| \`hostname mismatch\` | certificatul e pentru alt nume (de exemplu fără \`www\`) |
| \`unable to get local issuer certificate\` | serverul nu trimite certificatul intermediar sau autoritatea nu e cunoscută |
| \`self-signed certificate\` | semnat cu propria cheie; normal la teste, nu pe un site public |

\`curl -k\` ignoră toate verificările: conexiunea rămâne criptată, dar nu mai știi cu cine. E acceptabil doar la un test pe calculatorul tău.

### Reînnoirea

O durată scurtă limitează pagubele dacă o cheie e furată și obligă la automatizare. Let's Encrypt trece de la 90 la 64 de zile în februarie 2027 și la 45 în februarie 2028. Nu programa deci „o dată la două luni”: \`certbot renew\` se rulează des și hotărăște singur. Pachetul instalează un timer systemd care îl pornește de două ori pe zi. Certbot 4 reînnoiește când a rămas mai puțin de o treime din valabilitate, versiunile mai vechi cu 30 de zile înainte de expirare.
  systemctl list-timers | grep certbot  → există timerul?
  sudo certbot certificates             → certificatele și data expirării
  sudo certbot renew --dry-run          → repetiție generală, fără să schimbe nimic

Let's Encrypt trebuie să se convingă că domeniul e al tău, de obicei cerând un fișier de la server prin portul 80. Dacă portul e închis în firewall, obținerea și reînnoirea eșuează.

### Un certificat de test

~~~bash
openssl req -x509 -newkey rsa:2048 -nodes -keyout k.pem -out c.pem -days 30 -subj '/CN=localhost'
~~~
Emitentul și subiectul sunt aceiași, de aceea browserul avertizează.

## 5. SSH cu chei publice și bune practici de securitate

Autentificarea SSH cu chei publice — mult mai sigură decât parola:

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
  ufw allow 22/tcp
  ufw allow 80/tcp
  ufw enable
• Log-uri pentru auditare: /var/log/auth.log, journalctl -u ssh

### Permisiunile pe care le cere SSH

sshd ignoră cheile, fără să spună clientului de ce, dacă altcineva le-ar putea modifica:

| Cale | Permisiuni |
|---|---|
| directorul home, pe server | fără \`w\` pentru grup și ceilalți |
| \`~/.ssh\` | 700 |
| \`~/.ssh/authorized_keys\` | 600 |
| \`~/.ssh/id_ed25519\` | 600; altfel clientul refuză cheia cu \`UNPROTECTED PRIVATE KEY FILE!\` |

Pentru orice problemă de autentificare: \`ssh -v user@server\` arată ce chei sunt încercate, iar pe server \`sudo journalctl -u ssh -e\` spune motivul refuzului, de exemplu \`bad ownership or modes for directory\`.

### Agentul SSH

Parola cheii ar trebui scrisă la fiecare conectare. ssh-agent ține cheia deblocată în memorie până la sfârșitul sesiunii:
  ssh-add ~/.ssh/id_ed25519  → cere parola o dată
  ssh-add -l                 → ce chei ține agentul
  ssh-keygen -p -f ~/.ssh/id_ed25519  → adaugă sau schimbă parola unei chei existente

Folosește o cheie pentru fiecare calculator, nu aceeași copiată peste tot. Dacă pierzi laptopul, ștergi o singură linie din \`authorized_keys\`.

### Schimbarea configurării sshd fără să rămâi afară

> Atenție: nu închide sesiunea SSH în care lucrezi până nu ai verificat, dintr-un al doilea terminal, că te poți conecta din nou.

1. Verifică întâi că intri cu cheia: \`ssh -o PasswordAuthentication=no user@server\`.
2. Modifică \`/etc/ssh/sshd_config\`. Pe distribuțiile noi se citesc întâi fișierele din \`/etc/ssh/sshd_config.d/\`, iar prima valoare găsită câștigă.
3. \`sudo sshd -t\` verifică sintaxa. Niciun mesaj înseamnă că e bine.
4. \`sudo sshd -T | grep -i passwordauth\` arată valoarea folosită de fapt.
5. \`sudo systemctl reload ssh\` (serviciul se numește \`sshd\` pe Fedora). Conexiunile deschise nu se întrerup.
6. Încearcă dintr-un terminal nou.

Schimbarea portului reduce zgomotul din log-uri, dar nu oprește pe cineva care scanează. Protecția adevărată e dezactivarea parolelor. Pe Ubuntu 22.10 până la 24.04, sshd e pornit prin \`ssh.socket\`, deci după schimbarea portului sunt necesare \`sudo systemctl daemon-reload\` și \`sudo systemctl restart ssh.socket\`.

### fail2ban

Citește jurnalul și blochează temporar în firewall adresele cu prea multe încercări. Setările proprii se pun în \`/etc/fail2ban/jail.local\`, nu în \`jail.conf\`, care se rescrie la actualizare:
~~~ini
[sshd]
enabled = true
maxretry = 5
findtime = 10m
bantime = 1h
~~~
  sudo fail2ban-client status sshd                → câte adrese sunt blocate
  sudo fail2ban-client set sshd unbanip 10.0.0.7  → deblochează o adresă

### Lista scurtă pentru un server nou

1. Utilizator propriu cu sudo, cheie SSH, apoi \`PermitRootLogin no\` și \`PasswordAuthentication no\`.
2. Actualizări automate de securitate: \`sudo apt install unattended-upgrades\`.
3. \`sudo ss -tulnp\`: oprește ce nu folosești; ce e doar intern să asculte pe 127.0.0.1 ([11.5]).
4. Firewall cu refuz implicit, în ordinea din [11.5].
5. Serviciile rulează cu utilizatorul lor, nu ca root ([5.1]).
6. Copie de rezervă în altă parte și o restaurare încercată.

## 6. Când bănuiești că cineva a intrat

Nu porni prin a șterge. Întâi strânge informații, apoi izolează, apoi reinstalează.

### Unde te uiți

  last -a | head                 → conectările reușite, cu adresa
  sudo lastb | head              → conectările eșuate
  w                              → cine e conectat acum și ce rulează
  sudo ss -tunp                  → conexiunile active, cu procesul
  ps -ef --forest                → procese cu părinți neobișnuiți, de exemplu un shell pornit de serverul web
  sudo crontab -l -u www-data    → sarcini planificate sub alt utilizator
  systemctl list-timers --all    → timere necunoscute
  sudo find /etc -mtime -2 -type f  → configurări modificate în ultimele două zile
  awk -F: '$3 == 0' /etc/passwd  → conturi cu UID 0; ar trebui să fie doar root
  sudo debsums -c                → fișiere de pachet modificate (pachetul debsums)

### Ce faci

1. Deconectezi calculatorul de la rețea, dar nu îl oprești, dacă vrei să păstrezi urmele din memorie.
2. Schimbi parolele și cheile de pe alt calculator, unul curat.
3. Salvezi datele, nu programele.
4. Reinstalezi. Cine a avut drepturi de root poate să fi schimbat chiar comenzile cu care cauți, deci nu poți fi sigur că l-ai scos.
5. Afli pe unde a intrat înainte să repui serviciul online, altfel se repetă.

Un exemplu tipic: procesorul e la 100%, iar în ps apare \`./kworkerds\` cu utilizatorul \`www-data\`, pornit din \`/tmp\`. Numele imită un fir al kernelului, dar firele adevărate apar între paranteze drepte (\`[kworker/0:1]\`) și sunt ale lui root. E un program care minează criptomonede, ajuns printr-o vulnerabilitate a site-ului.

## Exerciții

### Verifică o descărcare
Creează un fișier, calculează-i suma, modifică un singur caracter și arată că verificarea eșuează.
Rezolvare:
~~~terminal
$ echo 'versiunea 1' > date.txt
$ sha256sum date.txt > date.sha256
$ sha256sum -c date.sha256
date.txt: OK
$ sed -i 's/1/2/' date.txt
$ sha256sum -c date.sha256
date.txt: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
$ echo $?
1
~~~
Codul de ieșire 1 permite folosirea într-un script: \`sha256sum -c --quiet date.sha256 || exit 1\`.

### Criptează pentru tine
Criptează un fișier cu o parolă, șterge originalul, recuperează-l. Încearcă și cu parola greșită.
Rezolvare:
~~~bash
gpg -c note.txt                    # creează note.txt.gpg
rm note.txt
gpg -o note.txt -d note.txt.gpg
~~~
gpg-agent poate ține minte parola câteva minute; \`gpgconf --reload gpg-agent\` o uită, ca să poți încerca una greșită. Răspunsul va fi \`decryption failed: Bad session key\`.

### Cât mai e valabil?
Scrie o comandă care spune când expiră certificatul unui site și alta care verifică dacă expiră în următoarele 14 zile.
Rezolvare:
~~~bash
site=example.com
echo | openssl s_client -connect "$site:443" -servername "$site" 2>/dev/null > /tmp/cert.pem
openssl x509 -in /tmp/cert.pem -noout -enddate
openssl x509 -in /tmp/cert.pem -noout -checkend $((14*24*3600)) && echo 'mai are peste 14 zile' || echo 'reînnoiește'
~~~
\`-checkend\` primește secunde și se termină cu 0 dacă certificatul va fi încă valabil atunci. Aceeași verificare, pusă în cron, te anunță înaintea utilizatorilor.

### Intrare doar cu cheie
Fă pașii prin care un server acceptă doar chei și descrie cum verifici fără să riști accesul.
Rezolvare:
~~~bash
ssh-keygen -t ed25519
ssh-copy-id user@server
ssh -o PasswordAuthentication=no user@server    # trebuie să meargă
# pe server, cu sesiunea păstrată deschisă:
echo 'PasswordAuthentication no' | sudo tee /etc/ssh/sshd_config.d/00-chei.conf
sudo sshd -t && sudo systemctl reload ssh
# din alt terminal, de pe calculatorul tău:
ssh -o PubkeyAuthentication=no user@server      # trebuie să fie refuzat
~~~
Răspunsul așteptat la ultima este \`Permission denied (publickey)\`. Pe Ubuntu 18.04 directorul \`sshd_config.d\` nu e citit; modifică direct \`sshd_config\`.

### Găsește greșeala
Un coleg spune: „Am publicat arhiva și lângă ea am pus suma SHA-256, deci nimeni nu o poate modifica fără să se vadă.” Are dreptate?
Rezolvare:
Doar parțial. Suma arată o descărcare stricată sau o modificare făcută pe un alt server oglindă. Dacă atacatorul a ajuns pe site, schimbă și arhiva, și suma. E nevoie de o semnătură făcută cu o cheie privată care nu stă pe server, iar cheia publică trebuie cunoscută pe altă cale.

## Întrebări

? Ce înseamnă triada CIA?
= Confidențialitate, integritate, disponibilitate.
? De ce se folosește criptarea hibridă?
= Cea asimetrică rezolvă problema cheii comune și a identității, dar e lentă. Cea simetrică e rapidă, dar are nevoie de o cheie comună. Împreună le acoperă pe amândouă.
? Alice îi trimite lui Bob un fișier criptat și semnat. Ce chei se folosesc?
= Criptare cu cheia publică a lui Bob, semnare cu cheia privată a lui Alice. Bob decriptează cu cheia lui privată și verifică semnătura cu cheia publică a lui Alice.
? De ce nu se folosește SHA-256 pentru păstrarea parolelor?
= E prea rapid, deci se pot încerca miliarde de parole pe secundă. Argon2, bcrypt și yescrypt sunt intenționat lente.
? La ce folosește salt-ul?
= Face ca parole identice să aibă hash-uri diferite și face inutile tabelele calculate dinainte.
? Ce garantează lacătul din browser și ce nu?
= Că ai o conexiune criptată cu domeniul din adresă. Nu garantează că domeniul aparține cui crezi sau că e cinstit.
? O cheie SSH corectă e refuzată, fără explicații. Ce verifici?
= Permisiunile: home fără scriere pentru alții, \`~/.ssh\` 700, \`authorized_keys\` 600. Motivul exact apare pe server, în jurnalul ssh.
? De ce nu se programează reînnoirea unui certificat la un interval fix?
= Durata de valabilitate se schimbă, iar o reînnoire ratată trebuie reluată. \`certbot renew\` se rulează des și reînnoiește doar când e nevoie.
? Ce verifici înainte să închizi sesiunea SSH după modificarea lui \`sshd_config\`?
= \`sshd -t\` pentru sintaxă, apoi o conectare nouă din alt terminal.
? De ce se reinstalează un sistem compromis în loc să fie curățat?
= Cu drepturi de root, atacatorul putea modifica orice, inclusiv uneltele cu care cauți. Nu poți dovedi că ai scos tot.
? Schimbarea portului SSH e o măsură de securitate?
= Una slabă: reduce încercările automate, dar un scan găsește portul. Nu înlocuiește cheile și firewall-ul.
`;export{e as default};
