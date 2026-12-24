const e=`---
titlu: Dezvoltarea aplicațiilor
rezumat: Tipuri de limbaje de programare, compilare cu GCC, build systems (Make/CMake), IDE-uri, biblioteci, linking și controlul versiunilor cu Git.
termeni: GCC | compilare | interpretor | JVM | bytecode | Makefile | CMake | IDE | vim | bibliotecă statică | bibliotecă dinamică | .so | ldd | Git | commit | branch | merge | GitHub | licență MIT | GPL
---

## 1. Tipuri de limbaje de programare

Limbajele de programare se clasifică după modul de transformare în cod mașină:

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

Limbajul de asamblare — corespondență unu-la-unu cu instrucțiunile procesorului, specific fiecărei arhitecturi. Folosit rar, pentru drivere sau cod critic.

### Granița nu e a limbajului, ci a implementării

Python e numit interpretat, dar interpretorul lui traduce întâi codul în bytecode (fișierele \`.pyc\` din \`__pycache__\`) și abia apoi îl execută. JavaScript, în browser, e compilat în cod mașină în timp ce rulează. Clasificarea descrie felul obișnuit de folosire, iar întrebarea utilă e alta: ce trebuie să existe pe calculatorul unde rulează programul?

| | Dai mai departe | Trebuie să existe la destinație |
|---|---|---|
| C, Rust, Go | un executabil pentru fiecare arhitectură și sistem | nimic sau câteva biblioteci |
| Python, Bash | codul sursă | interpretorul, la versiunea potrivită |
| Java | un \`.jar\` cu bytecode | o mașină virtuală Java |

De aici și momentul în care afli de greșeli. Compilatorul C refuză să producă programul dacă ai scris greșit numele unei funcții. Python observă abia când ajunge la linia respectivă, poate după zece minute de rulare.

Prima linie a unui script spune ce interpretor îl rulează. \`#!/usr/bin/env python3\` caută python3 în PATH, deci merge și într-un mediu virtual; \`#!/usr/bin/python3\` îl folosește mereu pe cel al sistemului.

## 2. Procesul de compilare cu GCC

GCC (GNU Compiler Collection) compilează C, C++, Fortran, Ada etc.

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
  gcc prog.c -lm                   → link cu biblioteca matematică libm

### Etapele, una câte una

gcc le face pe toate deodată, dar poate fi oprit după fiecare. Pentru un program cu două fișiere:
~~~c
/* main.c */
#include <stdio.h>
#include "aduna.h"

int main(void) {
    printf("%d\\n", aduna(2, 3));
    return 0;
}
~~~

  gcc -E main.c -o main.i   → doar preprocesare; fișierul are sute de linii, aduse din \`stdio.h\`
  gcc -S main.c             → produce main.s, cod de asamblare
  gcc -c main.c             → produce main.o, cod mașină cu goluri pentru funcțiile din alte fișiere
  nm main.o                 → arată simbolurile: \`T main\` e definit aici, \`U aduna\` lipsește

Link-editarea umple golurile. De aceea un program cu multe fișiere se compilează pe bucăți: dacă schimbi un \`.c\`, refaci un singur \`.o\` și legarea.

### Ce etapă a dat eroarea?

Compilatorul indică fișierul, linia și coloana:
~~~terminal
$ gcc -Wall err.c
err.c: In function 'main':
err.c:2:38: error: expected ';' before 'return'
    2 | int main(void){int x; printf("%d", x) return 0;}
      |                                      ^~~~~~~
      |                                      ;
~~~

Editorul de legături nu știe de linii, ci de simboluri:
~~~terminal
$ gcc -o prog main.o
main.o: in function \`main':
main.c:(.text+0x18): undefined reference to \`aduna'
collect2: error: ld returned 1 exit status
$ gcc -o prog main.o aduna.o
$ ./prog
5
~~~

| Mesaj | Etapă | Înseamnă |
|---|---|---|
| \`fatal error: x.h: No such file or directory\` | preprocesare | lipsește un antet; instalează pachetul \`-dev\` (Debian) sau \`-devel\` (Fedora) ori adaugă \`-I director\` |
| \`error: ... undeclared\` | compilare | nume scris greșit sau antet neinclus |
| \`undefined reference to ...\` | link-editare | funcția e declarată, dar nu dai fișierul sau biblioteca în care e definită |
| \`multiple definition of ...\` | link-editare | aceeași funcție e definită în două fișiere, adesea pentru că ai inclus un \`.c\` |

Repară întâi prima eroare. Un \`;\` lipsă poate produce zece mesaje, din care nouă dispar odată cu el.

### Avertismentele

\`-Wall\` nu încetinește programul și găsește greșeli adevărate:
~~~terminal
$ gcc -Wall w.c
w.c:2:32: warning: format '%s' expects argument of type 'char *', but argument 2 has type 'int'
~~~

Programul se compilează, dar se va prăbuși la rulare. Cu \`-Werror\`, orice avertisment oprește compilarea; se folosește des în proiecte mari.

Ordinea contează la biblioteci: se scriu după fișierele care au nevoie de ele, \`gcc prog.c -lm\`, nu \`gcc -lm prog.c\`. \`-lm\` caută \`libm.so\` sau \`libm.a\` în directoarele standard și în cele date cu \`-L\`.

\`-g\` și \`-O2\` nu se exclud, dar pentru depanare e mai clar \`-g -O0\`: la optimizare, compilatorul mută și elimină instrucțiuni, iar depanatorul pare să sară printre linii.

## 3. Make și CMake — Automatizarea compilării

Make automatizează procesul de build folosind un fișier Makefile:

Structura unui Makefile:
~~~makefile
target: dependente
	comandă
~~~

Exemplu simplu:
~~~makefile
CC = gcc
CFLAGS = -Wall -g

all: program

program: main.o utils.o
	$(CC) -o program main.o utils.o

main.o: main.c
	$(CC) $(CFLAGS) -c main.c

utils.o: utils.c utils.h
	$(CC) $(CFLAGS) -c utils.c

clean:
	rm -f *.o program
~~~

Comenzile Make:
  make         → compilează target-ul implicit (all)
  make clean   → șterge fișierele generate
  make -j4     → compilare paralelă pe 4 nuclee

CMake — generator de sisteme de build, cross-platform:
  cmake -B build -S .    → generează sistemul de build în directorul build/
  cmake --build build    → compilează proiectul

### Cum hotărăște \`make\` ce are de făcut

\`make\` compară datele fișierelor. Dacă o dependență e mai nouă decât ținta sau ținta lipsește, rulează comenzile. Altfel nu face nimic:
~~~terminal
$ make
gcc -Wall -g -c main.c
gcc -Wall -g -c utils.c
gcc -o program main.o utils.o
$ make
make: Nothing to be done for 'all'.
$ touch utils.c
$ make
gcc -Wall -g -c utils.c
gcc -o program main.o utils.o
~~~

După \`touch\`, doar \`utils.o\` și programul au fost refăcute. În exemplul de mai sus, \`main.o\` depinde doar de \`main.c\`. Dacă \`main.c\` include \`utils.h\` și antetul se schimbă, \`make\` nu află, iar programul rămâne legat cu o declarație veche. Un \`make clean && make\` care „repară” ceva inexplicabil arată de obicei o dependență lipsă.

### Același Makefile, mai scurt

~~~makefile
CC = gcc
CFLAGS = -Wall -Wextra -g -MMD
OBJ = main.o utils.o

program: $(OBJ)
	$(CC) -o $@ $^

%.o: %.c
	$(CC) $(CFLAGS) -c $<

-include $(OBJ:.o=.d)

.PHONY: clean
clean:
	rm -f *.o *.d program
~~~

  $@  → ținta regulii
  $<  → prima dependență
  $^  → toate dependențele
  %   → orice nume; \`%.o: %.c\` e o regulă pentru toate fișierele

\`-MMD\` îi cere lui gcc să scrie dependențele de antete în fișiere \`.d\`, pe care \`make\` le include. Problema de mai sus dispare. \`.PHONY\` spune că \`clean\` nu e un fișier; fără el, un fișier numit \`clean\` ar face ca regula să nu mai ruleze.

### Erori din Makefile

• \`*** missing separator. Stop.\` Rândul de comandă începe cu spații în loc de Tab. Multe editoare transformă Tab-ul în spații; \`cat -A Makefile\` arată Tab-ul ca \`^I\`.
• \`No rule to make target 'util.c', needed by ...\` Un fișier din lista de dependențe nu există sau numele e greșit.
• \`make -n\` afișează comenzile fără să le execute.

### CMake, de la zero

CMake citește \`CMakeLists.txt\` și scrie Makefile-ul (sau proiectul Ninja, Visual Studio) în locul tău:
~~~cmake
cmake_minimum_required(VERSION 3.13)
project(Exemplu C)
add_executable(program main.c utils.c)
target_compile_options(program PRIVATE -Wall)
target_link_libraries(program PRIVATE m)
~~~

Totul se generează în \`build/\`, deci ștergerea lui te duce la starea inițială. Directorul nu se pune în Git.

Proiectele mai vechi, descărcate ca arhivă, urmează des schema \`./configure && make && sudo make install\`: configure verifică ce există pe sistem și scrie Makefile-ul. Ce instalezi astfel ajunge în \`/usr/local\` și nu e cunoscut de managerul de pachete, deci nu se actualizează și nu se dezinstalează prin el.

## 4. IDE-uri, editoare și biblioteci

IDE-uri (Integrated Development Environment):
• VS Code — universal, extensibil, gratuit, suport pentru orice limbaj prin extensii
• CLion (JetBrains) — dedicat C/C++, debugger integrat, refactoring avansat
• PyCharm (JetBrains) — dedicat Python, virtual env integrat
• IntelliJ IDEA (JetBrains) — dedicat Java, Kotlin
• Eclipse — Java, C/C++ (cu CDT)
• NetBeans — Java

Editoare terminal:
• vim/neovim — puternic, modal (insert/normal/visual mode), steep learning curve, omniprezent pe servere
• nano — simplu, indicat începătorilor (Ctrl+O save, Ctrl+X quit)
• emacs — extensibil, limbaj de configurare Lisp

Biblioteci:
• Biblioteci statice (.a) — codul este inclus direct în executabil la link-editare; executabilul este mai mare dar independent
• Biblioteci dinamice/shared (.so pe Linux, .dll pe Windows) — încărcate la rulare; economisesc spațiu (un singur .so pentru mai multe programe)

  ldd executabil    → afișează bibliotecile dinamice necesare
  ldconfig          → actualizează cache-ul bibliotecilor sistem

### O bibliotecă, în ambele feluri

~~~terminal
$ gcc -c aduna.c
$ ar rcs libaduna.a aduna.o
$ gcc -o static main.c -L. -l:libaduna.a
$ gcc -fPIC -shared -o libaduna.so aduna.c
$ gcc -o dinamic main.c -L. -laduna
$ ./dinamic
./dinamic: error while loading shared libraries: libaduna.so: cannot open shared object file: No such file or directory
$ LD_LIBRARY_PATH=. ./dinamic
5
~~~

Programul legat static conține funcția și merge oriunde. Cel dinamic a fost legat fără probleme, dar la pornire încărcătorul caută \`libaduna.so\` în directoarele lui, printre care nu e și directorul curent. \`-L\` ajută la compilare, nu la rulare.

Pentru rulare există trei soluții:
• \`LD_LIBRARY_PATH\`, bună pentru teste
• \`-Wl,-rpath,'$ORIGIN'\` la legare, care scrie în executabil „caută lângă mine”
• copierea bibliotecii în \`/usr/local/lib\`, urmată de \`sudo ldconfig\`

~~~terminal
$ ldd dinamic
        linux-vdso.so.1 (0x00007ffd3a5f2000)
        libaduna.so => not found
        libc.so.6 => /lib/x86_64-linux-gnu/libc.so.6 (0x00007f1c2a000000)
~~~

\`not found\` în ldd e primul lucru de căutat când un program refuză să pornească. Nu rula ldd pe un executabil în care nu ai încredere: pe unele sisteme poate ajunge să-l execute; \`objdump -p fișier | grep NEEDED\` doar îl citește.

Avantajul bibliotecilor dinamice nu e doar spațiul. O problemă de securitate din OpenSSL se repară înlocuind un singur \`.so\`, în timp ce programele legate static trebuie recompilate fiecare.

### vim, cât să te descurci pe un server

vim pornește în modul normal, unde tastele sunt comenzi, nu text:
  i          → modul de scriere; Esc te întoarce în modul normal
  :w         → salvează
  :q!        → iese fără să salveze
  :wq        → salvează și iese
  /text      → caută; \`n\` duce la următoarea apariție
  dd         → șterge linia; \`yy\` o copiază, \`p\` o lipește
  u          → anulează ultima modificare
  :%s/a/b/g  → înlocuiește peste tot, cu sintaxa lui sed

Dacă ai ajuns în vim fără să vrei, de exemplu la un \`git commit\` fără \`-m\`: Esc, apoi \`:q!\` și Enter. \`git config --global core.editor nano\` schimbă editorul folosit de Git.

## 5. Git — Controlul versiunilor

Git este sistemul de control al versiunilor distribuit creat de Linus Torvalds în 2005.

Comenzile Git esențiale:
  git init                          → inițializează repository local
  git clone URL                     → clonează un repository remote
  git add fișier / git add .        → adaugă fișiere în staging area
  git commit -m 'mesaj'             → salvează snapshot-ul staging-ului
  git status                        → starea fișierelor (modified/staged/untracked)
  git log / git log --oneline       → istoricul commit-urilor
  git diff                          → modificările care nu sunt încă în staging area

Lucrul cu branch-uri:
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
• Apache 2.0 — permisivă, cu protecție pentru patente

### Cele trei locuri

O modificare trece prin trei locuri: directorul de lucru (fișierele pe care le editezi), staging area (ce va intra în următorul commit) și istoricul. \`git add\` mută din primul în al doilea, \`git commit\` din al doilea în al treilea.
~~~terminal
$ git status
On branch main
Changes to be committed:
	new file:   a.txt

Changes not staged for commit:
	modified:   a.txt
~~~

\`a.txt\` apare de două ori, și nu e o greșeală: a fost adăugat, apoi modificat din nou. Commit-ul va conține varianta din momentul lui \`git add\`. \`git diff\` arată diferența față de staging, iar \`git diff --staged\` ce urmează să fie salvat.

Prima configurare, o singură dată pe fiecare calculator:
~~~bash
git config --global user.name "Ana Pop"
git config --global user.email ana@example.com
~~~

### Un conflict, de la început la sfârșit

Conflictul apare când două branch-uri au schimbat aceleași linii. Git nu alege în locul tău:
~~~terminal
$ git merge idee
Auto-merging a.txt
CONFLICT (content): Merge conflict in a.txt
Automatic merge failed; fix conflicts and then commit the result.
$ cat a.txt
<<<<<<< HEAD
one
=======
UNU
>>>>>>> idee
doi
~~~

Între \`<<<<<<< HEAD\` și \`=======\` e varianta branch-ului pe care te afli, sub ea varianta adusă. Editezi fișierul până arată cum trebuie, ștergi cele trei marcaje, apoi \`git add a.txt\` și \`git commit\`. Dacă te răzgândești, \`git merge --abort\` te întoarce la starea dinainte.

~~~terminal
$ git log --oneline --graph
*   880a824 Rezolv conflictul
|\\
| * c2cb302 Majuscule
* | 4dfe550 Engleza
|/
* c6554e7 Adaug doi
* e59ead0 Prima versiune
~~~

### Cum dai înapoi

| Vreau să | Comandă | Atinge istoricul? |
|---|---|---|
| renunț la modificările dintr-un fișier | \`git restore fișier\` | nu, dar modificările se pierd |
| scot un fișier din staging | \`git restore --staged fișier\` | nu |
| corectez ultimul commit, netrimis încă | \`git commit --amend\` | da |
| anulez un commit deja trimis | \`git revert ID\` | adaugă un commit invers |
| pun deoparte ce am în lucru | \`git stash\`, apoi \`git stash pop\` | nu |
| găsesc un commit „pierdut” | \`git reflog\` | nu |

> Atenție: \`git reset --hard\` șterge modificările nesalvate într-un commit, iar \`git push --force\` poate șterge munca altora de pe server. Pentru ce a fost deja trimis folosește \`git revert\`.

\`git restore\` și \`git switch\` există din Git 2.23. Pe Ubuntu 18.04 (Git 2.17) se folosește \`git checkout -- fișier\` și \`git checkout branch\`.

merge sau rebase? merge păstrează istoria așa cum a fost. rebase mută commit-urile tale peste cele noi și dă o istorie dreaptă, dar le schimbă identificatorii. Regula simplă: rebase doar pentru commit-uri pe care nu le-ai trimis încă.

### Ce nu se pune în Git

Un fișier \`.gitignore\` ține în afara istoriei ce se poate regenera și ce e secret:
~~~
*.o
build/
.venv/
node_modules/
.env
~~~

Fișierele urmărite deja nu sunt afectate de \`.gitignore\`; se scot cu \`git rm --cached fișier\`. O parolă ajunsă într-un commit rămâne în istorie și după ce ștergi fișierul: schimb-o imediat, chiar dacă rescrii istoria.

Un push respins cu \`rejected ... (fetch first)\` înseamnă că pe server există commit-uri pe care nu le ai: \`git pull\`, rezolvi eventualele conflicte, apoi din nou \`git push\`.

Un proiect public fără fișier de licență nu e „liber”: implicit, toate drepturile aparțin autorului. Alege o licență înainte să-l publici.

## 6. Când programul compilează, dar nu merge

Un program C care citește unde nu are voie se oprește cu un mesaj scurt:
~~~terminal
$ ./cauta
Segmentation fault (core dumped)
~~~

Nu presupune, întreabă un depanator. Compilat cu \`-g\`, programul îi poate spune linia:
~~~terminal
$ gcc -g -O0 -o cauta cauta.c
$ gdb -q ./cauta
(gdb) run
Program received signal SIGSEGV, Segmentation fault.
0x000055555555513d in lungime (s=0x0) at cauta.c:5
5           while (s[n] != '\\0') n++;
(gdb) backtrace
#0  0x000055555555513d in lungime (s=0x0) at cauta.c:5
#1  0x0000555555555171 in main () at cauta.c:11
~~~

\`s=0x0\` spune tot: funcția a primit un pointer NULL. \`backtrace\` arată drumul: \`main\` a chemat \`lungime\` de la linia 11. Acolo e greșeala, nu la linia 5.

  break cauta.c:11   → oprește la o linie
  next / step        → linia următoare / intră în funcție
  print n            → valoarea unei variabile
  info locals        → toate variabilele locale
  continue / quit    → continuă / ieși

### Greșeli de memorie care nu se văd

Scrierea dincolo de capătul unui vector poate trece neobservată luni de zile. Două unelte o găsesc:
  gcc -g -fsanitize=address prog.c  → programul se verifică singur la rulare și arată linia
  valgrind ./prog                   → verifică un program deja compilat, mult mai lent

### Când greșeala nu e în cod

• Merge la tine, nu și la coleg: compară \`ldd\`, versiunea compilatorului (\`gcc --version\`) și arhitectura (\`file program\`).
• Mergea ieri: \`git diff\` arată ce s-a schimbat, iar \`git bisect\` caută prin jumătățiri commit-ul care a stricat.
• Nu găsește un fișier: \`strace -e trace=openat ./prog\` arată unde îl caută de fapt.

## Exerciții

### Pe bucăți
Scrie \`main.c\`, \`aduna.c\` și \`aduna.h\` ca în [6.2]. Compilează doar \`main.c\` în executabil și citește eroarea, apoi repară.
Rezolvare:
~~~terminal
$ printf 'int aduna(int a, int b);\\n' > aduna.h
$ printf '#include "aduna.h"\\nint aduna(int a, int b) { return a + b; }\\n' > aduna.c
$ gcc -Wall -o prog main.c
undefined reference to \`aduna'
$ gcc -Wall -o prog main.c aduna.c && ./prog
5
~~~
Eroarea vine de la link-editor: compilatorul s-a mulțumit cu declarația din antet.

### De ce nu se recompilează?
Scrie Makefile-ul lung din [6.3] pentru aceste fișiere, fără să treci \`aduna.h\` la dependențe. Compilează, schimbă tipul din antet, rulează din nou make. Ce observi? Repară.
Rezolvare:
\`make\` răspunde \`Nothing to be done\`, deși programul nu mai corespunde antetului: datele fișierelor \`.c\` nu s-au schimbat, iar de \`.h\` nu știe. Se adaugă antetul la dependențe (\`main.o: main.c aduna.h\`) sau se folosesc \`-MMD\` și \`-include\`, care fac lista automat.

### Un conflict provocat
Într-un repository nou, creează un conflict pe o singură linie și rezolvă-l. Arată istoricul ca graf.
Rezolvare:
~~~bash
git init conflict && cd conflict
echo unu > a.txt && git add a.txt && git commit -m 'Prima versiune'
git checkout -b idee
echo UNU > a.txt && git commit -am 'Majuscule'
git checkout -
echo one > a.txt && git commit -am 'Engleza'
git merge idee
echo 'one (unu)' > a.txt
git add a.txt && git commit -m 'Rezolv conflictul'
git log --oneline --graph
~~~
\`git checkout -\` te întoarce la branch-ul anterior, fie că se numește \`main\`, fie \`master\`.

### Statică sau dinamică?
Află dacă \`/bin/ls\` e legat static sau dinamic și de câte biblioteci depinde.
Rezolvare:
~~~terminal
$ file /bin/ls | grep -o 'dynamically linked'
dynamically linked
$ ldd /bin/ls | wc -l
7
~~~
Numărul poate diferi. Lista include și \`linux-vdso.so.1\`, oferit direct de kernel, și încărcătorul \`ld-linux\`.

## Întrebări

? Care sunt cele patru etape ale compilării cu GCC?
= Preprocesare (\`#include\`, \`#define\`), compilare în asamblare (\`.s\`), asamblare în cod obiect (\`.o\`), link-editare în executabil.
? Primești „undefined reference to \`sqrt\`”. Ce lipsește?
= Legarea cu biblioteca matematică: \`-lm\`, scris după fișierele sursă. Compilarea a reușit, problema e la link-editare.
? Cum decide \`make\` dacă reface un fișier?
= Compară datele: reface ținta dacă lipsește sau dacă o dependență e mai nouă decât ea.
? Ce înseamnă „missing separator” într-un Makefile?
= Un rând de comandă începe cu spații în loc de Tab.
? Ce avantaj are o bibliotecă dinamică la o actualizare de securitate?
= Se înlocuiește un singur fișier \`.so\` și toate programele care îl folosesc sunt reparate la următoarea pornire. Cele legate static trebuie recompilate.
? Diferența dintre \`git add\` și \`git commit\`?
= \`add\` pune modificarea în staging area. \`commit\` salvează în istoric ce e în staging.
? Ai trimis pe server un commit greșit. Îl anulezi cu reset sau cu revert?
= Cu \`git revert\`, care adaugă un commit invers. \`reset\` ar rescrie o istorie pe care o au deja și alții.
? Ce face \`-g\` la compilare?
= Adaugă informații pentru depanator: numele variabilelor și legătura dintre instrucțiuni și liniile din sursă.
? Cu ce diferă licența MIT de GPL?
= MIT permite folosirea codului și în produse închise, dacă păstrezi nota de copyright. GPL cere ca programele derivate pe care le distribui să fie tot GPL, cu sursa disponibilă.
`;export{e as default};
