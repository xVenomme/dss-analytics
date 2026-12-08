# 20 · Caso reale: trasporto dei campioni biologici

!!! abstract "In breve"
    Problema reale di sanità: raccogliere i **campioni biologici** dai **centri prelievo** e portarli al **laboratorio centrale (HUB)** con una flotta di veicoli in **più depositi**, rispettando le **finestre temporali** e la **vita utile** (*lifetime*) dei campioni. Un campione può essere **stabilizzato** (al più una volta) in un **centro spoke** per ottenere un **extra-lifetime**; negli spoke i campioni stabilizzati possono **cambiare veicolo** (*transfer*). È un **Multi-Depot Pickup and Delivery Problem with Transfers and Time Windows** con vincoli di lifetime. Si risolve con un **MILP time-indexed** (istanze piccole) e con una **ALNS ibrida** che esplora anche soluzioni non ammissibili penalizzandole (istanze reali).

*Lezione 22 — mer 18/11/2026 (seminario). Approfondimento: Benini, Detti, Zabalo Manrique de Lara, Computers & Operations Research, 2022.*

---

## Il problema

| Elemento | Descrizione |
|---|---|
| **centri prelievo** | dove i campioni vengono prelevati ai pazienti (di mattina); ogni campione è disponibile in una **finestra temporale** \([e_r, l_r]\) |
| **campioni** (*richieste*) | devono essere analizzati **prima che scadano**: devono arrivare all'HUB entro il loro **lifetime** \(LT_r\) |
| **HUB** | laboratorio centrale unico dove si analizzano tutti i campioni |
| **flotta** | veicoli in **più depositi**, capacità praticamente illimitata; ogni giro parte e torna allo **stesso deposito**, passando dall'HUB subito prima di rientrare |
| **spoke** | centri dove si può **stabilizzare** un campione (richiede un tempo fisso) ottenendo un **extra-lifetime** \(ET_r\) che parte dalla fine della stabilizzazione |

**Due modalità di trasporto di un campione**:

1. centro prelievo → **HUB**, entro il lifetime;
2. centro prelievo → **spoke** (entro il lifetime) → stabilizzazione → **HUB** entro l'extra-lifetime, anche con un **altro veicolo**.

Vincoli particolari: ogni campione si stabilizza **al più una volta**; gli spoke possono essere visitati **più volte** dallo stesso veicolo; solo i campioni **stabilizzati** possono essere trasferiti (gli spoke non sono semplici punti di trasbordo); per caricare/scaricare serve un **tempo di servizio**.
**Obiettivo**: minimizzare la **distanza totale** percorsa, consegnando **tutti** i campioni in tempo (nella realtà, prima dello studio, non sempre ci si riusciva).

---

## Classificazione: da VRP a "LUM problem"

```mermaid
flowchart LR
  VRP["VRP<br/>veicoli in un deposito,<br/>clienti da servire"] --> VRPTW["VRPTW<br/>+ finestre temporali"]
  VRP --> PDP["PDP<br/>richieste pickup → delivery"]
  PDP --> PDPTW["PDPTW<br/>+ finestre temporali"]
  PDPTW --> PDPT["PDPT<br/>+ transfer tra veicoli"]
  PDPT --> LUM["MD-PDPT-TW<br/>+ più depositi<br/>+ lifetime e stabilizzazione"]
```

- **VRP** (Vehicle Routing Problem): flotta in un deposito, insieme di clienti da visitare **una volta**, capacità dei veicoli, minimizzare il costo; soluzione = insieme di cicli che partono dal deposito.
- **PDP** (Pickup and Delivery): ogni richiesta va **prelevata** in un punto e **consegnata** in un altro dallo stesso veicolo.
- **PDPT** (with Transfers): le richieste possono passare da un veicolo all'altro in **punti di trasferimento**; le soluzioni ammissibili del PDP restano ammissibili, ma se ne aggiungono altre (potenzialmente migliori).
- Il nostro: **Multi-Depot PDP with Transfers and Time Windows** + **lifetime**, visite multiple agli spoke, transfer solo se stabilizzato.

### Promemoria: formulazione del VRP (a tre indici)

\(x_{ij}^k=1\) se il veicolo \(k\) va da \(i\) a \(j\):

\[
\begin{aligned}
\min\ & \sum_k\sum_{(i,j)} c_{ij}\,x_{ij}^k\\
& \textstyle\sum_k\sum_j x_{ij}^k = 1 && \text{ogni cliente servito una volta}\\
& \textstyle\sum_i x_{ih}^k - \sum_j x_{hj}^k = 0 && \text{conservazione del flusso di ogni veicolo}\\
& \textstyle\sum_{i}\, q_i \sum_j x_{ij}^k \le Q_k && \text{capacità}\\
& \textstyle\sum_{i,j\in S} x_{ij}^k \le |S|-1 && \text{eliminazione dei sottocicli}\\
& x_{ij}^k\in\{0,1\}
\end{aligned}
\]

