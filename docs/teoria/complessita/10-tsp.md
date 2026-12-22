# 10 · Il problema del commesso viaggiatore (TSP)

!!! abstract "In breve"
    - **TSP** = in un grafo completo pesato trovo il **ciclo hamiltoniano di peso minimo** (passo per ogni città **una e una sola volta** e torno al punto di partenza).
    - È **NP-difficile** e nel caso generale **non è in APX** (se \(P\ne NP\) non si può approssimare entro una costante).
    - Applicazioni: foratura di circuiti stampati, scheduling con setup che dipendono dalla sequenza, picking in magazzino, flow shop senza buffer, vehicle routing.
    - Formulazioni PLI: assegnamento + **vincoli di eliminazione dei sottocicli** (DFJ, in numero esponenziale) oppure **MTZ** (compatta, con variabili d'ordine).

*Lezione 12 — ven 16/10/2026*

---

## Definizione

- **A parole**: ho delle città collegate da strade; trovo il giro più corto che passa per tutte le città **una sola volta** e torna a quella di partenza.
- **Con i grafi**: dato un grafo (orientato) **completo** con pesi sugli archi (città = nodi, strade = archi, distanze = pesi), trovo il **ciclo hamiltoniano** di peso minimo.
- **Ciclo hamiltoniano** = ciclo che passa per **tutti** i nodi **una e una sola volta**.

**Simmetrico** (STSP): \(c_{ij}=c_{ji}\), grafo non orientato. **Asimmetrico** (ATSP): in generale \(c_{ij}\neq c_{ji}\).

Quanti tour ci sono con \(n\) città? \((n-1)!\) nel caso asimmetrico, \((n-1)!/2\) nel simmetrico → enumerarli è impossibile già con qualche decina di città.

(Curiosità: anche in un romanzo di Montalbano il commissario chiede a Mimì di tracciare sullo stradario il percorso più breve tra le case di una lista di persone. È un TSP.)

## Un po' di storia (a grandi linee)

- **Ottocento**: Hamilton e Kirkman. Nel **1859** Hamilton inventa l'**Icosian Game**: su un dodecaedro di legno con una città su ogni vertice, trovare un giro lungo gli spigoli che tocchi ogni città una volta e torni all'inizio → è un problema di **ciclo hamiltoniano**.
- **Anni '30**: la forma generale la studia **Karl Menger** (Vienna, Harvard); poi la rilanciano **Whitney** e **Flood** a Princeton.
- **1954**: **Dantzig, Fulkerson e Johnson** risolvono all'ottimo un'istanza di **49 città** con i **piani di taglio** → nasce l'approccio moderno.
- Poi una serie di record: 64 città (Held-Karp, 1971), 120 (Grötschel, 1977), 318 (Crowder-Padberg, 1980), 2.392 (Padberg-Rinaldi, 1987), fino a 24.978 città nel 2004 (Applegate, Bixby, Chvátal, Cook, Helsgaun — il gruppo di **Concorde**).
- **Record attuale**: **pla85900** (85.900 città, nata dal disegno di circuiti VLSI ai Bell Labs) risolta all'ottimo nel **2006**: ancora oggi la più grande.

Curiosità:

- concorso Procter & Gamble del 1962 con 33 città (pareggio tra più persone che trovarono l'ottimo);
- l'"**Odissea ottimizzata**" (Grötschel e Padberg): Ulisse da Troia a Itaca poteva fare 509 km, ne ha fatti 9.913 passando per 15 luoghi; il giro ottimo per quei 15 luoghi è di 6.859 km (3.054 in meno);
- tour ottimi dei capoluoghi di contea USA, dei college, delle tappe di Pokémon Go; la **Mona Lisa TSP** (100.000 città).

---

## Applicazioni

### Foratura di circuiti stampati

Un robot con trapano parte da una posizione iniziale e deve fare \(n\) fori. **Foro = nodo**, tempo di spostamento = peso. La distanza dipende da come si muove il robot:

- **norma \(L_1\)** (Manhattan): si muove solo parallelo agli assi → \(|x_1-x_2|+|y_1-y_2|\);
- **norma \(L_2\)** (euclidea): si muove in qualunque direzione;
- con due motori indipendenti che vanno insieme → \(L_\infty=\max\{|\Delta x|,|\Delta y|\}\).

Risolvere il TSP all'ottimo ha dato grossi miglioramenti rispetto alle soluzioni "industriali" (es. una scheda con oltre 2.000 fori).

### Scheduling con setup che dipendono dalla sequenza

Una macchina, \(n\) pezzi. Se dopo il pezzo \(i\) faccio il pezzo \(j\) devo **riattrezzare** la macchina per un tempo \(t_{ij}\) (es. cambio colore in verniciatura). Minimizzare il tempo totale = trovare l'ordine dei pezzi che minimizza la somma dei setup → **ATSP** sui pezzi (più un nodo fittizio per inizio/fine).

### Magazzini

- **picking**: il percorso più veloce per prendere tutti gli articoli di un ordine (vedi il [caso del magazzino](../analytics/21-caso-magazzino.md));
- **controllo dei carrelli gru** nei magazzini automatici.

### Catena di montaggio a 2 stazioni senza buffer (flow shop)

\(n\) lavori, ognuno fa un'operazione sulla stazione A (tempo \(a_i\)) e poi su B (tempo \(b_i\)). **Non c'è buffer** tra A e B: devo **ritardare** l'ingresso di un pezzo in A per non creare coda davanti a B. Obiettivo: finire tutto il prima possibile (makespan).

Se \(j\) viene subito dopo \(i\), tra l'inizio di \(i\) e l'inizio di \(j\) su A passa \(a_i + c_{ij}\), con

\[
c_{ij}=\max\{0,\ b_i - a_j\}
\]

(se \(j\) finisse A prima che B si liberi da \(i\), resterebbe bloccato: allora lo faccio partire più tardi). \(c_{ij}\) fa da "distanza" tra i due pezzi.

**Grafo associato**: un nodo per lavoro + un nodo fittizio \(F\); archi \((F,i)\) di peso 0; \((i,F)\) di peso \(a_i+b_i\) (l'ultimo lavoro deve finire su tutte e due); \((i,j)\) di peso \(a_i+c_{ij}\). → **Tour minimo = makespan minimo**.

??? example "Esempio numerico (mio)"
    \(t_i=(a_i,b_i)=(4,3)\), \(t_j=(2,5)\).

    - \(i\) poi \(j\): \(c_{ij}=\max\{0,3-2\}=1\) → arco \((i,j)\) pesa \(4+1=5\); tour \(F\to i\to j\to F\): \(0+5+(2+5)=12\).
    - \(j\) poi \(i\): \(c_{ji}=\max\{0,5-4\}=1\) → arco \((j,i)\) pesa \(2+1=3\); tour \(F\to j\to i\to F\): \(0+3+(4+3)=10\). **Meglio.**

    Controllo \(i\to j\): \(i\) su A in [0,4], su B in [4,7]; \(j\) entra in A a 5, esce a 7 quando B si libera, su B in [7,12] → makespan 12 ✓.

### Distribuzione: Vehicle Routing

- **TSP**: un solo giro che parte dal deposito e tocca tutti i clienti.
- **VRP**: **più veicoli** (più giri) dallo stesso deposito, di solito con **capacità**.

### Caso reale: Amazon Last Mile Routing Research Challenge (2021)

- Ogni giorno decine di migliaia di autisti Amazon fanno un tour TSP di ~150 fermate, partendo e tornando al deposito.
- La sfida (gennaio 2021, premio 175.000 \$, 2.285 partecipanti) chiedeva approcci di **IA / machine learning / deep learning** che **battessero i metodi classici di ricerca operativa** e producessero sequenze **simili a quelle degli autisti esperti**.
- Dati: 6.112 percorsi da 32 a 237 fermate (media 148), con la sequenza vera seguita dall'autista; valutazione finale su 3.050 percorsi mai visti.
- **L'obiettivo non era il tour più corto, ma quello più vicino alle scelte reali degli autisti.** Metrica (0 = identici, più basso è meglio): *sequence deviation* (quanto è spostata ogni fermata) ed *edit distance* pesata con i tempi di viaggio.
- **Ha vinto un team di ricercatori del TSP** (Cook, Held, Helsgaun) con un metodo di **ottimizzazione**: proprio l'approccio che la sfida voleva superare.
- Morale: la buona ottimizzazione, anche con obiettivi "imparati" dai dati, resta competitiva.

---

## Varianti

TSP simmetrico e asimmetrico · TSP con **precedenze** o **finestre temporali** · TSP **online** · **m-TSP** (più commessi) · **prize collecting** TSP (non devo visitare tutti; premi/penalità) · **problema del postino cinese** (coprire tutti gli **archi**, non i nodi; non orientato, orientato, misto) · bus, truck, **vehicle routing** · routing su archi/nodi con capacità.

---

## Formulazioni PLI

### Caso asimmetrico — assegnamento + eliminazione dei sottocicli (Dantzig-Fulkerson-Johnson)

\(x_{ij}=1\) se il tour va da \(i\) a \(j\).

\[
\begin{aligned}
\min\ & \sum_i\sum_{j\ne i} c_{ij}x_{ij}\\
\text{s.t. } & \sum_{i\ne j} x_{ij}=1 && \forall j \quad (1)\ \text{entro una volta}\\
& \sum_{j\ne i} x_{ij}=1 && \forall i \quad (2)\ \text{esco una volta}\\
& x_{ij}\in\{0,1\} && (3)
\end{aligned}
\]

(1)–(3) è il **problema di assegnamento**: ogni città è visitata una volta, **ma non basta**. Posso ottenere **più sottocicli** separati, es. \(1\to2\to5\to1\) e \(3\to6\to4\to3\): rispettano (1) e (2) ma non sono un tour.

--8<-- "fig/sottocicli.svg"

**Vincoli di eliminazione dei sottocicli (SEC)**, due forme equivalenti:

\[
\sum_{i\in S}\sum_{j\in S} x_{ij}\le |S|-1\qquad \forall S\subset V,\ 2\le|S|\le n-1
\]

(dentro un sottoinsieme proprio non posso chiudere un ciclo), oppure

\[
\sum_{i\in S}\sum_{j\notin S} x_{ij}\ge 1\qquad \forall S\subset V,\ S\ne\emptyset
\]

(da ogni sottoinsieme proprio devo **uscire** almeno una volta).

Occhio: sono **esponenziali** (\(\approx 2^n\)) → in pratica si aggiungono **solo quelli violati**, man mano (*cutting planes / lazy constraints*). Vedi [laboratorio](../../laboratorio/ampl-tsp.md).

### Caso simmetrico

\(x_e=1\) se lo spigolo \(e\) è nel tour; \(\delta(v)\) = spigoli che toccano \(v\); \(E(S)\) = spigoli con entrambi gli estremi in \(S\).

\[
\min\sum_{e\in E} c_ex_e\quad\text{s.t.}\quad \sum_{e\in\delta(v)}x_e=2\ \ \forall v\in V\ \ \text{(grado 2)},\qquad \sum_{e\in E(S)}x_e\le|S|-1\ \ \forall S\subset V,\ 3\le|S|\le|V|-1,\qquad x_e\in\{0,1\}
\]

### Formulazione compatta (Miller-Tucker-Zemlin, MTZ)

Aggiungo variabili d'ordine \(u_i\) = posizione del nodo \(i\) nel tour (il nodo 1 è la partenza):

\[
u_i - u_j + n\,x_{ij}\le n-1\qquad \forall i,j\in V\setminus\{1\},\ i\ne j,\qquad 1\le u_i\le n-1
\]

Perché funziona:

- se \(x_{ij}=1\) → \(u_j\ge u_i+1\): lungo il tour l'ordine cresce sempre;
- un ciclo che non passa dal nodo 1 dovrebbe far crescere l'ordine all'infinito → impossibile → ogni ciclo **deve passare dal nodo 1** (escluso dai vincoli) → niente sottocicli;
- se \(x_{ij}=0\) il vincolo è inattivo.

Vincoli in numero **polinomiale** (\(\approx n^2\)), ma **rilassamento continuo più debole** di DFJ.

| | DFJ (subtour elimination) | MTZ |
|---|---|---|
| vincoli | esponenziali | \(O(n^2)\) |
| variabili | \(n(n-1)\) binarie | \(+\,(n-1)\) continue/intere |
| rilassamento LP | **forte** | debole |
| in pratica | tagli aggiunti dinamicamente (Concorde) | facile da scrivere, istanze piccole |

---

## Verifica

??? exam "Definisci il TSP e scrivi una formulazione PLI."
    Ciclo hamiltoniano di costo minimo su un grafo completo pesato. Formulazione: vincoli di assegnamento (entro ed esco una volta da ogni nodo) + vincoli di eliminazione dei sottocicli (DFJ) oppure MTZ. Va spiegato perché senza SEC escono sottocicli.

??? exam "Perché i vincoli di assegnamento non bastano? Come si eliminano i sottocicli?"
    Perché una soluzione fatta di più cicli separati rispetta comunque "entra ed esce una volta". Si aggiungono i SEC (\(\sum_{i,j\in S}x_{ij}\le|S|-1\) oppure \(\sum_{i\in S,j\notin S}x_{ij}\ge1\)), esponenziali, generati man mano quando violati; oppure i vincoli MTZ con variabili d'ordine, polinomiali ma più deboli.

??? exam "Descrivi alcune applicazioni del TSP."
    Foratura di circuiti stampati (fori = nodi, distanza L1/L2), scheduling con setup dipendenti dalla sequenza, picking in magazzino, flow shop a 2 stazioni senza buffer (con \(c_{ij}=\max\{0,b_i-a_j\}\) e nodo fittizio), routing di veicoli (VRP).

??? exam "Spiega come il flow shop a due macchine senza buffer si riduce a un TSP."
    Un nodo per lavoro + nodo fittizio F. Arco (i,j) con peso \(a_i+c_{ij}\), dove \(c_{ij}=\max\{0,b_i-a_j\}\) è il ritardo che serve perché j non resti bloccato davanti a B; archi (F,i) peso 0, (i,F) peso \(a_i+b_i\). La lunghezza del tour è il makespan di quella sequenza.

??? exam "Cosa insegna la Amazon Last Mile Routing Challenge?"
    L'obiettivo era imitare le scelte reali degli autisti (metriche di somiglianza, non di lunghezza), e l'idea era che ML/IA battessero la RO. Ha vinto un team di esperti di TSP con metodi di ottimizzazione: la RO, unita ai dati, resta lo stato dell'arte.

??? exam "Che cosa significa che il TSP non è in APX?"
    Che, se \(P\ne NP\), non c'è un algoritmo polinomiale che garantisca una soluzione entro un fattore costante dall'ottimo per il TSP generale (senza ipotesi sulle distanze). Con la disuguaglianza triangolare (TSP metrico) invece esistono algoritmi approssimati (es. 2 con il doppio MST, 1,5 con Christofides).
