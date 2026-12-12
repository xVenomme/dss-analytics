# 9 · Cenni alla complessità computazionale

!!! abstract "In breve"
    - **Complessità di un algoritmo** = numero di passi nel **caso peggiore**, in funzione della dimensione dell'istanza, scritto con \(O,\Omega,\Theta\).
    - **Complessità di un problema** = quella del **miglior algoritmo** che lo risolve.
    - **P** = problemi di decisione risolvibili in tempo polinomiale. **NP** = problemi in cui una risposta **sì** si può **verificare** in tempo polinomiale (con un certificato). \(P\subseteq NP\); se siano uguali non si sa.
    - **NP-completi** (SAT — Cook 1971; i 21 di Karp; TSP, knapsack...) = i più difficili di NP.
    - Per affrontarli: algoritmi **esatti**, **euristici**, **approssimati**, **casi speciali** polinomiali.

*Lezione 11 — mer 14/10/2026*

Testi di riferimento: A. Agnetis, *Appunti introduttivi sulle classi di complessità*; M. R. Garey, D. S. Johnson, *Computers and Intractability* (1979).

---

## Facile o difficile?

A intuito: un problema è **facile** se lo so risolvere in modo efficiente, **difficile** se no. Dagli anni '70 la teoria della complessità ha reso queste idee precise.

## Tempo di esecuzione e modello di calcolo

Il tempo reale di un programma dipende da hardware, compilatore, input, casualità... Contare le righe del codice non basta. Per ragionare in modo indipendente fisso un **modello di calcolo** = una macchina astratta che dice **quali operazioni** si possono fare e **quanto costano** (in tempo e spazio). Esempi: macchina di Turing, automi a stati finiti, funzioni ricorsive, macchina a registri → sono tutti **equivalenti** (calcolano le stesse funzioni).

**Dimensione dell'istanza**:

- formalmente = numero di **bit** che servono per scriverla (un numero \(n\) occupa \(\approx\log_2 n\) bit);
- in pratica, se i dati sono omogenei (es. \(n\) numeri da ordinare) uso direttamente il **numero di elementi** \(n\). Nel corso faremo sempre così.

### Notazione asintotica

Guardo solo l'**ordine di grandezza**: ignoro costanti moltiplicative e termini più piccoli (basta contare le **operazioni dominanti**).

| Notazione | Definizione | Con i limiti | Vuol dire |
|---|---|---|---|
| \(f=O(g)\) | \(\exists c>0,n_0: f(n)\le c\,g(n)\ \forall n\ge n_0\) | \(\lim f/g<\infty\) | \(f\) cresce **non più** di \(g\) |
| \(f=\Omega(g)\) | \(\exists c>0,n_0: f(n)\ge c\,g(n)\ \forall n\ge n_0\) | \(\lim f/g>0\) | \(f\) cresce **non meno** di \(g\) |
| \(f=\Theta(g)\) | \(c_1g(n)\le f(n)\le c_2g(n)\ \forall n\ge n_0\) | \(0<\lim f/g<\infty\) | **stesso ordine** |

Graficamente: con \(O\) la \(f\) sta sotto \(c_2 g\), con \(\Omega\) sopra \(c_1 g\), con \(\Theta\) in mezzo alla fascia. Conta solo da \(n_0\) in poi (prima può uscire).

**Proprietà**: \(\Theta \iff O\) e \(\Omega\); transitività; riflessività; \(\Theta\) è simmetrica; \(f=O(g)\iff g=\Omega(f)\) (simmetria trasposta).

**Chi cresce più in fretta**: \((\log n)^c \prec n^d \prec a^n \prec n! \prec n^n\) (con \(c,d\ge1\), \(a>1\)).

