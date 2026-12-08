# 4 · Simulazione e programmazione matematica

!!! abstract "In breve"
    La **simulazione** riproduce al computer il comportamento di un sistema (spesso stocastico) e ne stima le prestazioni con esperimenti ripetuti: dà **indicazioni**, non risposte esatte. La **programmazione matematica** descrive il sistema con **variabili, funzione obiettivo e vincoli** e cerca la soluzione ottima. Si distingue in **PL** (tutto lineare), **PNL** (almeno una funzione non lineare), **PLI** (variabili intere), **mista**. Le **variabili binarie** permettono di modellare scelte sì/no, costi fissi, economie di scala, vincoli logici e disgiuntivi (**big-M**).

*Lezioni 4–5 — mar 29/9 e mer 30/9/2026*

---

## Cenni alla simulazione

**Simulare** = riprodurre il comportamento di un sistema. Nel corso: **modelli astratti** al computer che replicano le caratteristiche del sistema. Per un sistema **stocastico** si usano distribuzioni di probabilità per generare casualmente gli eventi e si raccolgono **osservazioni statistiche** sulle prestazioni.

| Pro | Contro |
|---|---|
| rappresenta sistemi reali anche **complessi**, con le fonti di **incertezza** | dà **indicazioni**, non risposte esatte |
| riproduce situazioni **non sperimentabili** direttamente | analisi dell'output complessa; difficile capire **quale configurazione è la migliore** |
| | implementazione laboriosa, **tempi di calcolo** elevati |

### Elementi di un modello di simulazione

- **Variabili di stato** — descrivono il sistema in ogni istante;
- **Eventi** — accadimenti istantanei che cambiano almeno una variabile di stato;
- **Entità** e **attributi** — elementi del sistema (es. clienti) e loro caratteristiche;
- **Risorse** — elementi che forniscono un servizio alle entità (es. sportelli);
- **Attività** (durata nota) e **ritardi** (tempo in coda).

### Classificazione

| Distinzione | |
|---|---|
| **continui** vs **discreti** | le variabili cambiano con continuità / in istanti ben definiti |
| **statici** vs **dinamici** | il sistema in un istante / in evoluzione nel tempo |
| **deterministici** vs **stocastici** | senza / con componenti aleatorie |

**Simulazione a eventi discreti**: le variabili cambiano istantaneamente in un insieme **numerabile** di istanti (quelli degli eventi); modelli **dinamici** → serve un meccanismo di **avanzamento del tempo**.

**Simulation clock** = variabile che contiene il tempo simulato corrente. Due modi di farlo avanzare:

1. **al prossimo evento** (*next-event time advance*);
2. **a incrementi prefissati** (*fixed-increment*).

??? example "Esempio: coda con un servente (avanzamento al prossimo evento)"
    Interarrivi casuali tra 1 e 3 minuti, servizi tra 0,5 e 2 minuti, sistema vuoto a \(t=0\). Una possibile traccia generata:

    | t | evento | in coda | servente |
    |---|---|---|---|
    | 1,5 | arrivo cliente 1 → inizia il servizio | 0 | occupato |
    | 2,8 | arrivo cliente 2 → in coda | 1 | occupato |
    | 3,1 | fine servizio 1 → inizia cliente 2 | 0 | occupato |
    | 4,4 | fine servizio 2 | 0 | libero |
    | 5,0 | arrivo cliente 3 → inizia il servizio | 0 | occupato |

    Il clock salta direttamente da un evento al successivo; da molte repliche si stimano tempo medio in coda, utilizzo del servente, ecc.

### Schema di uno studio di simulazione

1. analisi del problema → 2. formulazione del modello → 3. analisi del modello → 4. scelta del software e programmazione → 5. **validazione** → 6. progettazione degli esperimenti → 7. esecuzione e analisi dei risultati → 8. presentazione delle conclusioni.

---

## Modelli e realtà

!!! quote "Idea chiave"
    La modellazione è un **processo creativo**: serve un compromesso tra **dettaglio**, **maneggevolezza** e **leggibilità**. Un modello troppo dettagliato può essere impossibile da risolvere ma soprattutto da **analizzare, controllare e validare**. Non esistono "ricette".

