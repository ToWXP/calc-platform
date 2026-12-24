const e=`---
titlu: Mașini virtuale
rezumat: Virtualizare, tipuri de hipervizori, VirtualBox, KVM/QEMU, containere Docker/LXC, snapshot-uri și moduri de rețea virtuală.
termeni: virtualizare | hipervizor | VirtualBox | KVM | QEMU | VMware | Xen | mașină virtuală | guest | host | snapshot | NAT | bridge | Docker | container | Dockerfile | docker-compose | LXC | libvirt | virsh | virt-manager | VT-x | AMD-V
---

## 1. Concepte de virtualizare

Virtualizarea permite rularea mai multor sisteme de operare simultan pe același sistem hardware prin crearea unei abstractizări a hardware-ului.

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
• Verificare: egrep -c '(vmx|svm)' /proc/cpuinfo (0 = nu suportă, >0 = suportă)

### Ce face hipervizorul

Un sistem de operare crede că are tot calculatorul pentru el. Când mașina virtuală execută calcule obișnuite, instrucțiunile rulează direct pe procesor, la viteză aproape normală. Când încearcă ceva ce ar afecta restul (acces la disc, la rețea, la memoria altcuiva), procesorul se oprește și îi dă controlul hipervizorului, care face operația în locul ei. De aici profilul obișnuit: calculele merg aproape ca pe fier, accesul la disc și la placa video mai puțin.

### Verificarea, interpretată

~~~terminal
$ grep -Ec '(vmx|svm)' /proc/cpuinfo
8
~~~

8 e numărul de fire ale procesorului, pentru că grep numără câte o linie pentru fiecare. 0 înseamnă de obicei că funcția e oprită din UEFI (\`Intel Virtualization Technology\`, \`SVM Mode\`), mai rar că procesorul nu o are. Tot 0 vezi și într-o mașină virtuală fără virtualizare imbricată.

Cum afli dacă ești într-o mașină virtuală sau într-un container:
  systemd-detect-virt  → \`oracle\` (VirtualBox), \`kvm\`, \`docker\` sau \`none\`

### Câte resurse dai

Suma memoriei date mașinilor pornite plus ce îi trebuie gazdei trebuie să încapă în RAM. Dacă nu încape, gazda folosește swap și merg greu toate. Procesoarele se pot împărți: două mașini cu câte 4 procesoare pe un calculator cu 4 sunt în regulă dacă nu calculează amândouă deodată. Nu da unei singure mașini toate procesoarele gazdei.

## 2. Tipuri de hipervizori

Hipervizor tip 1 (bare-metal) — rulează DIRECT pe hardware, fără un SO gazdă intermediar:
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

KVM + QEMU: în Linux, KVM (tip 1, integrat în kernel) și QEMU (tip 2, user-space) lucrează împreună prin libvirt/virt-manager pentru performanță apropiată de nativă.

### De ce KVM e greu de încadrat

KVM e un modul al kernelului Linux, deci hipervizorul are acces direct la hardware, ca la tipul 1. Dar kernelul gazdei continuă să ruleze și programe obișnuite, ca la tipul 2. Clasificarea ajută la înțelegerea ideii; în practică întrebările care contează sunt ce suport există pentru sistemul oaspete, cum se administrează și cât costă.

La AWS, tipurile noi de mașini folosesc un hipervizor bazat pe KVM (Nitro); Xen a rămas la cele vechi.

### VirtualBox și Hyper-V pe același Windows

Dacă pe Windows sunt activate WSL 2, Hyper-V sau izolarea nucleului, hipervizorul Microsoft pornește înaintea lui Windows și ocupă VT-x. VirtualBox merge prin el, dar mai încet; o pictogramă cu o broască țestoasă în bara mașinii arată această situație.

## 3. VirtualBox și gestionarea VM-urilor

VirtualBox — hipervizor gratuit, cross-platform, ideal pentru educație:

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
• Machine → Take Snapshot sau VBoxManage snapshot VM_name take "Snapname"

Gestionare prin CLI cu VBoxManage:
  VBoxManage list vms                  → listare VM-uri
  VBoxManage startvm 'Ubuntu' --type headless    → pornire fără GUI
  VBoxManage controlvm 'Ubuntu' poweroff         → oprire
  VBoxManage snapshot 'Ubuntu' take 'clean'      → snapshot
  VBoxManage snapshot 'Ubuntu' restore 'clean'   → restaurare

### Disc dinamic sau fix

Un disc dinamic de 40 GB ocupă la început câțiva GB și crește pe măsură ce scrii. Nu scade singur când ștergi fișiere din mașină. Dacă discul gazdei se umple între timp, mașina se oprește în mijlocul unei scrieri. Un disc fix ocupă tot spațiul de la început, cu viteză ceva mai constantă.

### Snapshot sau copie

Un snapshot nu e o copie a discului. De la el încolo, modificările se scriu într-un fișier separat, iar originalul rămâne neatins. De aceea se creează în câteva secunde, dar:
• depinde de discul inițial: dacă acela se pierde, se pierde și snapshot-ul
• zece snapshot-uri înlănțuite încetinesc discul și ocupă mult loc
• nu ține loc de copie de rezervă

Pentru o copie independentă: \`VBoxManage export 'Ubuntu' -o ubuntu.ova\` sau \`VBoxManage clonevm\`. O mașină oprită se poate muta și copiind directorul ei.

### Foldere partajate

După instalarea Guest Additions, folderele partajate apar în \`/media/sf_nume\` și aparțin grupului \`vboxsf\`. Dacă primești \`Permission denied\`:
~~~bash
sudo usermod -aG vboxsf "$USER"    # apoi ieși și intră din nou în cont
~~~

\`controlvm ... poweroff\` echivalează cu scoaterea din priză. Pentru o oprire normală se folosește \`controlvm ... acpipowerbutton\`, iar \`savestate\` păstrează starea exactă și o reia la următoarea pornire.

### Când mașina e lentă

1. Verifică dacă e activă virtualizarea hardware ([14.1]).
2. Dă-i cel puțin 2 procesoare și 4 GB de RAM pentru un Ubuntu cu interfață grafică.
3. Instalează Guest Additions, altfel desenarea ecranului se face din procesor.
4. Ține discul virtual pe un SSD.

## 4. KVM/QEMU și moduri de rețea virtuală

KVM (Kernel-based Virtual Machine) — virtualizare nativă Linux:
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
  qemu-system-aarch64 -M raspi3b -kernel kernel8.img    → emulare Raspberry Pi

### Mă conectez prin SSH la mașina virtuală

Cu NAT, mașina are în VirtualBox adresa 10.0.2.15, invizibilă de pe gazdă. Mașina poate deschide conexiuni spre exterior, dar nu poate primi. Soluția e redirecționarea unui port al gazdei:
~~~terminal
$ VBoxManage modifyvm 'Ubuntu' --natpf1 'ssh,tcp,127.0.0.1,2222,,22'
$ ssh -p 2222 student@127.0.0.1
~~~

Regula se citește: numele, protocolul, adresa și portul gazdei, adresa (goală) și portul mașinii. \`modifyvm\` cere ca mașina să fie oprită; pentru una pornită se folosește \`controlvm 'Ubuntu' natpf1 ...\`. În mașină trebuie să fie instalat openssh-server.

### Ce mod aleg

| Vreau | Mod |
|---|---|
| Internet în mașină și nimic altceva | NAT |
| să intru prin SSH de pe gazdă | NAT cu port redirecționat sau host-only |
| ca un coleg din rețea să deschidă site-ul din mașină | bridge |
| două mașini care vorbesc între ele și au Internet | NAT Network |
| să studiez un program suspect | internal, fără foldere partajate |

La bridge, mașina apare ca un calculator separat și primește adresă de la routerul din rețea. În rețelele de facultate sau firmă care acceptă doar plăci înregistrate, bridge-ul poate să nu meargă, iar pe Wi-Fi are uneori probleme.

La KVM cu libvirt, rețeaua implicită e tot NAT (de obicei 192.168.122.0/24), dar acolo gazda poate ajunge direct la mașină. Adresa: \`virsh domifaddr ubuntu20\`.

\`virsh shutdown\` cere oprirea, ca butonul de pornire apăsat scurt; \`virsh destroy\` taie curentul. Nu șterge mașina, în ciuda numelui: pentru ștergere există \`virsh undefine\`.

## 5. Containere Docker și LXC

Containerele sunt o alternativă mai ușoară față de VM-uri: partajează kernelul gazdei, dar izolează procesele, sistemul de fișiere și rețeaua.

Comparație VM vs. Container:
| Aspect | VM | Container |
|---|---|---|
| Kernel | Propriul kernel | Kernelul gazdei |
| Greutate | Sute MB - GB | MB - zeci MB |
| Pornire | Minute | Secunde |
| Izolare | Completă | Parțială |
| Overhead | Mare | Mic |

Docker — cel mai popular sistem de containere:
  docker run -it ubuntu:20.04     → pornire container interactiv
  docker run -d nginx             → în background (detached)
  docker ps                       → containere active
  docker ps -a                    → toate containerele
  docker stop container_id
  docker rm container_id
  docker images                   → imaginile locale
  docker pull ubuntu:22.04        → descărcare imagine
  docker build -t myapp .         → construire imagine din Dockerfile

Dockerfile (definește imaginea):
~~~dockerfile
FROM ubuntu:22.04
RUN apt-get update && apt-get install -y python3
COPY app.py /app/
CMD ["python3", "/app/app.py"]
~~~

Volume-uri (persistența datelor):
  docker run -v /host/data:/container/data ubuntu

Docker Compose (multi-container):
  docker compose up -d      → pornire servicii din docker-compose.yml
  docker compose down        → oprire

LXC/LXD — containere Linux mai apropiate de VM-uri complete (sistem întreg, nu o singură aplicație).

### Un container e un proces

Din container pare un sistem întreg. De pe gazdă se vede un proces obișnuit:
~~~terminal
$ docker run -d --name web nginx
9f2c4e...
$ docker exec web cat /etc/os-release | head -1
PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"
$ ps -ef | grep 'nginx: master' | grep -v grep
root      8123  8102  0 13:40 ?  00:00:00 nginx: master process nginx -g daemon off;
~~~

Kernelul îi arată procesului altă listă de procese, altă rețea și alt sistem de fișiere (namespaces) și îi limitează resursele (cgroups). Nu pornește niciun sistem de operare, de aceea durează sub o secundă. Tot de aici, \`uname -r\` din container afișează kernelul gazdei, iar un container Linux pe Windows sau macOS are nevoie de o mașină virtuală ascunsă.

### Imagine, container, strat

O imagine e un șablon care nu se schimbă. Un container e o instanță pornită din ea, cu un strat subțire în care poate scrie. La \`docker rm\`, stratul dispare cu tot ce era în el.

Fiecare instrucțiune din Dockerfile creează un strat, iar Docker refolosește straturile neschimbate. Ordinea contează: pune întâi ce se schimbă rar.
~~~dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER nobody
CMD ["python3", "app.py"]
~~~
Dacă modifici doar \`app.py\`, instalarea bibliotecilor nu se repetă. Un fișier \`.dockerignore\` ține \`.git\` și \`.venv\` în afara imaginii.

### Opțiunile lui \`docker run\`

  docker run --rm -it ubuntu:22.04 bash  → șterge containerul la ieșire; bun pentru încercări
  docker run -d -p 8080:80 --name web nginx  → portul 8080 al gazdei duce la 80 din container
  docker run -v date:/var/lib/mysql mysql  → volum cu nume, administrat de Docker
  docker run -v "$PWD":/app imagine     → directorul curent, vizibil în container
  docker run --memory 512m --cpus 1 imagine  → limite de resurse
  docker logs -f web                    → ieșirea containerului
  docker exec -it web bash              → un shell într-un container pornit
  docker system df                      → cât spațiu ocupă imaginile și volumele
  docker system prune                   → șterge containerele oprite, rețelele și imaginile nefolosite

La \`-p\`, primul număr e al gazdei. \`-p 8080:80\` ascultă pe toate interfețele și trece pe lângă regulile ufw; pentru acces doar local, \`-p 127.0.0.1:8080:80\`.

### Greșeli obișnuite

• Containerul se oprește imediat: programul principal s-a terminat. \`docker logs nume\` spune de ce. Un container trăiește cât trăiește procesul 1 din el.
• Datele au dispărut: au fost scrise în container, nu într-un volum.
• \`localhost\` din container e containerul însuși, nu gazda. Între containerele unui \`docker compose\` se folosește numele serviciului.
• \`permission denied ... docker.sock\`: utilizatorul nu e în grupul docker.

> Atenție: cine e în grupul \`docker\` are, în practică, drepturi de root pe gazdă: poate monta \`/\` într-un container și modifica orice. Adaugă doar utilizatori cărora le-ai da și sudo.

### Mașină virtuală sau container?

Container pentru a livra și porni aplicații, pentru dezvoltare și pentru multe servicii mici pe un server. Mașină virtuală pentru alt sistem de operare, alt kernel, programe în care nu ai încredere sau când vrei să înveți administrare de sistem, inclusiv pornirea din capitolul 9. Se combină des: containere într-o mașină virtuală.

## Exerciții

### Sunt într-o mașină virtuală?
Află prin două metode dacă sistemul în care lucrezi e virtualizat.
Rezolvare:
~~~terminal
$ systemd-detect-virt
oracle
$ lspci | grep -i -m1 virtual
00:02.0 VGA compatible controller: VMware SVGA II Adapter
$ sudo dmidecode -s system-product-name
VirtualBox
~~~
Hardware-ul prezentat mașinii e cel care o dă de gol. Pe un calculator fizic prima comandă afișează \`none\`.

### Un site într-un container
Pornește nginx pe portul 8080, accesibil doar local, care servește un \`index.html\` din directorul tău. Modifică fișierul și verifică dacă se vede schimbarea fără repornire.
Rezolvare:
~~~bash
mkdir -p site && echo '<h1>Salut</h1>' > site/index.html
docker run -d --rm --name web -p 127.0.0.1:8080:80 \\
  -v "$PWD/site":/usr/share/nginx/html:ro nginx
curl http://127.0.0.1:8080
echo '<h1>Altceva</h1>' > site/index.html
curl http://127.0.0.1:8080
docker stop web
~~~
Schimbarea se vede imediat, pentru că directorul e montat, nu copiat. \`:ro\` împiedică nginx să scrie în el.

### Unde dispar datele?
Creează un fișier într-un container, șterge containerul, pornește altul din aceeași imagine. Repetă cu un volum.
Rezolvare:
~~~terminal
$ docker run --name a ubuntu:22.04 bash -c 'echo test > /nota'
$ docker rm a
$ docker run --rm ubuntu:22.04 cat /nota
cat: /nota: No such file or directory
$ docker run --rm -v date:/date ubuntu:22.04 bash -c 'echo test > /date/nota'
$ docker run --rm -v date:/date ubuntu:22.04 cat /date/nota
test
~~~
Volumul \`date\` există separat de containere: \`docker volume ls\`. Se șterge cu \`docker volume rm date\`.

### Același kernel
Compară \`uname -r\` și \`/etc/os-release\` pe gazdă și într-un container Alpine. Explică.
Rezolvare:
~~~bash
uname -r; head -1 /etc/os-release
docker run --rm alpine sh -c 'uname -r; head -1 /etc/os-release'
~~~
Kernelul e același, distribuția diferă. Containerul aduce doar fișierele distribuției, nu și kernelul. Dacă rulezi Docker Desktop pe Windows sau macOS, ambele valori din container diferă de gazdă, pentru că între ele e o mașină virtuală Linux.

## Întrebări

? Ce diferență e între hipervizorul de tip 1 și cel de tip 2?
= Tipul 1 rulează direct pe hardware, tipul 2 ca aplicație peste un sistem de operare gazdă.
? \`grep -Ec '(vmx|svm)' /proc/cpuinfo\` afișează 0. Ce verifici?
= Dacă virtualizarea e activată în UEFI. Abia apoi dacă procesorul o suportă.
? De ce nu e un snapshot o copie de rezervă?
= Conține doar diferențele și depinde de discul original, aflat pe același calculator.
? Cu NAT, de ce nu te poți conecta de pe gazdă la mașina VirtualBox? Ce faci?
= Mașina e în spatele unei traduceri de adrese și nu primește conexiuni. Redirecționezi un port sau folosești host-only ori bridge.
? Ce au în comun un container și gazda, spre deosebire de o mașină virtuală?
= Kernelul.
? Ce diferență e între o imagine și un container?
= Imaginea e șablonul, neschimbat. Containerul e o instanță a ei, cu propriul strat în care se scrie.
? Un container se oprește imediat după pornire. De ce?
= Procesul lui principal s-a terminat. \`docker logs\` arată ce a scris.
? Ce înseamnă \`-p 8080:80\`?
= Portul 8080 al gazdei e legat de portul 80 din container.
? De ce e sensibilă apartenența la grupul \`docker\`?
= Permite pornirea de containere cu acces la tot sistemul de fișiere al gazdei, deci echivalează cu root.
? Ce face \`virsh destroy\`?
= Oprește forțat mașina, ca scoaterea din priză. Nu o șterge.
`;export{e as default};