---

## Il modello MILP (time-indexed)

**Cosa bisogna decidere?** Tre "dimensioni":

- **flusso**: il percorso di ogni **veicolo** e il percorso di ogni **richiesta** (quale veicolo la porta da \(i\) a \(j\));
- **spoke**: se e dove ogni richiesta viene **stabilizzata**;
- **tempo**: quando si visitano i nodi (finestre temporali, lifetime, visite multiple).

!!! info "Perché indicizzare nel tempo?"
    Lo stesso spoke può essere visitato **più volte** dallo stesso veicolo: le variabili classiche \(x_{ij}^k\) non bastano a distinguere le visite. Si discretizza l'orizzonte \(T=[0,\bar t]\) (passo di 1 o 5 minuti) e si aggiunge l'indice \(t\) = istante di arrivo. Il passo più grande riduce le variabili ma approssima i tempi.

**Variabili** (tutte binarie, tranne i tempi):

| Gruppo | Variabile | Significato |
|---|---|---|
| flusso veicoli | \(x_{ij}^{kt}\) | il veicolo \(k\) percorre \((i,j)\) arrivando in \(j\) al tempo \(t\) |
| flusso richieste | \(y_{ij}^{krt}\) | il veicolo \(k\) percorre \((i,j)\) **trasportando** la richiesta \(r\), arrivando al tempo \(t\) |
| spoke | \(z_{rs}^{kt}\) | il veicolo \(k\) arriva allo spoke \(s\) al tempo \(t\) per **lasciare** \(r\) da stabilizzare |
| spoke | \(w_{rs}^{kt}\) | il veicolo \(k\) arriva allo spoke \(s\) al tempo \(t\) per **riprendere** \(r\) stabilizzata |
| tempo | \(B_i\), \(A_r\) | inizio del carico al nodo \(i\); arrivo di \(r\) all'HUB |

**Obiettivo**: \(\min \sum_k\sum_t\sum_{(i,j)} d_{ij}\, x_{ij}^{kt}\).

**Tre gruppi di vincoli**:

