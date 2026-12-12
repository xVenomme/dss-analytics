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

| Proprietà | In parole semplici | Perché serve |
|---|---|---|
| **Sovrapposizione** | un qubit è 0 e 1 "contemporaneamente" con certe probabilità; misurandolo si legge un solo valore. \(n\) qubit sono in sovrapposizione di tutte le \(2^n\) stringhe | si "esplorano" tutte le configurazioni insieme |
| **Entanglement** | gli stati di più qubit sono legati: misurarne uno dice qualcosa sull'altro (es. danno sempre lo stesso valore) | permette di rappresentare interazioni tra variabili e **catene** di qubit |
| **Tunneling** | il sistema può **attraversare** barriere di energia | si esce dai minimi locali senza "salire" (utile con barriere **alte ma strette**) |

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

- \(n\) variabili binarie ↔ \(n\) qubit → \(N=2^n\) configurazioni \(|z_0\rangle=|00\dots0\rangle,\dots,|z_{N-1}\rangle=|11\dots1\rangle\).
- L'**Hamiltoniana** \(H\) descrive il **paesaggio energetico**: a ogni configurazione associa un'energia.
- **Mappatura "furba"**: l'energia di ogni configurazione = valore della funzione obiettivo → **stato fondamentale** (minima energia) = **soluzione ottima**.

| Problema di ottimizzazione | Sistema quantistico |
|---|---|
| variabile binaria | qubit (0 o 1 quando misurato) |
| soluzione | configurazione dei qubit |
| valore della funzione obiettivo | energia della configurazione |
| soluzione ottima | configurazione di minima energia |

---

## La formulazione QUBO

**Q**uadratic **U**nconstrained **B**inary **O**ptimization:

- **quadratica**: solo termini \(x_i\), \(x_i x_j\) (e \(x_i^2\));
- **senza vincoli**: i vincoli diventano **penalità** nella funzione obiettivo;
- **binaria**: \(x_i\in\{0,1\}\);
- **minimizzazione** (un max si trasforma cambiando segno).

\[
\min_{x\in\{0,1\}^n}\; f(x)=x^T Q x=\sum_{i}\sum_{j\ge i} q_{ij}\,x_i x_j
\]

con \(Q\) triangolare superiore: sulla **diagonale** i coefficienti lineari (perché \(x_i^2=x_i\)), fuori diagonale quelli quadratici.
Forma equivalente: **modello di Ising** con spin \(s_i\in\{-1,+1\}\) (\(x_i=(1+s_i)/2\)): \(H(s)=\sum_i h_i s_i+\sum_{i<j}J_{ij}s_is_j\).

### Vincoli come penalità

- **Uguaglianza** \(\sum_i a_i x_i = b\) → si aggiunge \(P\,\big(\sum_i a_i x_i - b\big)^2\), con \(P>0\) abbastanza grande: vale 0 sulle soluzioni ammissibili, è positivo altrimenti.
- **Disuguaglianza** \(\sum_i a_i x_i \le b\) → si introduce una **slack** intera \(s\in[0,b]\): \(\sum_i a_i x_i + s = b\), e si penalizza \(P\big(\sum_i a_i x_i + s - b\big)^2\). La slack è codificata in binario con \(\lfloor\log_2 b\rfloor+1\) **variabili slack** binarie: \(s=\sum_k 2^k y_k\).

??? example "Zaino 0-1 come QUBO (istanza piccola)"
    Tre oggetti: valori \(v=(5,4,3)\), pesi \(w=(2,3,1)\), capacità 3. Per semplicità imponiamo peso **esattamente** 3 (così non servono slack), \(P=10\):

    \[
    \min\; -5x_1-4x_2-3x_3 + 10\,(2x_1+3x_2+x_3-3)^2
    \]

    Sviluppando il quadrato e usando \(x_i^2=x_i\):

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

    Il minimo del QUBO è la soluzione ottima dello zaino (oggetti 1 e 3, valore 8). Le soluzioni che violano il vincolo hanno energia alta per via della penalità.
    **Grafo del problema**: 3 vertici con pesi −85, −94, −53; archi 1–2 (120), 1–3 (40), 2–3 (60).

---

## La pipeline su un quantum annealer (D-Wave)

```mermaid
flowchart LR
  Q[1. QUBO] --> G[2. grafo del problema] --> T[3. topologia QPU] --> E[4. embedding] --> A[5. annealing] --> R[6. letture ripetute]
```

