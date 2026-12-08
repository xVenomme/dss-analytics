# 10 · Il problema del commesso viaggiatore (TSP)

!!! abstract "In breve"
    **TSP**: dato un grafo completo pesato, trovare il **ciclo hamiltoniano di peso minimo** (visitare ogni città **una e una sola volta** e tornare al punto di partenza). È **NP-difficile** e, nel caso generale, **non è in APX** (non approssimabile a meno di una costante se \(P\ne NP\)). Applicazioni: foratura di circuiti stampati, scheduling con setup dipendenti dalla sequenza, picking in magazzino, flow shop senza buffer, vehicle routing. Formulazioni PLI: assegnamento + **vincoli di eliminazione dei sottocicli** (DFJ, numero esponenziale) oppure **MTZ** (compatta, variabili d'ordine).

*Lezione 12 — ven 16/10/2026*

---

## Definizione

- **A parole**: data una rete di città collegate da strade, trovare il percorso più breve che visita tutte le città **una sola volta** e torna alla città di partenza.
- **Con i grafi**: dato un grafo (orientato) **completo** con pesi sugli archi (città = nodi, strade = archi, distanze = pesi), trovare il **ciclo hamiltoniano** di peso minimo.
- **Ciclo hamiltoniano**: ciclo che attraversa **tutti** i nodi **una e una sola volta**.

**Simmetrico** (STSP): \(c_{ij}=c_{ji}\), grafo non orientato. **Asimmetrico** (ATSP): \(c_{ij}\neq c_{ji}\) in generale.

Numero di tour possibili con \(n\) città: \((n-1)!\) nel caso asimmetrico, \((n-1)!/2\) nel simmetrico → enumerare è impossibile già per poche decine di città.

## Un po' di storia (da conoscere a grandi linee)

- **Ottocento**: Hamilton e Kirkman. Nel **1859** Hamilton propose l'**Icosian Game**: trovare su un dodecaedro un itinerario lungo gli spigoli che tocchi ogni vertice una volta e torni all'inizio → un problema di **ciclo hamiltoniano**.
- **Anni '30**: forma generale studiata da **Karl Menger** (Vienna, Harvard), poi promossa da **Whitney** e **Flood** a Princeton.
- **1954**: **Dantzig, Fulkerson e Johnson** risolvono all'ottimo un'istanza di **49 città** con i **piani di taglio** — nasce l'approccio moderno.
- Poi una lunga serie di record (Held-Karp, Grötschel, Padberg-Rinaldi, fino ad Applegate-Bixby-Chvátal-Cook con **Concorde**).
- **Record attuale**: istanza **pla85900** (85.900 città, nata dal disegno di circuiti VLSI) risolta all'ottimo nel **2006**, ancora la più grande.

Curiosità: concorso Procter & Gamble del 1962 (33 città); l'"Odissea ottimizzata" di Grötschel e Padberg (il viaggio di Ulisse riordinato in modo ottimo è molto più corto di quello del poema); tour ottimi dei capoluoghi di contea USA, dei college, delle tappe di Pokémon Go; la **Mona Lisa TSP** (100.000 città).

---

## Applicazioni

### Foratura di circuiti stampati

Un robot con trapano parte da una posizione iniziale e deve praticare \(n\) fori. **Foro = nodo**, tempo di spostamento = peso. La distanza dipende dalla tecnologia:

- **norma \(L_1\)** (Manhattan): il robot si muove solo parallelamente agli assi, \(|x_1-x_2|+|y_1-y_2|\);
- **norma \(L_2\)** (euclidea): si muove in qualunque direzione;
- con due motori indipendenti che si muovono insieme, \(L_\infty=\max\{|\Delta x|,|\Delta y|\}\).

Risolvere il TSP all'ottimo ha portato a forti riduzioni rispetto alle soluzioni "industriali".

### Scheduling con tempi di setup dipendenti dalla sequenza

Una macchina, \(n\) pezzi; se dopo il pezzo \(i\) lavoro il pezzo \(j\) devo **riattrezzare** la macchina per un tempo \(t_{ij}\) (es. cambio colore in verniciatura). Minimizzare il tempo totale = trovare un ordine dei pezzi che minimizza la somma dei setup → **ATSP** sui pezzi (più un nodo fittizio per inizio/fine).

### Magazzini

- **Picking**: percorso che minimizza il tempo per prelevare tutti gli articoli di un ordine (vedi il [caso del magazzino](../analytics/21-caso-magazzino.md));
- **controllo dei carrelli gru** nei magazzini automatici.

### Flow shop a 2 stazioni senza buffer

\(n\) lavori, ognuno con un'operazione sulla stazione A (tempo \(a_i\)) e poi su B (tempo \(b_i\)). **Nessun buffer** tra A e B: l'ingresso di un pezzo in A va **ritardato** per non creare code davanti a B. Obiettivo: minimo tempo di completamento (makespan).

Se \(j\) segue subito \(i\), tra l'inizio di \(i\) e l'inizio di \(j\) su A passa \(a_i + c_{ij}\) con

\[
c_{ij}=\max\{0,\ b_i - a_j\}
\]

(se \(j\) finisse A prima che B si liberi da \(i\), resterebbe bloccato: lo faccio partire più tardi).

**Grafo associato**: un nodo per lavoro + un nodo fittizio \(F\); archi \((F,i)\) di peso 0, \((i,F)\) di peso \(a_i+b_i\) (l'ultimo lavoro deve finire su entrambe), \((i,j)\) di peso \(a_i+c_{ij}\). Il **tour minimo = makespan minimo**.

??? example "Esempio numerico"
    \(t_i=(a_i,b_i)=(4,3)\), \(t_j=(2,5)\).

    - \(i\) poi \(j\): \(c_{ij}=\max\{0,3-2\}=1\) → arco \((i,j)\) pesa \(4+1=5\); tour \(F\to i\to j\to F\): \(0+5+(2+5)=12\).
    - \(j\) poi \(i\): \(c_{ji}=\max\{0,5-4\}=1\) → arco \((j,i)\) pesa \(2+1=3\); tour \(F\to j\to i\to F\): \(0+3+(4+3)=10\). **Meglio.**

    Verifica di \(i\to j\): \(i\) su A in [0,4], su B in [4,7]; \(j\) entra in A a 5, esce a 7 quando B si libera, B in [7,12] → makespan 12 ✓.

### Distribuzione: Vehicle Routing

- **TSP**: un solo percorso che parte dal deposito e tocca tutti i clienti.
- **VRP**: **più veicoli** (più percorsi) che partono dallo stesso deposito, di solito con **capacità**.

### Caso reale: Amazon Last Mile Routing Research Challenge (2021)

- Contesto: ogni furgone Amazon fa un tour TSP di ~150 fermate partendo e tornando al deposito.
- La sfida (premio 175.000 \$) chiedeva approcci di **IA / machine learning / deep learning** per generare sequenze che **imitassero i percorsi reali degli autisti esperti**, superando i metodi tradizionali di ricerca operativa.
- **L'obiettivo non era il tour più corto ma quello più vicino alle scelte degli autisti**; metrica: *sequence deviation* (quanto ogni fermata è spostata) ed *edit distance* pesata con i tempi di viaggio (0 = identico).
- **Ha vinto un team di ricercatori del TSP** (Cook, Held, Helsgaun) con un metodo basato su **algoritmi di ottimizzazione** — proprio l'approccio che la sfida voleva superare. Lezione: la buona ottimizzazione (anche con obiettivi "appresi") resta competitiva.

---

## Varianti

TSP simmetrico e asimmetrico · TSP con **precedenze** o **finestre temporali** · TSP **online** · **m-TSP** (più commessi) · **prize collecting** TSP (non serve visitare tutti; premi/penalità) · **problema del postino cinese** (coprire tutti gli **archi**, non i nodi; non orientato, orientato, misto) · bus, truck, **vehicle routing** · edge/arc e node routing con capacità.

---

## Formulazioni PLI

### Caso asimmetrico — assegnamento + subtour elimination (Dantzig-Fulkerson-Johnson)

\(x_{ij}=1\) se il tour va da \(i\) a \(j\).

\[
\begin{aligned}
\min\ & \sum_i\sum_{j\ne i} c_{ij}x_{ij}\\
\text{s.t. } & \sum_{i\ne j} x_{ij}=1 && \forall j \quad (1)\ \text{si entra una volta}\\
& \sum_{j\ne i} x_{ij}=1 && \forall i \quad (2)\ \text{si esce una volta}\\
& x_{ij}\in\{0,1\} && (3)
\end{aligned}
\]

(1)–(3) è il **problema di assegnamento**: garantisce che ogni città sia visitata una volta, **ma non basta**. Una soluzione può essere formata da **più sottocicli** disgiunti, es. \(1\to2\to5\to1\) e \(3\to6\to4\to3\).

**Vincoli di eliminazione dei sottocicli (SEC)**, due forme equivalenti:

\[
\sum_{i\in S}\sum_{j\in S} x_{ij}\le |S|-1\qquad \forall S\subset V,\ 2\le|S|\le n-1
\]

(dentro un sottoinsieme proprio non si può chiudere un ciclo), oppure

\[
\sum_{i\in S}\sum_{j\notin S} x_{ij}\ge 1\qquad \forall S\subset V,\ S\ne\emptyset
\]

(da ogni sottoinsieme proprio si deve **uscire** almeno una volta). Sono in numero **esponenziale** (\(\approx 2^n\)) → si aggiungono **dinamicamente** solo quelli violati (*cutting planes / lazy constraints*), vedi [laboratorio](../../laboratorio/ampl-tsp.md).

### Caso simmetrico

\(x_e=1\) se lo spigolo \(e\) è nel tour; \(\delta(v)\) = spigoli incidenti in \(v\); \(E(S)\) = spigoli con entrambi gli estremi in \(S\).

\[
\min\sum_{e\in E} c_ex_e\quad\text{s.t.}\quad \sum_{e\in\delta(v)}x_e=2\ \ \forall v\in V\ \ \text{(grado 2)},\qquad \sum_{e\in E(S)}x_e\le|S|-1\ \ \forall S\subset V,\ 3\le|S|\le|V|-1,\qquad x_e\in\{0,1\}
\]

### Formulazione compatta (Miller-Tucker-Zemlin, MTZ)

Si aggiungono variabili d'ordine \(u_i\) = posizione del nodo \(i\) nel tour (il nodo 1 è la partenza):

\[
u_i - u_j + n\,x_{ij}\le n-1\qquad \forall i,j\in V\setminus\{1\},\ i\ne j,\qquad 1\le u_i\le n-1
\]

Se \(x_{ij}=1\) il vincolo dà \(u_j\ge u_i+1\): lungo il tour l'ordine cresce, quindi ogni ciclo **deve passare dal nodo 1** (che è escluso dai vincoli) → nessun sottociclo. Se \(x_{ij}=0\) il vincolo è inattivo. Numero **polinomiale** di vincoli (\(\approx n^2\)), ma **rilassamento continuo più debole** di DFJ.

| | DFJ (subtour elimination) | MTZ |
|---|---|---|
| Vincoli | esponenziali | \(O(n^2)\) |
| Variabili | \(n(n-1)\) binarie | \(+\,(n-1)\) continue/intere |
| Rilassamento LP | **forte** | debole |
| Uso pratico | generazione dinamica dei tagli (Concorde) | facile da scrivere, istanze piccole |

---

## Verifica

??? exam "Definisci il TSP e scrivi una formulazione PLI."
    Ciclo hamiltoniano di costo minimo su un grafo completo pesato. Formulazione: vincoli di assegnamento (entra ed esce una volta da ogni nodo) + vincoli di eliminazione dei sottocicli (DFJ) oppure MTZ. Spiegare perché senza SEC si ottengono sottocicli.

??? exam "Perché i vincoli di assegnamento non bastano? Come si eliminano i sottocicli?"
    Perché una soluzione con più cicli disgiunti rispetta comunque "entra ed esce una volta". Si aggiungono i SEC (\(\sum_{i,j\in S}x_{ij}\le|S|-1\) o \(\sum_{i\in S,j\notin S}x_{ij}\ge1\)), esponenziali, generati dinamicamente quando violati; oppure i vincoli MTZ con variabili d'ordine, polinomiali ma più deboli.

??? exam "Descrivi alcune applicazioni del TSP."
    Foratura di circuiti stampati (fori = nodi, distanza L1/L2), scheduling con setup dipendenti dalla sequenza, picking in magazzino, flow shop a 2 stazioni senza buffer (riduzione con \(c_{ij}=\max\{0,b_i-a_j\}\) e nodo fittizio), routing di veicoli (VRP).

??? exam "Spiega come il flow shop a due macchine senza buffer si riduce a un TSP."
    Un nodo per lavoro + nodo fittizio F. Arco (i,j) con peso \(a_i+c_{ij}\), \(c_{ij}=\max\{0,b_i-a_j\}\) = ritardo necessario perché j non si blocchi davanti a B; archi (F,i) peso 0, (i,F) peso \(a_i+b_i\). La lunghezza del tour è il makespan della sequenza.

??? exam "Cosa insegna la Amazon Last Mile Routing Challenge?"
    L'obiettivo era imitare le scelte reali degli autisti (metriche di somiglianza, non lunghezza), con l'idea che ML/IA battessero la RO. Ha vinto un team di esperti di TSP con metodi di ottimizzazione: la RO, combinata con dati, rimane lo stato dell'arte.

??? exam "Che cosa significa che il TSP non è in APX?"
    Che, se \(P\ne NP\), non esiste un algoritmo polinomiale che garantisca una soluzione entro un fattore costante dall'ottimo per il TSP generale (senza ipotesi sulle distanze). Con la disuguaglianza triangolare (TSP metrico) invece esistono algoritmi approssimati (es. 2 con il doppio MST, 1,5 con Christofides).