1. **Flusso**: conservazione del flusso dei **veicoli** e delle **richieste** ai nodi; **collegamento** tra i due flussi: una richiesta viaggia su \((i,j)\) con il veicolo \(k\) solo se \(k\) percorre \((i,j)\): \(y_{ij}^{krt}\le x_{ij}^{kt}\).
2. **Spoke**: ogni richiesta è stabilizzata **al più una volta** (\(\sum z_{rs}^{kt}\le 1\)); se \(r\) è lasciata allo spoke \(s\), deve essere **ripresa da quello stesso spoke** (da un veicolo qualsiasi): \(\sum_{k,t} z_{rs}^{kt}=\sum_{k,t} w_{rs}^{kt}\).
3. **Tempo**: rispetto delle **finestre temporali** \(e_r\le B_{p(r)}\le l_r\); **lifetime** se non stabilizzata, scritto con un **big-M** che "spegne" il vincolo quando la richiesta è stabilizzata:
   \[
   A_r + st - e_r \le LT_r\Big(1-\sum z_{rs}^{kt}\Big) + M\sum z_{rs}^{kt}
   \]
   (se \(\sum z=0\) il vincolo impone il lifetime; se \(\sum z=1\) diventa ridondante e vale invece il vincolo sull'extra-lifetime dopo lo spoke).

Altre due formulazioni: una seconda time-indexed e una con le **classiche variabili di routing**; le time-indexed risultano **migliori** ma risolvono all'ottimo (con Python + Gurobi) solo istanze **piccole** (fino a circa 20 richieste e 10 veicoli).

---

## La metaeuristica: Hybrid ALNS

Basata sull'[ALNS](../euristiche/18-altre-metaeuristiche-1.md#adaptive-lns-alns) di Ropke e Pisinger (2006), con idee prese da TS e VNS. Implementata in C++.

```text
H-ALNS
  genera una soluzione iniziale (le euristiche di repair usate come costruttive)
  repeat
    1. Destroy: scegli un'euristica di distruzione (roulette sui pesi) e togli q richieste
    2. Repair:  scegli un'euristica di riparazione (roulette sui pesi) e reinserisci le richieste
    3. Evaluate: aggiorna best ammissibile e best (anche non ammissibile);
                 accetta come corrente con il criterio del Simulated Annealing
    4. Update: aggiorna le penalità (ogni iterazione) e i pesi delle euristiche (ogni segmento)
    5. Post-segment (ogni segmento): procedura per ridurre le violazioni di lifetime
  until numero massimo di iterazioni
```

### Soluzioni non ammissibili e penalità

A differenza dell'ALNS classica si visitano anche soluzioni che violano **finestre** e **lifetime**, valutate con

\[
f(s)=\underbrace{f_1(s)}_{\text{distanza totale}}+\alpha\,L(s)+\beta\,W(s)
\]

con \(L(s)\) = violazione totale dei lifetime, \(W(s)\) = violazione totale delle finestre. I pesi \(\alpha,\beta\) si **adattano**: aumentano se l'ultima soluzione viola il vincolo corrispondente, diminuiscono se lo rispetta (come nella TS di Gendreau et al. e nella VNS di Parragh et al.).

### Le euristiche

| Destroy (tolgono \(q\) richieste) | Repair (reinseriscono) |
|---|---|
| **worst removal**: le richieste che causano la deviazione maggiore | **senza spoke**: **best insertion** (la richiesta con il minimo costo di inserimento, nella posizione migliore) |
| **random removal** | **regret-k** (\(k=2,\dots,5\)): prima la richiesta con il **rimpianto** più alto = differenza tra il miglior inserimento e il secondo, …, k-esimo |
| **related (Shaw) removal**: richieste "simili" (finestre, posizione, veicolo) | **con spoke**: best insertion **con stabilizzazione** (valuta anche l'inserimento di \(r\) passando per ogni spoke) |
| **spoke removal**: disattiva uno spoke, togliendo le richieste stabilizzate lì | **best request & spoke insertion**: forza la stabilizzazione inserendo la richiesta con lo spoke migliore |
| **vehicle removal**: toglie il giro con la maggiore violazione di finestre/lifetime | |
| **late requests removal**: toglie le richieste in ritardo | |

**Adattività**: ogni euristica ha un **peso** \(w_i\), scelta con probabilità \(w_i/\sum_j w_j\) (roulette); a ogni iterazione l'euristica usata guadagna un **punteggio** a seconda del risultato (nuovo best, miglioramento, accettazione) e a fine **segmento** i pesi si aggiornano in base ai punteggi.

### Risultati (in sintesi)

- Sulle istanze piccole l'ALNS trova (quasi sempre) **l'ottimo** del MILP in un tempo **molto minore**.
- Sulle istanze reali trova piani in cui **tutti** i campioni arrivano in tempo (o quasi), a differenza della pratica corrente.
- Per gestire le centinaia di campioni giornalieri si studiano **politiche di raggruppamento** (*batching*): meno richieste ma con lifetime più stringenti.

---

## Verifica

??? exam "Descrivi il problema del trasporto dei campioni biologici e le sue caratteristiche non standard."
    Raccolta di campioni da centri prelievo a un laboratorio centrale con veicoli in più depositi, finestre temporali di disponibilità e lifetime dei campioni. Caratteristiche nuove: stabilizzazione negli spoke (extra-lifetime, al più una volta), visite multiple agli spoke, trasferimento tra veicoli solo dei campioni stabilizzati.

??? exam "Come si classifica il problema rispetto alla famiglia dei VRP?"
    VRP → PDP (pickup e delivery) → PDPTW (finestre) → PDPT (transfer). Il caso è un Multi-Depot Pickup and Delivery Problem with Transfers and Time Windows con vincoli di lifetime.

??? exam "Perché il modello usa variabili indicizzate nel tempo? Quali gruppi di vincoli contiene?"
    Perché lo stesso spoke può essere visitato più volte dallo stesso veicolo e serve tracciare quando avvengono visite, prelievi e consegne. Vincoli di flusso (veicoli, richieste e loro collegamento y ≤ x), vincoli di spoke (stabilizzazione al più una volta, ritiro dallo stesso spoke), vincoli di tempo (finestre e lifetime con big-M).

??? exam "Come gestisce l'H-ALNS le soluzioni non ammissibili? Quali euristiche usa?"
    Le accetta valutandole con distanza + α·violazione lifetime + β·violazione finestre, con α e β adattivi. Destroy: worst, random, related (Shaw), spoke, vehicle, late requests removal. Repair: best insertion, regret-k, versioni con stabilizzazione. Scelta delle euristiche con roulette pesata e pesi aggiornati in base al successo; accettazione alla Simulated Annealing.

??? exam "Perché servono sia il MILP sia la metaeuristica?"
    Il MILP descrive formalmente il problema e risolve all'ottimo istanze piccole, utili per validare la metaeuristica; le istanze reali sono troppo grandi per il MILP e richiedono l'ALNS, che trova buone soluzioni in tempi accettabili.