| Funzione | Risultato da ricordare |
|---|---|
| polinomio di grado \(d\) | \(P(n)=\Theta(n^d)\); è \(O(n^k)\) solo per \(k\ge d\), \(\Omega(n^k)\) solo per \(k\le d\) |
| esponenziale \(a^n\), \(a>1\) | \(a^n=\Omega(n^d)\) per ogni \(d\) |
| logaritmo | \((\log_b n)^c=O(n^d)\) per ogni \(c,d\ge1\) |
| fattoriale | \(n!=O(n^n)\), \(n!=\Omega(a^n)\) |

---

## Complessità di algoritmi e problemi

- **Problema** = domanda generale con parametri (es. "trova il cammino minimo in un grafo").
- **Istanza** = il problema con dei dati precisi.
- **Algoritmo** (deterministico) = sequenza di operazioni che risolve **ogni** istanza.

Ci occupiamo solo di problemi **risolubili** (esiste un algoritmo che finisce in tempo limitato) e della risorsa **tempo**.

**Caso peggiore**: \(T(n)=\max_{I:\,|I|=n}\ \text{tempo}(I)\) = i passi sull'istanza che dà più lavoro. È una **garanzia** (limite superiore) che vale per **qualunque** istanza. E lo studio, come in analisi, al crescere di \(n\).

- Un **algoritmo** ha complessità \(O(f(n))\) se \(T(n)=O(f(n))\).
- Un **problema** ha complessità \(O(f(n))\) se **esiste** un algoritmo che lo risolve in \(O(f(n))\).

Scopo della teoria: separare i problemi **trattabili** (risolvibili "prima che la soluzione diventi inutile") da quelli **intrattabili**.

### Tipi di problemi

| Tipo | Risposta | Esempio |
|---|---|---|
| **decisione** (riconoscimento) | sì / no | 29 è primo? |
| **ricerca** | una soluzione | calcola la media di un insieme di numeri |
| **ottimizzazione** | la soluzione migliore | cammino minimo tra due nodi |

**Versione decisionale di un problema di ottimizzazione**: dati \(X\), \(f\) e una soglia \(k\), esiste \(x\in X\) con \(f(x)\le k\)?
Esempio: ottimizzazione → "quanto è lungo il cammino minimo da \(s\) a \(d\)?"; decisione → "esiste un cammino da \(s\) a \(d\) lungo al massimo \(k\)?".

!!! tip "Decisione e ottimizzazione si equivalgono (a meno di un fattore polinomiale)"
    - Se conosco l'ottimo \(z^*\), rispondo subito alla decisione: sì se \(k\ge z^*\), no altrimenti.
    - Al contrario, se so risolvere la decisione trovo \(z^*\) con una **ricerca binaria** sulla soglia: parto da un limite superiore \(U\) (es. la somma di tutti i pesi), provo \(k=U/2\); se sì scendo a \(U/4\), se no salgo a \(3U/4\), e così via dimezzando. Bastano \(\approx\log_2 U\) chiamate → **polinomiale nella dimensione dell'input** (i numeri sono scritti in binario).

    → Per questo la teoria classifica i **problemi di decisione** senza perdere niente.

---

## Le classi P e NP

!!! note "Definizioni (da sapere a memoria)"
    - **P** = problemi di decisione per cui esiste un algoritmo **polinomiale** nella dimensione dell'input. Esempi: connessione di un grafo, matching bipartito, albero ricoprente minimo, cammino minimo, **programmazione lineare**.
    - **NP** = problemi di decisione in cui, se l'istanza è **affermativa**, esiste un **certificato** con cui **verificare** in tempo polinomiale che la risposta è sì. *Non devo saper trovare la risposta in tempo polinomiale: devo solo saperla controllare.*

Esempio: TSP decisionale ("c'è un tour di costo \(\le k\)?") sta in NP: il certificato è il tour stesso, e in \(O(n)\) controllo che passi per tutte le città una volta e costi \(\le k\).

**\(P\subseteq NP\)**: se so risolvere in tempo polinomiale, per verificare un'istanza sì mi basta lanciare l'algoritmo. **L'inclusione è stretta?** Non si sa. **P vs NP** è uno dei 7 **Problemi del Millennio** del Clay Mathematics Institute (24 marzo 2000, un milione di dollari ciascuno; finora è stato risolto solo quello sulla congettura di Poincaré).

