# 17 · Quantum Annealing

!!! abstract "In breve"
    - **Quantum Annealing** (QA) = metodo euristico per cercare il **minimo globale** di una funzione usando la fisica quantistica (**sovrapposizione**, **entanglement**, **tunneling**).
    - Idea: **codifico** il problema in un sistema di **qubit** la cui **Hamiltoniana** (energia) è proprio la funzione obiettivo → stato di minima energia = soluzione ottima.
    - Il problema va scritto come **QUBO** (quadratico, senza vincoli, binario: i vincoli diventano **penalità**) o, in modo equivalente, come modello di **Ising**.
    - Pipeline (D-Wave): **QUBO → grafo del problema → topologia della QPU → embedding → annealing → letture ripetute**.
    - Differenza dal SA: il SA **scavalca** le barriere grazie alla temperatura, il QA le **attraversa** (tunneling).

*Lezione 18 — ven 30/10/2026 (seminario dell'ing. S. Caroppo)*

---

## Le tre proprietà quantistiche

| Proprietà | A parole mie | Perché mi serve |
|---|---|---|
| **Sovrapposizione** | un bit classico è 0 **oppure** 1; un qubit è 0 **e** 1 "insieme", ognuno con una probabilità (come una moneta che gira: né testa né croce finché non la fermo). Quando lo misuro leggo un solo valore. \(n\) qubit sono in sovrapposizione di tutte le \(2^n\) stringhe | "esploro" tutte le configurazioni insieme |
| **Entanglement** | gli stati di più qubit sono legati: misurarne uno mi dice qualcosa sull'altro (es. due qubit danno sempre lo stesso valore, 00 o 11, mai 01 o 10, anche se ognuno da solo sembra casuale) | rappresento le interazioni tra variabili e le **catene** di qubit |
| **Tunneling** | il sistema può **attraversare** una barriera di energia invece di salirci sopra | esco dai minimi locali (utile con barriere **alte ma strette**) |

```mermaid
flowchart LR
  subgraph SA[Simulated Annealing]
    a1[minimo locale] -- "sale sopra la barriera (temperatura)" --> a2[minimo globale]
  end
  subgraph QA[Quantum Annealing]
    b1[minimo locale] -- "attraversa la barriera (tunneling)" --> b2[minimo globale]
  end
```

---

## Dal problema al sistema fisico

- \(n\) variabili binarie ↔ \(n\) qubit → \(N=2^n\) configurazioni possibili: \(|z_0\rangle=|00\dots0\rangle,\dots,|z_{N-1}\rangle=|11\dots1\rangle\).
- L'**Hamiltoniana** \(H\) descrive il **paesaggio energetico**: a ogni configurazione dà un'energia.
- **Mappatura "furba"**: faccio in modo che l'energia di ogni configurazione sia uguale al valore della funzione obiettivo → **stato fondamentale** (minima energia) = **soluzione ottima**.

| Problema di ottimizzazione | Sistema quantistico |
|---|---|
| variabile binaria | qubit (0 o 1 quando lo misuro) |
| soluzione | configurazione dei qubit |
| valore della funzione obiettivo | energia della configurazione |
| soluzione ottima | configurazione di minima energia |

---

## La formulazione QUBO

**Q**uadratic **U**nconstrained **B**inary **O**ptimization. Le 4 parole chiave:

- **quadratica**: compaiono solo termini \(x_i\), \(x_i x_j\) (e \(x_i^2\));
- **senza vincoli**: i vincoli finiscono nella funzione obiettivo come **penalità**;
- **binaria**: \(x_i\in\{0,1\}\);
- **minimizzazione** (un max lo trasformo cambiando segno).

\[
\min_{x\in\{0,1\}^n}\; f(x)=x^T Q x=\sum_{i}\sum_{j\ge i} q_{ij}\,x_i x_j
\]

\(Q\) è triangolare superiore:

- sulla **diagonale** metto i coefficienti lineari (perché \(x_i^2=x_i\): 0² = 0 e 1² = 1);
- fuori diagonale quelli quadratici.

Forma equivalente: **modello di Ising** con spin \(s_i\in\{-1,+1\}\) (\(x_i=(1+s_i)/2\)):

\[
H(s)=\sum_i h_i s_i+\sum_{i<j}J_{ij}s_is_j
\]

### Vincoli come penalità

- **Uguaglianza** \(\sum_i a_i x_i = b\) → aggiungo \(P\,\big(\sum_i a_i x_i - b\big)^2\) con \(P>0\) abbastanza grande. Vale 0 se il vincolo è rispettato, è positivo se no.
- **Disuguaglianza** \(\sum_i a_i x_i \le b\) → aggiungo una **slack** intera \(s\in[0,b]\) e la trasformo in uguaglianza: \(\sum_i a_i x_i + s = b\). Poi penalizzo \(P\big(\sum_i a_i x_i + s - b\big)^2\).
  La slack la scrivo in binario: \(s=\sum_k 2^k y_k\), con \(\lfloor\log_2 b\rfloor+1\) **variabili slack** binarie in più.

??? example "Zaino 0-1 come QUBO (istanza piccola, esempio mio)"
    Tre oggetti: valori \(v=(5,4,3)\), pesi \(w=(2,3,1)\), capacità 3. Per semplicità impongo peso **esattamente** 3 (così niente slack), \(P=10\):

    \[
    \min\; -5x_1-4x_2-3x_3 + 10\,(2x_1+3x_2+x_3-3)^2
    \]

    Sviluppo il quadrato e uso \(x_i^2=x_i\):

    \[
    \min\; -85x_1 -94x_2 -53x_3 +120x_1x_2 +40x_1x_3 +60x_2x_3 + 90
    \]

    \[
    Q=\begin{pmatrix}-85 & 120 & 40\\ & -94 & 60\\ & & -53\end{pmatrix}\qquad(\text{+ costante } 90)
    \]

    | \(x\) | peso | valore | QUBO |
    |---|---|---|---|
    | 000 | 0 | 0 | 90 |
    | 010 | 3 | 4 | −4 |
    | 100 | 2 | 5 | 5 |
    | **101** | **3** | **8** | **−8 ← minimo** |
    | 110 | 5 | 9 | 31 |
    | 111 | 6 | 12 | 78 |

    Il minimo del QUBO è proprio la soluzione ottima dello zaino (oggetti 1 e 3, valore 8). Le soluzioni che violano il vincolo hanno energia alta per colpa della penalità.
    **Grafo del problema**: 3 vertici con pesi −85, −94, −53; archi 1–2 (120), 1–3 (40), 2–3 (60).

    (In aula l'esempio era uno zaino con 4 oggetti e capacità 20, con il vincolo di disuguaglianza e quindi le variabili slack: stesso procedimento.)

---

## La pipeline su un quantum annealer (D-Wave)

```mermaid
flowchart LR
  Q[1. QUBO] --> G[2. grafo del problema] --> T[3. topologia QPU] --> E[4. embedding] --> A[5. annealing] --> R[6. letture ripetute]
```

1. **QUBO**: scrivo il problema in questa forma.
2. **Grafo del problema**: un vertice per variabile (peso = coefficiente lineare); un arco tra due variabili che stanno nello stesso termine quadratico (peso = coefficiente).
3. **Topologia della QPU** = il grafo dell'hardware: vertici = qubit (peso = **bias**), archi = coppie di qubit che possono interagire (peso = **coupling**). D-Wave ha tre topologie: **Chimera** (~2000 qubit), **Pegasus** (~5600), **Zephyr** (~4800, più connessa).
4. **Embedding** = metto il grafo del problema dentro la topologia (variabili → qubit, interazioni → archi fisici).
    - Se una corrispondenza uno-a-uno non esiste, una variabile la rappresento con una **catena** di qubit fortemente entangled, che devono dare tutti lo stesso valore.
    - Se alla fine non lo danno, la catena è **rotta** e decido a **maggioranza**.
5. **Annealing**, cosa succede:
    - all'inizio i qubit sono in sovrapposizione uniforme: paesaggio piatto, tutte le stringhe hanno la stessa probabilità (stato fondamentale di un'Hamiltoniana semplice);
    - piano piano cresce il **peso del costo** (e cala il termine di fluttuazione, il *campo trasverso*) → le stringhe a basso costo diventano più probabili;
    - il tunneling sposta probabilità tra stringhe senza passare da quelle costose;
    - alla fine **misuro**: ottengo una stringa.
6. **Letture ripetute** (`num_reads`): un annealing dà **un solo** risultato casuale → lo ripeto molte volte e ordino i risultati per costo.

!!! warning "Perché lentamente?"
    Se il costo cresce troppo in fretta le probabilità "non fanno in tempo" ad adeguarsi: finisco su stringhe buone ma non ottime (es. \(|1110\rangle\) invece dell'ottima), o perfino non ammissibili.

    - annealing **corti**: tante risposte non ottime e anche non ammissibili;
    - annealing **lunghi**: la maggior parte delle letture è ottima (*teorema adiabatico*).

    Però un hardware reale non può andare piano quanto vuole (rumore, calore).

---

## SA vs QA

| | Simulated Annealing | Quantum Annealing |
|---|---|---|
| dove gira | computer classico | processore quantistico (QPU) |
| da dove viene la casualità | rumore **termico** (temperatura) | casualità **quantistica** |
| stato durante l'esecuzione | **una** stringa alla volta | una **distribuzione di probabilità** su tutte le stringhe |
| come esce da un minimo locale | **scavalca** la barriera | la **attraversa** (tunneling) |
| risultato | una stringa | una stringa (una misura) |

**Modelli D-Wave**:

- *binary quadratic model* (QUBO/Ising, quello base);
- *discrete quadratic model*;
- *constrained quadratic model* (con vincoli, variabili intere e reali).

Per girare sulla QPU vengono tutti tradotti nel modello base (i vincoli diventano penalità). Esistono anche solutori **ibridi** quantistico-classici per problemi più grandi della topologia.
Occhio: un vantaggio generale del QA rispetto al SA classico **non è dimostrato**, è ancora oggetto di ricerca.

---

## Verifica

??? exam "Che cos'è il quantum annealing e in cosa differisce dal simulated annealing?"
    È un metodo euristico che codifica un problema di ottimizzazione nell'Hamiltoniana di un sistema di qubit, in modo che lo stato di minima energia sia la soluzione ottima, e fa evolvere lentamente il sistema partendo da uno stato semplice. Il SA è classico, usa il rumore termico, tiene una soluzione alla volta e scavalca le barriere. Il QA usa sovrapposizione e tunneling e attraversa le barriere di energia.

??? exam "Che cos'è una formulazione QUBO? Come si trattano i vincoli?"
    Minimizzazione senza vincoli di una funzione quadratica di variabili binarie, x^T Q x. Un vincolo di uguaglianza diventa una penalità P(Σa_i x_i − b)². Uno di disuguaglianza lo trasformo in uguaglianza con una variabile slack scritta in binario, e poi lo penalizzo allo stesso modo.

??? exam "Scrivi la QUBO di un piccolo problema di zaino."
    Cambio segno all'obiettivo (min −Σv_i x_i) e aggiungo P(Σw_i x_i − C)² (con la slack se il vincolo è ≤). Sviluppo il quadrato usando x_i² = x_i: i coefficienti lineari vanno sulla diagonale di Q, quelli quadratici fuori diagonale.

??? exam "Che cos'è l'embedding e perché servono le catene di qubit?"
    È la mappatura del grafo del problema (variabili e interazioni) sul grafo dell'hardware (qubit e accoppiamenti). La topologia ha connessioni limitate, quindi una variabile legata a molte altre può dover essere rappresentata da una catena di qubit entangled che devono avere lo stesso valore; se la catena si rompe si decide a maggioranza.

??? exam "Perché l'annealing deve essere lento e perché si fanno molte letture?"
    Se l'evoluzione è troppo veloce il sistema non resta nello stato fondamentale e finisco in soluzioni non ottime. Ogni esecuzione restituisce una sola stringa casuale, quindi ripeto l'annealing molte volte e tengo la migliore.