```mermaid
flowchart LR
  P[Problema reale] -- modellazione --> M[Modello]
  M -- risoluzione / algoritmo --> S[Soluzione del modello]
  S -- interpretazione --> D[Strategia / decisione]
  D -.verifica.-> P
```

**Tre classi di modelli**

- **Giochi** — il comportamento umano, difficile da modellare, viene "messo nel modello" tramite giocatori con ruoli assegnati;
- **Simulazione** — si descrive il sistema il più fedelmente possibile e si studia la risposta a sollecitazioni generate (numeri pseudo-casuali);
- **Analitici** — tutto il sistema è descritto da relazioni matematiche/logiche tra variabili; si cercano i valori che soddisfano i vincoli e ottimizzano una **funzione obiettivo**.

Le soluzioni di un modello sono sempre soluzioni della **rappresentazione** del problema, non del problema reale. Un buon modello deve:

- fornire **previsioni corrette** sul comportamento della realtà nelle circostanze di interesse;
- essere **utilizzabile operativamente**: i dati si devono poter raccogliere e la soluzione si deve ottenere in tempi compatibili con la decisione.

La qualità nasce dal bilanciamento tra **completezza** e **semplicità**.

### Le fasi, con un esempio

Un falegname produce **tavoli** (\(x_1\)) e **sedie** (\(x_2\)); profitto 3 e 2 (centinaia di €); ore di lavorazione disponibili 40 (1 h ciascuno), legno 60 unità (2 per tavolo, 1 per sedia), verniciatura al più 25 tavoli.

1. **Analisi del problema**: un decisore, un criterio (profitto), risorse limitate → problema **vincolato**.
2. **Costruzione del modello**
    - *variabili decisionali*: che cosa vuole sapere il decisore alla fine? → \(x_1, x_2\);
    - *funzione obiettivo*: \(\max\ 3x_1 + 2x_2\);
    - *vincoli*: \(x_1+x_2\le 40\), \(2x_1+x_2\le 60\), \(x_1\le 25\), \(x_1,x_2\ge 0\).
3. **Analisi del modello**: esistenza e unicità delle soluzioni, caratterizzazione delle soluzioni ottime, **stabilità** rispetto ai parametri, relazioni con problemi noti.
4. **Soluzione numerica**: ottimo nel vertice \(x_1=x_2=20\), profitto 100.
5. **Validazione**: si verifica e "simula" la soluzione. Se ci si accorge di aver dimenticato una risorsa (es. la colla), si aggiunge il vincolo e si risolve di nuovo. *Il ciclo modello → soluzione → verifica si ripete.*

---

## Programmazione matematica

Forma generale:

\[
\min\ f(x) \quad \text{s.t.}\quad g_i(x) \ge b_i,\ \ i=1,\dots,m, \qquad x\in\mathbb{R}^n \text{ (o } \mathbb{Z}^n\text{)}
\]

| Classificazione | |
|---|---|
| per le **funzioni** | **PL**: obiettivo e vincoli **lineari** · **PNL**: almeno una funzione **non lineare** |
| per le **variabili** | **continue** · **intere/discrete** (PLI) · **binarie** (PL 0-1) · **miste** (PLM / MILP) |

### Perché la PLI

- **Linguaggio unico** per decisioni, obiettivi e vincoli, valido in settori diversi.
- **Ottimalità certificata**: il solutore dà l'ottimo o dice **quanto dista** dall'ottimo (gap) — a differenza dei modelli di ML.
- **Solutori generali** (Gurobi, CPLEX, HiGHS, SCIP): chi modella pensa al problema, non all'algoritmo.
- **Variabili intere/binarie** per scelte sì/no, quantità indivisibili, costi fissi, condizioni logiche ("se apro il deposito allora...").
- Applicazioni: logistica, trasporti, turni, produzione, energia, finanza.
- **Velocità**: a parità di hardware i solutori MIP sono diventati decine di migliaia di volte più veloci tra il 1991 e il 2007 (Bixby), e oggi si stimano guadagni complessivi di ordini di grandezza superiori; le GPU entrano nei solver commerciali.