**co-NP** = problemi in cui so certificare in tempo polinomiale un'istanza **negativa**. Esempio: "il grafo **non** ha un ciclo hamiltoniano?". Un'istanza sì è un grafo non hamiltoniano: nessuno sa certificarlo in modo compatto (ma nessuno ha nemmeno dimostrato che sia impossibile).

### Riduzione polinomiale

\(A\) **si riduce** a \(B\) (\(A\to B\)) se da ogni istanza \(a\) di \(A\) costruisco **in tempo polinomiale** un'istanza \(b\) di \(B\) tale che \(a\) è **sì** \(\iff\) \(b\) è **sì**.

- Se so risolvere bene \(B\), so risolvere bene anche \(A\) → \(B\) è **almeno difficile quanto** \(A\).
- È **transitiva**: \(A\to B\) e \(B\to C\) danno \(A\to C\).

### NP-completezza

\(A\) è **NP-completo** se:

1. \(A\in NP\);
2. **ogni** problema di NP si riduce polinomialmente ad \(A\).

Sono i **più difficili di NP**: se uno solo di loro avesse un algoritmo polinomiale, ce l'avrebbero tutti → \(P=NP\).

!!! info "NP-difficile"
    Un problema (anche di ottimizzazione, non per forza in NP) è **NP-difficile** (NP-hard) se ogni problema di NP si riduce a lui. Le versioni di ottimizzazione dei problemi NP-completi (TSP, knapsack, scheduling...) sono NP-difficili.

**Teorema di Cook (1971)**: **SAT** è NP-completo. SAT = data un'espressione booleana in forma normale congiuntiva (\(m\) clausole, \(n\) variabili), esiste un assegnamento vero/falso che la rende vera?

**Come dimostro che un nuovo problema \(X\) è NP-completo**:

1. mostro che \(X\in NP\) (di solito facile);
2. riduco a \(X\) un problema **già noto** NP-completo (es. SAT) → per transitività tutto NP si riduce a \(X\).

**Karp (1972)** — riduce SAT a PL 0-1, clique e 3-SAT, e da questi arriva a **21 problemi NP-completi**: programmazione lineare intera 0-1, **clique**, set packing, **vertex cover**, **set covering**, feedback node set, feedback arc set, **circuito hamiltoniano** (orientato e non), **3-SAT**, **colorazione** (numero cromatico), clique cover, exact cover, hitting set, **albero di Steiner**, 3-dimensional matching, **knapsack**, **job sequencing**, **partition**, **max-cut**.

Altri NP-completi famosi (in versione decisionale):

| Problema | Domanda |
|---|---|
| **TSP** | in un grafo completo pesato, esiste un ciclo di peso \(\le k\) che passa per ogni vertice una sola volta? |
| **graph coloring** | posso colorare i vertici con al più \(k\) colori senza due adiacenti dello stesso colore? |
| **subset sum** | esiste un sottoinsieme di numeri che somma esattamente a \(t\)? |
| **knapsack** | esiste un sottoinsieme di oggetti con dimensione \(\le B\) e profitto \(\ge k\)? |
| **vertex cover** | posso coprire tutti gli archi con al più \(k\) nodi? |
| **clique** | esiste un sottografo completo con almeno \(k\) nodi? |

```mermaid
flowchart TB
  subgraph DEC[Problemi decidibili]
    subgraph NP[NP]
      P[P<br/>cammino minimo, PL, MST, matching]
      NPC[NP-completi<br/>SAT, TSP, knapsack, vertex cover]
    end
  end
```

*(Disegno valido se \(P\neq NP\), come quasi tutti pensano.)*

---

## Polinomiale = efficiente?

In teoria **no**: un algoritmo \(\Theta(n^{100})\) è polinomiale ma inutilizzabile; uno \(\Theta(n^{1+0.0001\log n})\) non è polinomiale ma va veloce per gli \(n\) realistici.