1. **QUBO**: formulazione del problema.
2. **Grafo del problema**: un vertice per variabile (peso = coefficiente lineare), un arco tra due variabili che compaiono nello stesso termine quadratico (peso = coefficiente).
3. **Topologia della QPU**: grafo dell'hardware; vertici = qubit (peso = **bias**), archi = qubit che possono interagire (peso = **coupling**). D-Wave ha tre topologie: **Chimera** (~2000 qubit), **Pegasus** (~5600), **Zephyr** (~4800, più connessa).
4. **Embedding**: mappare il grafo del problema sulla topologia (variabili → qubit, interazioni → archi fisici). Se non esiste una mappatura uno-a-uno, una variabile viene rappresentata da una **catena** di qubit fortemente entangled, che devono dare lo stesso valore; se non succede la catena è **rotta** e si decide a **maggioranza**.
5. **Annealing**: i qubit partono in sovrapposizione uniforme (paesaggio piatto, tutte le stringhe equiprobabili, stato fondamentale di un'Hamiltoniana semplice); il **peso del costo** cresce lentamente (il termine di fluttuazione, il *campo trasverso*, si riduce) e le stringhe a basso costo diventano più probabili; il tunneling sposta probabilità tra stringhe senza passare per quelle costose. Alla fine si **misura**: una stringa.
6. **Letture ripetute** (`num_reads`): un annealing dà **un** risultato casuale → si ripete molte volte e si ordinano i risultati per costo.

!!! warning "Perché lentamente?"
    Se il costo cresce troppo in fretta le probabilità "non fanno in tempo" ad adeguarsi: si finisce su stringhe buone ma non ottime (o persino non ammissibili). Più l'annealing è lento, più è probabile leggere l'ottimo (*teorema adiabatico*), ma un hardware reale non può andare piano quanto vuole (rumore, calore).

---

## SA vs QA

| | Simulated Annealing | Quantum Annealing |
|---|---|---|
| dove gira | computer classico | processore quantistico (QPU) |
| fonte di casualità | rumore **termico** (temperatura) | casualità **quantistica** |
| stato durante l'esecuzione | **una** stringa alla volta | una **distribuzione di probabilità** su tutte le stringhe |
| come esce da un minimo locale | **scavalca** la barriera | la **attraversa** (tunneling) |
| risultato | una stringa | una stringa (una misura) |

**Modelli D-Wave**: *binary quadratic model* (QUBO/Ising, base), *discrete quadratic model*, *constrained quadratic model* (vincoli, variabili intere e reali). Per girare sulla QPU vengono tradotti nel modello base (vincoli → penalità). Esistono anche solutori **ibridi** quantistico-classici per problemi più grandi della topologia. Un vantaggio generale del QA rispetto al SA classico **non è dimostrato** ed è oggetto di ricerca.

---

## Verifica

??? exam "Che cos'è il quantum annealing e in cosa differisce dal simulated annealing?"
    È un metodo euristico che codifica un problema di ottimizzazione nell'Hamiltoniana di un sistema di qubit, in modo che lo stato di minima energia sia la soluzione ottima, e fa evolvere lentamente il sistema da uno stato iniziale semplice. A differenza del SA (classico, rumore termico, una soluzione alla volta, scavalca le barriere) usa sovrapposizione e tunneling per attraversare le barriere di energia.

??? exam "Che cos'è una formulazione QUBO? Come si trattano i vincoli?"
    Minimizzazione di una funzione quadratica di variabili binarie senza vincoli, x^T Q x. I vincoli di uguaglianza diventano penalità P(Σa_i x_i − b)²; quelli di disuguaglianza si trasformano in uguaglianza con una variabile slack codificata in binario, poi si penalizzano allo stesso modo.

??? exam "Scrivi la QUBO di un piccolo problema di zaino."
    Si cambia segno all'obiettivo (min −Σv_i x_i) e si aggiunge P(Σw_i x_i − C)² (o con slack per la disuguaglianza); si sviluppa il quadrato usando x_i² = x_i per ottenere i coefficienti lineari (diagonale di Q) e quadratici (fuori diagonale).

??? exam "Che cos'è l'embedding e perché servono le catene di qubit?"
    È la mappatura del grafo del problema (variabili e interazioni) sul grafo dell'hardware (qubit e accoppiamenti). Poiché la topologia ha connettività limitata, una variabile collegata a molte altre può dover essere rappresentata da una catena di qubit entangled che devono assumere lo stesso valore; se la catena si rompe si usa il voto di maggioranza.

??? exam "Perché l'annealing deve essere lento e perché si fanno molte letture?"
    Se l'evoluzione è troppo rapida il sistema non resta nello stato fondamentale e si finisce in soluzioni subottime. Ogni esecuzione restituisce una sola stringa casuale, quindi si ripete l'annealing molte volte e si prende la migliore.