---

## Tre esempi tipici

=== "PL — pianificazione della produzione"

    \(n\) prodotti, \(m\) reparti. \(p_j\) profitto per unità del prodotto \(j\); \(a_{ij}\) ore del reparto \(i\) per unità di \(j\); \(H_i\) ore disponibili nel reparto \(i\).

    **Variabili**: \(x_j\ge 0\) quantità del prodotto \(j\) (continue).

    \[
    \max \sum_{j} p_j x_j \quad \text{s.t.}\quad \sum_j a_{ij}x_j \le H_i\ \ \forall i, \qquad x_j\ge 0
    \]

    !!! tip "Come si scelgono le variabili"
        Domanda guida: **che cosa deve sapere il decisore alla fine** (o cosa gli è *sufficiente* sapere) per decidere? Qui: quanto produrre di ogni tipo.

=== "PLI — capital budgeting"

    Budget \(B\), investimenti \(i\) non frazionabili con costo \(c_i\) e rendimento \(r_i\).

    **Variabili**: \(x_i\in\{0,1\}\) = 1 se faccio l'investimento \(i\).

    \[
    \max \sum_i r_i x_i \quad\text{s.t.}\quad \sum_i c_i x_i \le B,\quad x_i\in\{0,1\}
    \]

    È un **problema dello zaino (knapsack) 0-1**.

    !!! note "Rappresentazione estensiva vs intensiva"
        Con 3 investimenti potrei **elencare** tutte le soluzioni ammissibili (al più \(2^3\)) e valutarle: è la rappresentazione **estensiva**. Ha due difetti: con \(n\) grande è impossibile (\(2^n\) casi) e il modello **dipende dai dati** (cambiano i costi → cambia tutto). La rappresentazione **intensiva** descrive invece l'insieme ammissibile con una **proprietà** \(P(x)\): \(S=\{x\in\{0,1\}^n : \sum_i c_ix_i\le B\}\).

=== "PNL — dimensionamento di un silos"

    Un serbatoio cilindrico (raggio \(x\), altezza \(y\)) va messo in un capannone largo \(L\) con tetto inclinato (altezza che scende con pendenza \(\alpha\) dal colmo \(h_{max}\)); materiale disponibile \(A\) m².

    \[
    \begin{aligned}
    \max\ & \pi x^2 y && \text{volume}\\
    \text{s.t. } & 2x \le L && \text{ingombro in pianta}\\
    & y \le h_{max} - \alpha\, 2x && \text{altezza sotto il tetto}\\
    & 2\pi x^2 + 2\pi x y \le A && \text{materiale (superficie)}\\
    & x,y\ge 0
    \end{aligned}
    \]

    **Dov'è la non linearità**: nell'obiettivo (\(x^2y\)) e nel vincolo di superficie (\(x^2\), \(xy\)). Gli altri vincoli sono lineari → modello di **PNL**.

---

## Tecniche standard di modellazione PLI

!!! tip "Perché contano"
    La scelta di un buon modello di PLI può fare la differenza tra **riuscire o no** a risolvere il problema.

### 1. Variabili semicontinue (limiti inferiori/superiori)

\(x\) deve essere **0 oppure** in \([N_{min}, N_{max}]\) (es. sotto \(N_{min}\) pezzi non conviene attivare la produzione). L'insieme \(\{0\}\cup[N_{min},N_{max}]\) **non è convesso** → serve una binaria \(y\) (= 1 se produco):

\[
N_{min}\, y \;\le\; x \;\le\; N_{max}\, y
\]

\(y=0 \Rightarrow x=0\); \(y=1 \Rightarrow N_{min}\le x\le N_{max}\). I valori in \((0,N_{min})\) sono esclusi per qualunque \(y\).

### 2. Costo fisso di attivazione (fixed charge)

\[
f(x)=\begin{cases}0 & x=0\\ K+cx & x>0\end{cases}
\qquad\Longrightarrow\qquad
\min\ Ky + cx + \dots \quad\text{con}\quad x\le N_{max}\,y,\ \ y\in\{0,1\}
\]

