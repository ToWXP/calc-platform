const e=`---
titlu: Sisteme încorporate
rezumat: Microcontrolere și calculatoare integrate, Raspberry Pi, Arduino, ESP32, GPIO, protocoale de comunicație și IoT.
termeni: sistem încorporat | embedded | IoT | microcontroler | SBC | Arduino | ESP32 | Raspberry Pi | GPIO | I2C | SPI | UART | PWM | LoRa | MQTT | Bluetooth | WiFi | RTOS | FreeRTOS | cross-compiling | ATmega | ARM | Zephyr
---

## 1. Sisteme încorporate și IoT

Un sistem încorporat (embedded system) este un sistem de calcul care controlează un proces specific. Spre deosebire de calculatoarele clasice, nu sunt proiectate pentru uz general (nu au monitor și tastatură), ci pentru o sarcină bine definită.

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
• Cross-compiling — codul se compilează pe un PC, se rulează pe dispozitivul embedded

### Ce înseamnă „timp real”

Pentru ABS sau pentru un braț robotic, un răspuns corect care vine târziu e un răspuns greșit. Important nu e să fie rapid în medie, ci să fie sigur sub o limită, de exemplu 5 milisecunde, de fiecare dată. Un Linux obișnuit e rapid, dar nu garantează: o scriere pe disc sau alt program îl poate întârzia. De aceea sistemele critice folosesc microcontrolere sau un RTOS ([15.5]), uneori alături de un Linux care se ocupă de interfață și de rețea.

### Bugetul de energie

Durata de funcționare se estimează împărțind capacitatea bateriei la consumul mediu. Un senzor cu ESP32 care stă în deep sleep la 0,01 mA și se trezește o dată la 10 minute pentru 3 secunde, la 100 mA:
1. Partea activă: 3 s din 600 s, adică 0,5%. Contribuție: 100 × 0,005 = 0,5 mA.
2. Restul: 0,01 mA, neglijabil.
3. Cu o baterie de 2000 mAh: 2000 / 0,51 ≈ 3900 de ore, adică peste cinci luni.

Același senzor ținut mereu treaz ar rezista 20 de ore. În practică placa de dezvoltare consumă mai mult decât cipul (LED, regulator de tensiune), deci valorile reale sunt mai mici.

### Securitatea dispozitivelor

Multe dispozitive IoT ajung pe Internet cu parola din fabrică și fără actualizări. Rețele întregi de camere și rutere au fost folosite astfel la atacuri. Minimul: parolă schimbată, posibilitate de actualizare, comunicare criptată și o rețea separată de cea în care ții calculatoarele.

## 2. Microcontrolere vs. Calculatoare integrate

Microcontroler — un singur cip care integrează CPU + memorie RAM + memorie Flash + periferice (GPIO, ADC, UART, SPI, I2C) pe același die:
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
• SBC — procesare video, server web local, interfață grafică, conexiune complexă la Internet

### Întrebări care decid alegerea

| Întrebare | Microcontroler | SBC cu Linux |
|---|---|---|
| Trebuie să reacționeze în microsecunde? | da | nu garantează |
| Merge luni de zile pe baterie? | da | nu |
| Suportă tăierea curentului oricând? | da | cardul se poate strica |
| Rulează Python cu biblioteci mari, baze de date, video? | nu | da |
| Pornește în | milisecunde | zeci de secunde |

De multe ori soluția e amândouă: un ESP32 citește senzorii și trimite datele prin Wi-Fi la un Raspberry Pi care le păstrează și le afișează.

### Pe microcontroler nu există „programe”

În memoria Flash stă un singur program, care pornește la alimentare și rulează la nesfârșit. Nu există utilizatori, fișiere sau procese și nu poți intra prin SSH ca să vezi ce se întâmplă. Depanarea se face prin mesaje trimise pe portul serial, printr-un LED sau cu un depanator hardware (JTAG, SWD).

## 3. Arduino și ESP32

Arduino — platforma open-source de microcontrolere (hardware + software):
• Microcontroler: ATmega328P (Arduino Uno), ATmega2560 (Arduino Mega)
• Limbaj: C++ cu biblioteca Arduino
• IDE: Arduino IDE (desktop) sau Arduino Cloud
• Alimentare: 5V USB sau baterie
• Caracteristici: 14 pini digitali I/O, 6 pini analogici, 32KB Flash, 2KB RAM
• Ecosistem vast: shields (extensii hardware), biblioteci pentru senzori, motoare etc.

Variante Arduino populare:
  Arduino Uno — standard, pentru începători
  Arduino Nano — compact, breadboard-friendly
  Arduino Mega — mai mulți pini, mai multă memorie
  Arduino MKR — modern, WiFi opțional

ESP32 (Espressif) — microcontroler cu WiFi + Bluetooth integrat:
• CPU dual-core Xtensa LX6 la 240MHz
• 520KB RAM, Flash externă (4MB+)
• WiFi 802.11 b/g/n și Bluetooth 4.2/BLE integrat
• 34 pini GPIO, ADC, DAC, I2C, SPI, UART, PWM, touch sensors
• Compatibil cu Arduino IDE și MicroPython
• Consum: poate intra în deep sleep (10μA) pentru economie de energie
• Prețul: ~3-5$

ESP8266 — predecesorul ESP32, mai simplu, WiFi fără Bluetooth, ~1-2$

### Structura unui program Arduino

~~~cpp
const int LED = 13;
unsigned long ultima = 0;
bool aprins = false;

void setup() {              // o singură dată, la pornire
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {               // la nesfârșit
  if (millis() - ultima >= 500) {
    ultima = millis();
    aprins = !aprins;
    digitalWrite(LED, aprins);
    Serial.println(aprins ? "aprins" : "stins");
  }
  // aici se poate citi un buton, fără să aștepte LED-ul
}
~~~

Varianta cu \`delay(500)\` e mai scurtă, dar în timpul lui delay placa nu face nimic altceva: un buton apăsat atunci nu e observat. \`millis()\` dă milisecundele de la pornire, iar scăderea funcționează corect și după ce contorul revine la zero, la aproximativ 50 de zile.

### Încărcarea din Linux

Placa apare ca port serial: \`/dev/ttyACM0\` (Uno) sau \`/dev/ttyUSB0\` (plăci cu convertor CH340 sau CP2102). \`Permission denied\` la încărcare înseamnă că nu ești în grupul care are acces la port:
~~~terminal
$ ls -l /dev/ttyUSB0
crw-rw---- 1 root dialout 188, 0 mar 14 15:02 /dev/ttyUSB0
$ sudo usermod -aG dialout "$USER"
~~~
Ieși și intră din nou în cont ([5.1]). Dacă portul nu apare deloc, urmărește \`sudo dmesg -w\` în timp ce conectezi cablul ([8.5]); multe cabluri USB sunt doar pentru încărcare.

### 5 V și 3,3 V

Arduino Uno lucrează la 5 V, ESP32 și Raspberry Pi la 3,3 V. Un senzor de 5 V legat direct la un pin de 3,3 V îl poate distruge. Se folosește un convertor de nivel sau, pentru semnale lente într-un singur sens, un divizor cu două rezistoare: 1 kΩ și 2 kΩ dau 5 × 2 / 3 ≈ 3,3 V.

La Uno, memoria de 2 KB se termină repede. Textele constante se pot ține în Flash cu \`F("text")\`. Un program care repornește singur sau afișează caractere ciudate are de multe ori memoria plină.

## 4. Raspberry Pi și GPIO

Raspberry Pi — calculatorul integrat educațional cel mai popular:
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
~~~python
import RPi.GPIO as GPIO
GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.OUT)
GPIO.output(18, GPIO.HIGH)    # aprinde LED

# Cu gpiozero (mai simplu):
from gpiozero import LED
led = LED(18)
led.on()
~~~

HAT-uri (Hardware Attached on Top) — extensii oficiale pentru Raspberry Pi:
Sense HAT (senzori + LED matrix), Camera Module, Display oficial etc.

Raspberry Pi Zero 2W — versiune ultra-compactă ($15), perfect pentru IoT

### Prima pornire, fără monitor

Raspberry Pi Imager permite completarea înainte de scriere a numelui, utilizatorului, rețelei Wi-Fi și activarea SSH. După pornire:
~~~terminal
$ ssh student@raspberrypi.local
$ vcgencmd measure_temp
temp=48.3'C
$ vcgencmd get_throttled
throttled=0x0
~~~
\`throttled\` diferit de \`0x0\` arată alimentare insuficientă sau supraîncălzire, cauza obișnuită a blocajelor. Folosește alimentatorul recomandat, nu un încărcător de telefon.

> Atenție: scrierea imaginii șterge tot cardul. Verifică în Imager sau cu lsblk că ai ales cardul, nu alt disc.

Cardul microSD se uzează la scrieri și se poate strica la oprirea din priză. Oprește cu \`sudo poweroff\`, iar pentru lucru continuu pornește de pe un SSD.

### Două numerotări ale pinilor

Pinii au un număr fizic (poziția pe conector, 1 la 40) și un număr BCM (cel al cipului). gpiozero și \`GPIO.setmode(GPIO.BCM)\` folosesc BCM: \`LED(18)\` e pinul fizic 12. Comanda \`pinout\`, din pachetul gpiozero, desenează conectorul în terminal.

### LED-ul are nevoie de rezistor

Un pin poate da puțin curent, în jur de 16 mA. Rezistorul se calculează din tensiunea rămasă: pentru un LED roșu (circa 2 V) la 10 mA, (3,3 − 2) / 0,01 = 130 Ω. Orice valoare între 220 și 470 Ω e sigură și luminează suficient. Un motor sau un releu nu se leagă niciodată direct la pin, ci printr-un tranzistor sau un modul.

### Buton și LED

~~~python
from gpiozero import LED, Button
from signal import pause

led = LED(18)
buton = Button(17, bounce_time=0.05)   # legat între pin și masă
buton.when_pressed = led.toggle
pause()
~~~

\`Button\` activează un rezistor intern care ține pinul la 3,3 V; apăsarea îl leagă la masă. Fără acest rezistor (pull-up), pinul nelegat ar citi valori la întâmplare. \`bounce_time\` ignoră apăsările false din primele 50 de milisecunde, produse de contactul mecanic care vibrează.

Pe Raspberry Pi 5, biblioteca RPi.GPIO originală nu funcționează, pentru că pinii sunt controlați de alt cip. gpiozero merge pe toate modelele, deci e alegerea bună pentru programe noi.

Un program care trebuie să pornească odată cu placa se face serviciu systemd, exact ca în [9.5].

## 5. Protocoale de comunicație și RTOS

Protocoale seriale pentru comunicarea cu senzori și periferice:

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
• LoRa/LoRaWAN — rază lungă (km), consum mic, ideal IoT rural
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
  arm-linux-gnueabihf-gcc -o program program.c    → compilare pe PC pentru ARM

### Cum alegi legătura cu senzorul

• UART: două dispozitive, legate încrucișat (TX la RX). Amândouă trebuie să aibă aceeași viteză; caractere ciudate înseamnă viteze diferite.
• I2C: multe dispozitive pe două fire, fiecare cu adresa lui. Două module identice pot avea aceeași adresă și se încurcă.
• SPI: rapid, dar cu un fir CS în plus pentru fiecare dispozitiv.
• 1-Wire: un singur fir de date, senzori la câțiva metri distanță.

PWM din tabel nu e un protocol, ci un mod de a comanda: pinul e aprins și stins foarte repede, iar proporția de timp aprins (factorul de umplere) dă intensitatea.

Pe Raspberry Pi, I2C se activează din \`sudo raspi-config\`, apoi se caută dispozitivele:
~~~terminal
$ sudo i2cdetect -y 1
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- 76 --
~~~
Un senzor răspunde la adresa 0x76, obișnuită pentru BME280 (temperatură, umiditate, presiune). Dacă tabelul e gol, verifică firele SDA și SCL și alimentarea.

### MQTT, încercat pe un singur calculator

Dispozitivele nu vorbesc direct între ele, ci cu un broker. Cine are ceva de spus publică pe un subiect, cine e interesat se abonează:
~~~terminal
$ sudo apt install mosquitto mosquitto-clients
$ mosquitto_sub -h localhost -t 'casa/+/temperatura' -v &
$ mosquitto_pub -h localhost -t casa/bucatarie/temperatura -m 21.5
casa/bucatarie/temperatura 21.5
~~~

\`+\` ține locul unui singur nivel, \`#\` al tuturor celor care urmează. Avantajul față de HTTP: senzorul trimite câțiva octeți și poate adormi, fără să știe cine citește. \`-r\` la publicare păstrează ultima valoare pentru cei care se abonează mai târziu. Un broker accesibil din rețea are nevoie de parolă și TLS.

### Un task FreeRTOS

~~~c
void citeste_senzor(void *param) {
    for (;;) {
        float t = citeste_temperatura();
        printf("%.1f\\n", t);
        vTaskDelay(pdMS_TO_TICKS(1000));   // cedează procesorul o secundă
    }
}
xTaskCreate(citeste_senzor, "senzor", 4096, NULL, 5, NULL);
~~~

5 e prioritatea: când două task-uri vor procesorul, rulează cel cu prioritatea mai mare, imediat. Spre deosebire de \`delay\` într-o buclă simplă, \`vTaskDelay\` lasă celelalte task-uri să ruleze. Diferența față de planificatorul Linux din [4.4]: acolo \`nice\` împarte timpul, aici prioritatea decide cine rulează.

### Compilarea pentru altă arhitectură

~~~terminal
$ sudo apt install gcc-aarch64-linux-gnu
$ aarch64-linux-gnu-gcc -static -o salut salut.c
$ file salut
salut: ELF 64-bit LSB executable, ARM aarch64, version 1 (GNU/Linux), statically linked
$ ./salut
bash: ./salut: cannot execute binary file: Exec format error
$ scp salut student@raspberrypi.local:
~~~

\`arm-linux-gnueabihf\` e pentru sisteme ARM pe 32 de biți, \`aarch64-linux-gnu\` pentru cele pe 64. \`-static\` evită problema bibliotecilor de altă versiune de pe placă ([6.4]). Cu pachetul \`qemu-user-static\`, programul poate rula și pe PC: \`qemu-aarch64-static ./salut\`.

## Exerciții

### Microcontroler sau SBC?
Alege și motivează: (a) senzor de umiditate în ghiveci, pe baterie; (b) cameră care recunoaște fețe; (c) controlul turației unui motor; (d) server de fișiere pentru casă.
Rezolvare:
(a) Microcontroler cu Wi-Fi sau LoRa (ESP32): doarme aproape tot timpul. (b) SBC, eventual cu accelerator: are nevoie de putere de calcul și de biblioteci. (c) Microcontroler: contează reacția la timp. (d) SBC: are nevoie de un sistem de operare, discuri și servicii de rețea.

### Cât ține bateria?
Un ESP32 consumă 120 mA timp de 5 secunde la fiecare 15 minute, iar în rest 0,02 mA. Cât rezistă cu o baterie de 2500 mAh?
Rezolvare:
Partea activă: 5 / 900 = 0,556% din timp, adică 120 × 0,00556 ≈ 0,667 mA. Cu cei 0,02 mA din restul timpului, media e circa 0,687 mA. 2500 / 0,687 ≈ 3640 de ore, adică aproximativ 150 de zile. Autodescărcarea bateriei și regulatorul de tensiune scad cifra reală.

### Broker de buzunar
Simulează doi senzori și un afișaj cu mosquitto, pe calculatorul tău. Afișajul primește toate temperaturile din casă, dar nu și umiditatea.
Rezolvare:
~~~bash
mosquitto_sub -h localhost -t 'casa/+/temperatura' -v &
mosquitto_pub -h localhost -t casa/dormitor/temperatura -m 20.1
mosquitto_pub -h localhost -t casa/dormitor/umiditate -m 48
mosquitto_pub -h localhost -t casa/bucatarie/temperatura -m 22.4
kill %1
~~~
Apar doar cele două temperaturi. Cu \`casa/#\` ar fi apărut și umiditatea.

### Pentru ce arhitectură e?
Compilează un program C pentru ARM și arată că nu rulează pe PC. Ce comandă îți spune arhitectura unui executabil?
Rezolvare:
\`file program\` afișează arhitectura. Pe PC, rularea dă \`Exec format error\`. Pașii compleți sunt la sfârșitul secțiunii [15.5].

## Întrebări

? Ce are un microcontroler pe același cip, spre deosebire de un procesor de PC?
= Memoria RAM, memoria Flash și perifericele (GPIO, ADC, UART, SPI, I2C).
? De ce nu folosești \`delay()\` într-un program Arduino care trebuie să citească și un buton?
= În timpul lui delay programul nu face nimic altceva. Se compară \`millis()\` cu momentul ultimei acțiuni.
? De ce e periculos un senzor de 5 V legat direct la un Raspberry Pi?
= Pinii lucrează la 3,3 V și se pot defecta. E nevoie de convertor de nivel sau de un divizor de tensiune.
? Ce rol are un rezistor pull-up?
= Ține pinul la o valoare cunoscută când butonul nu e apăsat. Fără el, citirea e întâmplătoare.
? Care e diferența dintre I2C și SPI?
= I2C folosește două fire și adrese pentru multe dispozitive. SPI e mai rapid, dar cere un fir de selecție pentru fiecare dispozitiv.
? Cum funcționează modelul publish/subscribe din MQTT?
= Dispozitivele trimit mesaje unui broker, pe subiecte. Brokerul le dă celor abonați. Emițătorul și receptorul nu se cunosc.
? Ce garantează un RTOS și un Linux obișnuit nu?
= Că un task cu prioritate mare rulează într-un timp maxim cunoscut.
? Ce este cross-compiling?
= Compilarea pe o arhitectură (PC, x86_64) a unui program care va rula pe alta (de exemplu ARM).
? Placa apare ca \`/dev/ttyUSB0\`, dar încărcarea dă „Permission denied”. Ce faci?
= Te adaugi în grupul \`dialout\` și intri din nou în cont.
`;export{e as default};
