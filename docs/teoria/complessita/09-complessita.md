# 9 · Cenni alla complessità computazionale

!!! abstract "In breve"
    La complessità di un **algoritmo** è il numero di passi nel **caso peggiore** in funzione della dimensione dell'istanza, espresso con \(O,\Omega,\Theta\). Un **problema** ha complessità \(O(f(n))\) se esiste un algoritmo che lo risolve in \(O(f(n))\). **P** = problemi di decisione risolvibili in tempo polinomiale; **NP** = problemi le cui istanze **sì** hanno un **certificato verificabile** in tempo polinomiale. \(P\subseteq NP\); se \(P=NP\) è aperto. I problemi **NP-completi** (SAT — Cook 1971; i 21 di Karp; TSP, knapsack...) sono i più difficili di NP. Per affrontarli: algoritmi **esatti**, **euristici**, **approssimati**, **casi speciali** polinomiali.

*Lezione 11 — mer 14/10/2026*

Testi di riferimento: A. Agnetis, *Appunti introduttivi sulle classi di complessità*; M. R. Garey, D. S. Johnson, *Computers and Intractability* (1979).

---

## Tempo di esecuzione e modello di calcolo

Il tempo reale di un programma dipende da hardware, compilatore, input, casualità... Per ragionare in modo indipendente si fissa un **modello di calcolo**: una macchina astratta che definisce le **operazioni ammesse** e il loro **costo** in tempo e spazio (macchina di Turing, macchina a registri, automi, funzioni ricorsive — tutti equivalenti in potere di calcolo). Contare le righe del codice non basta.

**Dimensione dell'istanza**: formalmente il numero di **bit** necessari per codificarla (un numero \(n\) richiede \(\approx\log_2 n\) bit). In pratica, per insiemi di dati omogenei si usa il **numero di elementi** \(n\).

### Notazione asintotica

Si guarda l'**ordine di grandezza**, ignorando costanti moltiplicative e termini di ordine inferiore (basta contare le **operazioni dominanti**).

| Notazione | Definizione | Con i limiti | Significato |
|---|---|---|---|
| \(f=O(g)\) | \(\exists c>0,n_0: f(n)\le c\,g(n)\ \forall n\ge n_0\) | \(\lim f/g<\infty\) | \(f\) cresce **non più** di \(g\) |
| \(f=\Omega(g)\) | \(\exists c>0,n_0: f(n)\ge c\,g(n)\ \forall n\ge n_0\) | \(\lim f/g>0\) | \(f\) cresce **non meno** di \(g\) |
| \(f=\Theta(g)\) | \(c_1g(n)\le f(n)\le c_2g(n)\ \forall n\ge n_0\) | \(0<\lim f/g<\infty\) | **stesso ordine** |

**Proprietà**: \(\Theta \iff O\) e \(\Omega\); transitività, riflessività; \(\Theta\) è simmetrica; \(f=O(g)\iff g=\Omega(f)\) (simmetria trasposta).

**Gerarchia di crescita**: \((\log n)^c \prec n^d \prec a^n \prec n! \prec n^n\) (con \(c,d\ge1\), \(a>1\)). Un polinomio di grado \(d\) è \(\Theta(n^d)\).

---

## Complessità di algoritmi e problemi

- **Problema**: domanda generale con parametri (es. "trovare il cammino minimo in un grafo").
- **Istanza**: il problema con dati specifici.
- **Algoritmo** deterministico: sequenza di operazioni che risolve **ogni** istanza.

**Caso peggiore**: \(T(n)=\max_{I:\,|I|=n}\ \text{tempo}(I)\). È una **garanzia** (limite superiore) valida per **qualunque** istanza.

- Un **algoritmo** ha complessità \(O(f(n))\) se \(T(n)=O(f(n))\).
- Un **problema** ha complessità \(O(f(n))\) se **esiste** un algoritmo che lo risolve in \(O(f(n))\).

Obiettivo della teoria: separare i problemi **trattabili** (risolvibili "prima che la soluzione diventi inutile") da quelli **intrattabili**.

### Tipi di problemi

| Tipo | Risposta | Esempio |
|---|---|---|
| **Decisione** (riconoscimento) | sì / no | 29 è primo? |
| **Ricerca** | una soluzione | calcolare la media di un insieme |
| **Ottimizzazione** | la soluzione migliore | cammino minimo tra due nodi |