\(N_{max}\) è un limite superiore valido per \(x\). Se \(x>0\) il vincolo forza \(y=1\) e si paga \(K\); se \(x=0\) il minimo sceglie \(y=0\).

### 3. Economie di scala (costo concavo lineare a tratti)

Soglie \(0=N_0<N_1<\dots<N_n\), costi unitari decrescenti \(c_1>c_2>\dots>c_n\). Sul tratto \(i\): \(f(x)=K_i + c_i x\) per \(N_{i-1}<x\le N_i\), con intercette scelte per **continuità**:

\[
K_i = K_{i-1} + (c_{i-1}-c_i)\,N_{i-1},\qquad i=2,\dots,n
\]

**Modello**: \(x_i\) = quantità se cado nel tratto \(i\) (al più una non nulla), \(y_i\in\{0,1\}\) = 1 se cado nel tratto \(i\):

\[
x = \sum_i x_i,\qquad x_i\le N_i\,y_i\ \ \forall i,\qquad \sum_i y_i\le 1,\qquad \min \sum_i K_i y_i + \sum_i c_i x_i + \dots
\]

??? example "Esempio numerico"
    Costo fisso 5; costo unitario 6 fino a 20 pezzi, 4 tra 20 e 60, 3 tra 60 e 120.
    \(K_1=5\), \(K_2 = 5+(6-4)\cdot 20 = 45\), \(K_3 = 45 + (4-3)\cdot 60 = 105\).
    Controllo continuità a 20: \(5+6\cdot20=125\) e \(45+4\cdot20=125\) ✓.
    Vincoli: \(x_1\le 20y_1,\ x_2\le 60y_2,\ x_3\le 120y_3,\ y_1+y_2+y_3\le 1\); obiettivo \(\min 5y_1+45y_2+105y_3+6x_1+4x_2+3x_3\).
    Se le quantità sono continue (es. litri) le \(x_i\) restano reali: l'integralità serve solo alle \(y_i\).

??? question "Il vincolo \(\sum_i y_i \le 1\) è indispensabile?"
    Con costi **concavi** (economie di scala) e un obiettivo di **minimizzazione** il solutore non avrebbe convenienza a "spezzare" la quantità su più tratti (pagherebbe più costi fissi), né a usare un tratto sbagliato (ogni retta \(K_i+c_ix\) sta sopra la funzione fuori dal suo tratto). Quindi in quel caso specifico è ridondante, ma va messo comunque: rende il modello **corretto in generale** (es. costi non concavi, o \(x_i\) usate altrove nel modello) e più chiaro. In generale: **mai fidarsi** che sia la funzione obiettivo a "sistemare" un modello.

### 4. Selezione da un insieme finito

- **al più una** tra \(n\) possibilità: \(\sum_i y_i\le 1\);
- **esattamente una**: \(\sum_i y_i = 1\).

Se \(x\in\{a_1,\dots,a_n\}\): sostituisco \(x=\sum_i a_i y_i\) con \(\sum_i y_i=1\), \(y_i\in\{0,1\}\).

??? example "Dimensionamento di un collegamento di rete"
    Sul link \(l\) la capacità \(w_l\) può essere solo \(d_1,\dots,d_r\) (tecnologie diverse, costo \(c_k\)). Con \(y_{lk}=1\) se installo \(d_k\):
    \(w_l=\sum_k d_k y_{lk}\), \(\sum_k y_{lk}=1\), \(w_l\ge f_l\) (traffico), costo \(\sum_k c_k y_{lk}\).
    Esempio: traffico 25, tecnologie 1/10/40/100 con costi 1/4/10/18 → la scelta ottima è la tecnologia da 40 (costo 10).

### 5. Vincoli disgiuntivi (big-M)

Vale **almeno uno** tra \(a^Tx\le b\) e \(c^Tx\le d\). Con \(\delta\in\{0,1\}\) e \(M\) "abbastanza grande" (limite superiore valido delle espressioni):