In pratica **sì, la distinzione funziona**: i problemi polinomiali di solito hanno polinomi di grado basso, e quelli senza algoritmi polinomiali noti sono davvero difficili.

| \(n\) | \(n^2\) | \(n^3\) | \(2^n\) | \(n!\) |
|---|---|---|---|---|
| 10 | 100 | 1.000 | 1.024 | \(3{,}6\cdot10^6\) |
| 20 | 400 | 8.000 | \(\approx10^6\) | \(2{,}4\cdot10^{18}\) |
| 50 | 2.500 | 125.000 | \(\approx10^{15}\) | \(3\cdot10^{64}\) |

Con \(10^6\) operazioni al secondo, per \(n=50\): \(n^3\) → **0,125 secondi**; \(2^n\) → circa **36 anni**.

## Come si affrontano i problemi NP-difficili

Tanti problemi reali (TSP, scheduling, SAT) sono NP-difficili: non avendo algoritmi polinomiali, servono altre strade.

1. **Algoritmi esatti** (branch-and-bound, branch-and-cut, programmazione dinamica) → ottimo garantito, ma tempo esponenziale nel caso peggiore → istanze medio-piccole o ben strutturate (vedi i [solutori](../modelli/06-solutori.md)).
2. **Euristiche** e **metaeuristiche** → buone soluzioni in poco tempo, **senza garanzia** → [blocco Euristiche](../euristiche/index.md).
3. **Algoritmi di approssimazione** → tempo polinomiale **con garanzia** sul rapporto con l'ottimo → [lezione 26](../analytics/26-approssimazione-online.md).
4. **Casi speciali** polinomiali (es. TSP su grafi con struttura particolare, matrici totalmente unimodulari).

---

## Verifica

??? exam "Definisci le classi P e NP. Perché \(P\subseteq NP\)?"
    P: problemi di decisione risolvibili in tempo polinomiale. NP: problemi di decisione le cui istanze sì hanno un certificato verificabile in tempo polinomiale. Se un problema è in P, posso "verificare" un'istanza sì lanciando l'algoritmo polinomiale (il certificato può anche essere vuoto), quindi sta in NP.

??? exam "Che cos'è una riduzione polinomiale e come si usa per dimostrare l'NP-completezza?"
    Una trasformazione in tempo polinomiale delle istanze di A in istanze di B che conserva la risposta. Se A → B, B è almeno difficile quanto A. Per dimostrare che X è NP-completo: X ∈ NP e un problema NP-completo noto si riduce a X.

??? exam "Perché si studiano i problemi in forma decisionale?"
    Perché versione di ottimizzazione e versione decisionale si equivalgono a meno di un fattore polinomiale: con l'ottimo rispondo alla decisione; con un "oracolo" per la decisione trovo l'ottimo con una ricerca binaria in \(O(\log U)\) chiamate.

??? exam "Che cosa dice il teorema di Cook? Elenca alcuni problemi NP-completi."
    SAT è NP-completo (1971): è stato il primo. Da lì Karp (1972) ha ridotto 21 problemi: PLI 0-1, clique, vertex cover, set cover, circuito hamiltoniano, 3-SAT, colorazione, knapsack, partition, max-cut, Steiner tree... Altri: TSP, subset sum, bin packing.

??? exam "Polinomiale significa sempre efficiente? Come si affrontano i problemi NP-difficili?"
    In teoria no (\(n^{100}\)), in pratica quasi sempre sì. Approcci: esatti (B&B, B&C), euristiche/metaeuristiche, approssimazione con garanzia, casi speciali polinomiali.

??? exam "Definisci O, Ω, Θ."
    \(f=O(g)\) se da un certo \(n_0\) in poi \(f\le cg\); \(f=\Omega(g)\) se da un certo punto \(f\ge cg\); \(f=\Theta(g)\) se valgono entrambe.