**Versione decisionale di un problema di ottimizzazione**: dati \(X\), \(f\) e una soglia \(k\), esiste \(x\in X\) con \(f(x)\le k\)?

!!! tip "Decisione e ottimizzazione sono equivalenti (a meno di un fattore polinomiale)"
    - Se conosco l'ottimo \(z^*\), rispondo alla decisione: sì se \(k\ge z^*\).
    - Viceversa, se so risolvere la decisione, trovo \(z^*\) con una **ricerca binaria** sulla soglia: parto da un upper bound \(U\) (es. somma di tutti i pesi), provo \(k=U/2\); se sì scendo a \(U/4\), se no salgo a \(3U/4\), e così via. Bastano \(\approx\log_2 U\) chiamate, che è **polinomiale nella dimensione dell'input** (i numeri sono codificati in binario).

    Per questo la teoria classifica i **problemi di decisione** senza perdere generalità.

---

## Le classi P e NP

!!! note "Definizioni"
    - **P**: problemi di decisione per cui esiste un algoritmo di complessità **polinomiale** nella dimensione dell'input. Esempi: connessione di un grafo, matching bipartito, albero ricoprente minimo, cammino minimo, **programmazione lineare**.
    - **NP**: problemi di decisione per cui, data un'istanza **affermativa**, esiste un **certificato** che permette di **verificare** in tempo polinomiale che la risposta è sì. *Non serve saper trovare la risposta in tempo polinomiale, solo verificarla.*

Esempio: TSP decisionale ("esiste un tour di costo \(\le k\)?") è in NP: il certificato è il tour stesso, si controlla in \(O(n)\) che visiti tutte le città una volta e che costi \(\le k\).

**\(P\subseteq NP\)**: se so risolvere in tempo polinomiale, la verifica consiste nell'eseguire l'algoritmo. **L'inclusione è stretta?** Non si sa: **P vs NP** è uno dei 7 **Problemi del Millennio** del Clay Mathematics Institute (premio da 1 milione di dollari).

**co-NP**: problemi in cui si può certificare in tempo polinomiale un'istanza **negativa**. Esempio: "il grafo **non** ha un ciclo hamiltoniano?" — un'istanza sì di questo problema è un grafo non hamiltoniano, e nessuno sa certificarlo in modo compatto (ma nessuno ha dimostrato che sia impossibile).

### Riduzione polinomiale

\(A\) **si riduce** a \(B\) (\(A\to B\)) se da ogni istanza \(a\) di \(A\) si costruisce **in tempo polinomiale** un'istanza \(b\) di \(B\) tale che \(a\) è **sì** \(\iff\) \(b\) è **sì**.

- Se so risolvere \(B\) efficientemente, risolvo anche \(A\) → \(B\) è **almeno tanto difficile** quanto \(A\).
- La riduzione è **transitiva**.

### NP-completezza

Un problema \(A\) è **NP-completo** se: (1) \(A\in NP\); (2) **ogni** problema di NP si riduce polinomialmente ad \(A\).

Sono i problemi **più difficili di NP**: se uno solo di essi fosse in P, allora \(P=NP\).

!!! info "NP-difficile"
    Un problema (anche di ottimizzazione, non necessariamente in NP) è **NP-difficile** (NP-hard) se ogni problema di NP si riduce a esso. Le versioni di ottimizzazione di problemi NP-completi (TSP, knapsack, scheduling...) sono NP-difficili.

**Teorema di Cook (1971)**: **SAT** (soddisfacibilità di una formula booleana in forma normale congiuntiva) è NP-completo.

**Come si dimostra che un nuovo problema \(X\) è NP-completo**: (1) mostrare che \(X\in NP\) (spesso facile); (2) ridurre a \(X\) un problema **già noto** NP-completo (es. SAT): per transitività tutto NP si riduce a \(X\).

**Karp (1972)** — 21 problemi NP-completi, tra cui: programmazione lineare intera 0-1, **clique**, set packing, **vertex cover**, **set covering**, feedback node/arc set, **circuito hamiltoniano** (orientato e non), **3-SAT**, **colorazione** (numero cromatico), clique cover, exact cover, hitting set, **albero di Steiner**, 3-dimensional matching, **knapsack**, **job sequencing**, **partition**, **max-cut**.

Altri NP-completi famosi (versione decisionale): **TSP**, **graph coloring**, **subset sum**, **knapsack** (esiste un sottoinsieme con dimensione \(\le B\) e profitto \(\ge k\)?), **vertex cover**, **clique**.