\[
a^Tx \le b + M\delta,\qquad c^Tx\le d + M(1-\delta)
\]

\(\delta=0\) impone il primo, \(\delta=1\) il secondo. Uso tipico: **scheduling** ("\(i\) prima di \(j\) oppure \(j\) prima di \(i\)").

!!! warning "Scegliere \(M\) il più piccolo possibile"
    Un \(M\) troppo grande rende **debole il rilassamento continuo** (il solutore fatica) e può dare problemi numerici. Ad esempio nello scheduling basta \(M=\sum_j p_j\).

### 6. Altri casi standard

| Situazione | Modellazione |
|---|---|
| **Implicazione logica** "se apro A allora apro B" | \(y_A \le y_B\) |
| "A oppure B (almeno uno)" | \(y_A + y_B \ge 1\) |
| "al più k tra n" | \(\sum y_i \le k\) |
| \(y = y_1 \text{ AND } y_2\) | \(y\le y_1,\ y\le y_2,\ y\ge y_1+y_2-1\) |
| prodotto \(x\cdot y\) con \(y\) binaria, \(0\le x\le U\) | \(z\le Uy,\ z\le x,\ z\ge x-U(1-y),\ z\ge 0\) |
| **valore assoluto** \(\min \|f(x)\|\) | \(\min t\), \(t\ge f(x)\), \(t\ge -f(x)\) |
| **min-max** \(\min \max_i f_i(x)\) | \(\min z\), \(z\ge f_i(x)\ \forall i\) |
| **max-min** \(\max \min_i f_i(x)\) | \(\max z\), \(z\le f_i(x)\ \forall i\) |

---

## Verifica

??? exam "Classifica i problemi di programmazione matematica."
    In base alle funzioni: PL (obiettivo e vincoli lineari) e PNL (almeno una funzione non lineare). In base alle variabili: continue, intere, binarie, miste. Esempi: produzione (PL), capital budgeting/knapsack (PLI 0-1), silos (PNL).

??? exam "Quali caratteristiche deve avere un buon modello? Che cosa significa validarlo?"
    Deve prevedere correttamente il comportamento del sistema nei casi di interesse ed essere operativamente utilizzabile (dati reperibili, tempi di soluzione compatibili). Validare significa confrontare soluzioni/output del modello con la realtà (verifica, simulazione della soluzione) e correggere il modello se mancano elementi.

??? exam "Come si modella un costo fisso? E una variabile semicontinua?"
    Costo fisso: \(\min Ky+cx\), \(x\le N_{max}y\), \(y\) binaria. Semicontinua: \(N_{min}y\le x\le N_{max}y\).

??? exam "Come si modellano le economie di scala? Ricava le \(K_i\)."
    Variabili \(x_i\) per tratto e binarie \(y_i\); \(x_i\le N_iy_i\), \(\sum y_i\le 1\), obiettivo \(\sum K_iy_i+\sum c_ix_i\). Le \(K_i\) si ricavano imponendo la continuità nei punti di soglia: \(K_i+c_iN_{i-1}=K_{i-1}+c_{i-1}N_{i-1}\).

??? exam "Che cos'è il big-M, quando si usa e quali problemi crea?"
    Una costante che rappresenta un limite superiore valido, usata per "disattivare" un vincolo in funzione di una variabile binaria (vincoli disgiuntivi, implicazioni). Se troppo grande indebolisce il rilassamento continuo e crea instabilità numerica: va scelta il più piccola possibile.

??? exam "Vantaggi e limiti della simulazione rispetto ai modelli analitici."
    Pro: rappresenta sistemi complessi e incerti, permette esperimenti impossibili nella realtà. Contro: dà indicazioni e non soluzioni ottime, l'output va analizzato statisticamente, può essere laboriosa e costosa in tempo di calcolo. I modelli analitici di ottimizzazione invece trovano direttamente la decisione ottima ma richiedono semplificazioni.

??? exam "Che cos'è il simulation clock e come avanza?"
    La variabile che contiene il tempo simulato. Avanza al prossimo evento (salta da un evento all'altro) oppure a incrementi fissi.