```mermaid
flowchart TB
  subgraph DEC[Problemi decidibili]
    subgraph NP[NP]
      P[P<br/>cammino minimo, PL, MST, matching]
      NPC[NP-completi<br/>SAT, TSP, knapsack, vertex cover]
    end
  end
```

*(Diagramma valido nell'ipotesi, ritenuta probabile, che \(P\neq NP\).)*

---

## Polinomiale = efficiente?

Non sempre: un algoritmo \(\Theta(n^{100})\) è polinomiale ma inutilizzabile; uno \(\Theta(n^{1+0.0001\log n})\) non è polinomiale ma è veloce per \(n\) realistici. **Nella pratica però la distinzione funziona**: i problemi polinomiali hanno di solito polinomi di grado basso, e quelli senza algoritmi polinomiali noti sono davvero difficili.

| \(n\) | \(n^2\) | \(n^3\) | \(2^n\) | \(n!\) |
|---|---|---|---|---|
| 10 | 100 | 1.000 | 1.024 | \(3{,}6\cdot10^6\) |
| 20 | 400 | 8.000 | \(\approx10^6\) | \(2{,}4\cdot10^{18}\) |
| 50 | 2.500 | 125.000 | \(\approx10^{15}\) | \(3\cdot10^{64}\) |

Con \(10^6\) operazioni al secondo: per \(n=50\), \(n^3\) richiede **0,125 secondi**, \(2^n\) richiede circa **36 anni**.

## Come si affrontano i problemi NP-difficili

1. **Algoritmi esatti** (branch-and-bound, branch-and-cut, programmazione dinamica): ottimo garantito, tempo esponenziale nel caso peggiore → istanze medio-piccole o ben strutturate (vedi i [solutori](../modelli/06-solutori.md)).
2. **Algoritmi euristici** e **metaeuristiche**: buone soluzioni in tempi brevi, **senza garanzia** → [blocco Euristiche](../euristiche/index.md).
3. **Algoritmi di approssimazione**: tempo polinomiale con **garanzia** sul rapporto rispetto all'ottimo → [lezione 26](../analytics/26-approssimazione-online.md).
4. **Casi speciali** polinomiali (es. TSP su grafi con struttura particolare, matrici totalmente unimodulari).

---

## Verifica

??? exam "Definisci le classi P e NP. Perché \(P\subseteq NP\)?"
    P: problemi di decisione risolvibili in tempo polinomiale. NP: problemi di decisione le cui istanze affermative ammettono un certificato verificabile in tempo polinomiale. Se un problema è in P, posso "verificare" un'istanza sì eseguendo l'algoritmo polinomiale (il certificato può essere vuoto), quindi è in NP.

??? exam "Che cos'è una riduzione polinomiale e come si usa per dimostrare l'NP-completezza?"
    Una trasformazione polinomiale delle istanze di A in istanze di B che preserva la risposta. Se A → B, B è almeno difficile quanto A. Per dimostrare che X è NP-completo: X ∈ NP e un problema NP-completo noto si riduce a X.

??? exam "Perché si studiano i problemi in forma decisionale?"
    Perché la versione di ottimizzazione e quella decisionale sono equivalenti a meno di un fattore polinomiale: con l'ottimo rispondo alla decisione; con un oracolo decisionale trovo l'ottimo con una ricerca binaria in \(O(\log U)\) chiamate.

??? exam "Che cosa dice il teorema di Cook? Elenca alcuni problemi NP-completi."
    SAT è NP-completo (1971), quindi è stato il primo; da esso Karp (1972) ha ridotto 21 problemi: PLI 0-1, clique, vertex cover, set cover, circuito hamiltoniano, 3-SAT, colorazione, knapsack, partition, max-cut, Steiner tree... Altri: TSP, subset sum, bin packing.

??? exam "Polinomiale significa sempre efficiente? Come si affrontano i problemi NP-difficili?"
    No in teoria (\(n^{100}\)), sì in pratica nella maggior parte dei casi. Approcci: esatti (B&B, B&C), euristiche/metaeuristiche, approssimazione con garanzia, casi speciali polinomiali.

??? exam "Definisci O, Ω, Θ."
    Vedi tabella: \(f=O(g)\) se definitivamente \(f\le cg\); \(f=\Omega(g)\) se definitivamente \(f\ge cg\); \(f=\Theta(g)\) se valgono entrambe.
