# 4 · Simulazione e programmazione matematica

!!! abstract "In breve"
    - **Simulazione** = riprodurre al computer come si comporta un sistema (spesso con eventi casuali) e stimarne le prestazioni ripetendo tanti esperimenti. Dà **indicazioni**, non risposte esatte.
    - **Programmazione matematica** = descrivo il sistema con **variabili, funzione obiettivo e vincoli** e cerco la soluzione migliore.
    - Tipi: **PL** (tutto lineare), **PNL** (almeno una funzione non lineare), **PLI** (variabili intere), **mista**.
    - Con le **variabili binarie** modello scelte sì/no, costi fissi, economie di scala, vincoli logici e "o questo o quello" (**big-M**).

*Lezioni 4–5 — mar 29/9 e mer 30/9/2026*

---

## Cenni alla simulazione

**Simulare** = riprodurre il comportamento di un sistema. Per noi: **modelli astratti al computer** che copiano le caratteristiche del sistema.

Se il sistema è **stocastico** (c'è il caso di mezzo): uso distribuzioni di probabilità per generare gli eventi a caso e raccolgo **statistiche** sulle prestazioni. Prima però devo costruire un **modello di simulazione** che descriva come funziona il sistema e come simularlo.

| Pro | Contro |
|---|---|
| rappresenta sistemi reali anche **complessi**, incertezza compresa | dà **indicazioni**, non risposte esatte |
| posso provare situazioni che **non posso sperimentare** dal vero | l'output è difficile da analizzare; non è facile capire **qual è la configurazione migliore** |
| | costruirlo è laborioso e può richiedere **tanto tempo di calcolo** |

### Gli elementi di un modello di simulazione

- **variabili di stato** → descrivono il sistema in ogni istante;
- **eventi** → cose istantanee che cambiano almeno una variabile di stato;
- **entità** e **attributi** → gli elementi del sistema (es. clienti) e le loro caratteristiche;
- **risorse** → danno un servizio alle entità (es. sportelli);
- **attività** (durata nota) e **ritardi** (tempo in coda).

### Come si classificano

| Distinzione | Significato |
|---|---|
| **continui** vs **discreti** | le variabili cambiano con continuità / solo in certi istanti |
| **statici** vs **dinamici** | il sistema in un istante / che evolve nel tempo |
| **deterministici** vs **stocastici** | senza / con parti casuali |

**Simulazione a eventi discreti**: le variabili cambiano di colpo in istanti precisi (un insieme **numerabile**: quelli in cui succedono gli eventi). È un modello **dinamico** → devo tenere traccia del tempo simulato con un meccanismo di **avanzamento del tempo**.

**Simulation clock** = la variabile con il tempo simulato attuale. Due modi per farla avanzare:

1. **al prossimo evento** (*next-event*): salto direttamente all'evento successivo;
2. **a incrementi fissi** (*fixed-increment*): avanzo di un passo fisso alla volta.

??? example "Esempio: coda con un solo sportello (avanzamento al prossimo evento)"
    Arrivi ogni 1–3 minuti (a caso), servizio di 0,5–2 minuti (a caso), sistema vuoto a \(t=0\). Una possibile sequenza:

    | t | evento | in coda | sportello |
    |---|---|---|---|
    | 1,5 | arriva il cliente 1 → servito subito | 0 | occupato |
    | 2,8 | arriva il cliente 2 → in coda | 1 | occupato |
    | 3,1 | finisce il cliente 1 → tocca al 2 | 0 | occupato |
    | 4,4 | finisce il cliente 2 | 0 | libero |
    | 5,0 | arriva il cliente 3 → servito subito | 0 | occupato |

    Il clock salta da un evento al successivo. Ripetendo tante volte stimo tempo medio in coda, utilizzo dello sportello, ecc.

### Gli 8 passi di uno studio di simulazione

1. analisi del problema → 2. formulazione del modello → 3. analisi del modello → 4. scelta del software e programma → 5. **validazione** → 6. progettazione degli esperimenti → 7. esecuzione e analisi dei risultati → 8. presentazione delle conclusioni.

---

## Modelli e realtà

!!! quote "Idea chiave"
    Modellare è un **lavoro creativo**: devo trovare il giusto equilibrio tra **dettaglio**, **maneggevolezza** e **leggibilità**. Un modello troppo dettagliato può essere impossibile da risolvere, ma soprattutto da **analizzare, controllare e validare**. Non ci sono "ricette".

```mermaid
flowchart LR
  P[Problema reale] -- modellazione --> M[Modello]
  M -- risoluzione / algoritmo --> S[Soluzione del modello]
  S -- interpretazione --> D[Strategia / decisione]
  D -.verifica.-> P
```

In pratica la catena è: **dati** (database) → **modellatore** (scrivo il modello) → **risolutore** → soluzione presentata con tabelle e grafici.

**Modello** = descrizione con strumenti logico-matematici della parte di realtà che mi interessa. **Tre grandi classi**:

- **giochi** → il comportamento umano è difficile da mettere in formule, quindi metto direttamente le persone nel modello (giocatori con un ruolo);
- **simulazione** → descrivo il sistema il più fedelmente possibile e guardo come risponde a stimoli generati al computer (numeri pseudo-casuali);
- **analitici** → tutto il sistema è descritto da relazioni matematiche/logiche tra variabili; cerco i valori che rispettano i vincoli e ottimizzano una **funzione obiettivo**.

Occhio: la soluzione di un modello è sempre la soluzione della **mia rappresentazione** del problema, non del problema reale. Un buon modello deve:

- dare **previsioni corrette** su come si comporta la realtà nei casi che mi interessano;
- essere **usabile in pratica**: i dati devono essere reperibili e la soluzione deve arrivare in tempo per la decisione.

La qualità = equilibrio tra **completezza** (metto tutto quello che serve) e **semplicità** (riesco a risolverlo).

### Le fasi, con un esempio

(In aula l'esempio era un pasticciere che produce due tipi di uova con cacao, nocciole e latte; qui uso un esempio mio con la stessa struttura.)

Un falegname produce **tavoli** (\(x_1\)) e **sedie** (\(x_2\)); profitto 3 e 2 (centinaia di €); ore di lavoro 40 (1 h ciascuno), legno 60 unità (2 per tavolo, 1 per sedia), verniciatura al massimo 25 tavoli.

1. **Analisi del problema**: un decisore, un criterio (profitto), risorse limitate → problema **vincolato**.
2. **Costruzione del modello**
    - *variabili*: cosa vuole sapere il decisore alla fine? → \(x_1, x_2\);
    - *obiettivo*: \(\max\ 3x_1 + 2x_2\);
    - *vincoli*: \(x_1+x_2\le 40\), \(2x_1+x_2\le 60\), \(x_1\le 25\), \(x_1,x_2\ge 0\).
3. **Analisi del modello**: la soluzione esiste? è unica? come sono fatte le soluzioni ottime? sono **stabili** se cambio un po' i parametri? somiglia a problemi noti?
4. **Soluzione numerica**: ottimo nel vertice \(x_1=x_2=20\), profitto 100.
5. **Validazione**: controllo e "simulo" la soluzione. Se scopro di aver dimenticato una risorsa (es. la colla — nel pasticciere era lo zucchero), aggiungo il vincolo e risolvo di nuovo. → *Il giro modello → soluzione → verifica si ripete.*

--8<-- "fig/pl-grafica.svg"

---

## Programmazione matematica

Forma generale: l'insieme delle soluzioni ammissibili è descritto da un numero finito di vincoli.

\[
\min\ f(x) \quad \text{s.t.}\quad g_i(x) \ge b_i,\ \ i=1,\dots,m, \qquad x\in\mathbb{R}^n \text{ (o } \mathbb{Z}^n\text{)}
\]

| Classifico per... | Tipi |
|---|---|
| le **funzioni** | **PL**: obiettivo e vincoli **lineari** · **PNL**: almeno una funzione **non lineare** |
| le **variabili** | **continue** (es. litri) · **intere/discrete** (PLI, es. pezzi) · **binarie** (PL 0-1) · **miste** (PLM / MILP) |

### Perché proprio la PLI

- **Un unico linguaggio** per decisioni, obiettivi e vincoli, che va bene in settori diversi.
- **Ottimalità certificata**: il solutore trova l'ottimo o dice **quanto è lontano** dall'ottimo (gap). Il ML questo non lo fa.
- **Solutori pronti** (Gurobi, CPLEX, HiGHS, SCIP): io penso al problema, non all'algoritmo.
- **Variabili intere/binarie** per scelte sì/no, quantità indivisibili, costi fissi, condizioni logiche ("se apro il deposito allora...").
- Si usa ovunque: logistica, trasporti, turni, produzione, energia, finanza.
- **Velocità**: a parità di hardware i solutori sono diventati circa **29.000 volte** più veloci tra il 1991 e il 2007 (Bixby); stime più recenti parlano di **oltre un milione di volte** dal 1991 a oggi. E le GPU stanno entrando nei solver commerciali.

La scelta di un buon modello è fondamentale e richiede inventiva ed esperienza → conviene vedere più modelli possibile (vedi [esercizi](05-esercizi-formulazione.md)).

---

## Tre esempi tipici

=== "PL — piano di produzione"

    \(n\) prodotti, \(m\) reparti. \(p_j\) profitto per unità di \(j\); \(a_{ij}\) ore del reparto \(i\) per unità di \(j\); \(H_i\) ore disponibili nel reparto \(i\). (In aula: fertilizzanti, reparti produzione e confezionamento.)

    **Variabili**: \(x_j\ge 0\) quantità del prodotto \(j\) (continue).

    \[
    \max \sum_{j} p_j x_j \quad \text{s.t.}\quad \sum_j a_{ij}x_j \le H_i\ \ \forall i, \qquad x_j\ge 0
    \]

    !!! tip "Come scelgo le variabili"
        La scelta delle variabili decide la qualità di tutto il modello. Domanda guida: **cosa deve sapere il decisore alla fine** (o meglio: cosa gli *basta* sapere) per decidere? Qui: quanto produrre di ogni tipo.

=== "PLI — capital budgeting"

    Budget \(B\), investimenti \(i\) **non frazionabili** con costo \(c_i\) e rendimento \(r_i\).

    **Variabili**: \(x_i\in\{0,1\}\) = 1 se faccio l'investimento \(i\).

    \[
    \max \sum_i r_i x_i \quad\text{s.t.}\quad \sum_i c_i x_i \le B,\quad x_i\in\{0,1\}
    \]

    È un **problema dello zaino (knapsack) 0-1**.

    ??? example "Esempio mio: rappresentazione estensiva"
        Budget 10; A costa 6 e rende 4, B costa 3 e rende 5, C costa 7 e rende 2.
        Scelte ammissibili: nessuna (0), A (4), B (5), C (2), A+B (costo 9 → 9), B+C (costo 10 → 7). A+C e A+B+C sforano il budget.
        → Ottimo: **A+B**, rendimento 9.

    !!! note "Estensiva vs intensiva"
        - **Estensiva** = **elenco** tutte le soluzioni ammissibili e le valuto (con 3 investimenti sono al più \(2^3\)). Due difetti: con \(n\) grande è impossibile (\(2^n\) casi) e il modello **dipende dai dati** (cambiano i costi → devo rifare tutto).
        - **Intensiva** = descrivo l'insieme ammissibile con una **proprietà** \(P(x)\): \(S=\{x\in\{0,1\}^n : \sum_i c_ix_i\le B\}\). È quello che si fa sempre.

=== "PNL — dimensionare un silos"

    Un serbatoio cilindrico (raggio \(x\), altezza \(y\)) va messo in un capannone largo \(L\) con il tetto inclinato (l'altezza scende con pendenza \(\alpha\) dal punto più alto \(h_{max}\)); ho \(A\) m² di materiale. (In aula: capannone 20×10, tetto da 5 a 3 m, pendenza 20%, 200 m².)

    \[
    \begin{aligned}
    \max\ & \pi x^2 y && \text{volume}\\
    \text{s.t. } & 2x \le L && \text{ingombro in pianta}\\
    & y \le h_{max} - \alpha\, 2x && \text{altezza sotto il tetto}\\
    & 2\pi x^2 + 2\pi x y \le A && \text{materiale (superficie)}\\
    & x,y\ge 0
    \end{aligned}
    \]

    **Dov'è la non linearità**: nell'obiettivo (\(x^2y\)) e nel vincolo del materiale (\(x^2\), \(xy\)). Gli altri vincoli sono lineari → **PNL**.

---

## Tecniche standard di modellazione PLI

!!! tip "Perché contano"
    Un buon modello di PLI può fare la differenza tra **riuscire o no** a risolvere il problema.

### 1. Variabili semicontinue ("o zero o tra un minimo e un massimo")

\(x\) deve essere **0 oppure** in \([N_{min}, N_{max}]\). Esempio: sotto \(N_{min}\) pezzi non conviene nemmeno partire con la produzione. L'insieme \(\{0\}\cup[N_{min},N_{max}]\) **non è convesso** → mi serve una binaria \(y\) (= 1 se produco):

\[
N_{min}\, y \;\le\; x \;\le\; N_{max}\, y
\]

- \(y=0 \Rightarrow x=0\);
- \(y=1 \Rightarrow N_{min}\le x\le N_{max}\);
- i valori in \((0,N_{min})\) non vanno bene con nessuna \(y\).

??? example "Controllo veloce con \(N_{min}=100\), \(N_{max}=500\)"
    | x | con y = 0 | con y = 1 | ammissibile? |
    |---|---|---|---|
    | 0 | sì | no | sì (y = 0) |
    | 50 | no | no | **no** |
    | 300 | no | sì | sì (y = 1) |
    | 650 | no | no | no |

--8<-- "fig/costi.svg"

### 2. Costo fisso di attivazione (fixed charge)

\[
f(x)=\begin{cases}0 & x=0\\ K+cx & x>0\end{cases}
\qquad\Longrightarrow\qquad
\min\ Ky + cx + \dots \quad\text{con}\quad x\le N_{max}\,y,\ \ y\in\{0,1\}
\]

- \(N_{max}\) = un limite superiore valido per \(x\).
- Se \(x>0\) il vincolo obbliga \(y=1\) → pago \(K\).
- Se \(x=0\), minimizzando conviene \(y=0\) → non pago niente.

### 3. Economie di scala (costo concavo a tratti)

Più produco, meno costa ogni pezzo. Soglie \(0=N_0<N_1<\dots<N_n\), costi unitari che scendono \(c_1>c_2>\dots>c_n\). Sul tratto \(i\): \(f(x)=K_i + c_i x\) per \(N_{i-1}<x\le N_i\). Le intercette si scelgono perché la funzione sia **continua**:

\[
K_i = K_{i-1} + (c_{i-1}-c_i)\,N_{i-1},\qquad i=2,\dots,n
\]

**Modello**: \(x_i\) = quantità se cado nel tratto \(i\) (al più una diversa da zero), \(y_i\in\{0,1\}\) = 1 se cado nel tratto \(i\):

\[
x = \sum_i x_i,\qquad x_i\le N_i\,y_i\ \ \forall i,\qquad \sum_i y_i\le 1,\qquad \min \sum_i K_i y_i + \sum_i c_i x_i + \dots
\]

??? example "Esempio numerico"
    Costo fisso 5; costo unitario 6 fino a 20 pezzi, 4 tra 20 e 60, 3 tra 60 e 120.

    - \(K_1=5\), \(K_2 = 5+(6-4)\cdot 20 = 45\), \(K_3 = 45 + (4-3)\cdot 60 = 105\).
    - Controllo la continuità a 20: \(5+6\cdot20=125\) e \(45+4\cdot20=125\) ✓.
    - Vincoli: \(x_1\le 20y_1,\ x_2\le 60y_2,\ x_3\le 120y_3,\ y_1+y_2+y_3\le 1\).
    - Obiettivo: \(\min 5y_1+45y_2+105y_3+6x_1+4x_2+3x_3\).
    - Se la quantità è continua (es. litri di gasolio) le \(x_i\) restano reali: l'integralità serve solo alle \(y_i\) (che scelgono la fascia).

??? question "Il vincolo \(\sum_i y_i \le 1\) serve davvero? (domanda fatta a lezione)"
    Con costi **concavi** e **minimizzazione** il solutore non avrebbe interesse a spezzare la quantità su più tratti (pagherebbe più costi fissi) né a usare il tratto sbagliato (fuori dal suo tratto ogni retta \(K_i+c_ix\) sta sopra la funzione). Quindi in questo caso specifico sarebbe ridondante.

    Ma va messo lo stesso: rende il modello **giusto in generale** (costi non concavi, \(x_i\) usate in altri vincoli...) ed è più chiaro. Regola: **mai contare** sulla funzione obiettivo per "sistemare" il modello.

### 4. Scegliere da un insieme finito

- **al più una** tra \(n\) possibilità: \(\sum_i y_i\le 1\);
- **esattamente una**: \(\sum_i y_i = 1\).

Se \(x\) può valere solo \(a_1,\dots,a_n\): scrivo \(x=\sum_i a_i y_i\) con \(\sum_i y_i=1\), \(y_i\in\{0,1\}\).

??? example "Capacità di un collegamento di rete"
    Sul link \(l\) la capacità \(w_l\) può essere solo \(d_1,\dots,d_r\) (tecnologie diverse, costo \(c_k\)). Con \(y_{lk}=1\) se installo \(d_k\):
    \(w_l=\sum_k d_k y_{lk}\), \(\sum_k y_{lk}=1\), \(w_l\ge f_l\) (traffico), costo \(\sum_k c_k y_{lk}\).

    Esempio: traffico 25, tecnologie 1/10/40/100 con costi 1/4/10/18 → scelgo quella da 40 (costo 10).

### 5. Vincoli disgiuntivi (big-M)

Deve valere **almeno uno** tra \(a^Tx\le b\) e \(c^Tx\le d\). Con \(\delta\in\{0,1\}\) e \(M\) "abbastanza grande" (un limite superiore valido):

\[
a^Tx \le b + M\delta,\qquad c^Tx\le d + M(1-\delta)
\]

- \(\delta=0\) → vale il primo (il secondo è "spento");
- \(\delta=1\) → vale il secondo.

Uso tipico: **scheduling** ("\(i\) prima di \(j\) oppure \(j\) prima di \(i\)").

!!! warning "M il più piccolo possibile"
    Un \(M\) troppo grande rende **debole il rilassamento continuo** (il solutore fa fatica) e crea problemi numerici. Nello scheduling basta \(M=\sum_j p_j\).

### 6. Altri casi standard

| Situazione | Come la modello |
|---|---|
| **implicazione** "se apro A allora apro B" | \(y_A \le y_B\) |
| "A oppure B (almeno uno)" | \(y_A + y_B \ge 1\) |
| "al più k tra n" | \(\sum y_i \le k\) |
| \(y = y_1 \text{ AND } y_2\) | \(y\le y_1,\ y\le y_2,\ y\ge y_1+y_2-1\) |
| prodotto \(x\cdot y\) con \(y\) binaria, \(0\le x\le U\) | \(z\le Uy,\ z\le x,\ z\ge x-U(1-y),\ z\ge 0\) |
| **valore assoluto** \(\min \lvert f(x)\rvert\) | \(\min t\), \(t\ge f(x)\), \(t\ge -f(x)\) |
| **min-max** \(\min \max_i f_i(x)\) | \(\min z\), \(z\ge f_i(x)\ \forall i\) |
| **max-min** \(\max \min_i f_i(x)\) | \(\max z\), \(z\le f_i(x)\ \forall i\) |

---

## Verifica

??? exam "Classifica i problemi di programmazione matematica."
    Per le funzioni: PL (obiettivo e vincoli lineari) e PNL (almeno una funzione non lineare). Per le variabili: continue, intere, binarie, miste. Esempi: produzione (PL), capital budgeting/knapsack (PLI 0-1), silos (PNL).

??? exam "Quali caratteristiche deve avere un buon modello? Che cosa significa validarlo?"
    Deve prevedere bene il comportamento del sistema nei casi che interessano ed essere usabile in pratica (dati reperibili, soluzione in tempi utili). Validare = confrontare soluzioni/output del modello con la realtà (verifica, simulazione della soluzione) e correggere il modello se manca qualcosa (es. una risorsa dimenticata).

??? exam "Come si modella un costo fisso? E una variabile semicontinua?"
    Costo fisso: \(\min Ky+cx\), \(x\le N_{max}y\), \(y\) binaria. Semicontinua: \(N_{min}y\le x\le N_{max}y\).

??? exam "Come si modellano le economie di scala? Ricava le \(K_i\)."
    Variabili \(x_i\) per tratto e binarie \(y_i\); \(x_i\le N_iy_i\), \(\sum y_i\le 1\), obiettivo \(\sum K_iy_i+\sum c_ix_i\). Le \(K_i\) si ricavano imponendo la continuità alle soglie: \(K_i+c_iN_{i-1}=K_{i-1}+c_{i-1}N_{i-1}\).

??? exam "Che cos'è il big-M, quando si usa e quali problemi crea?"
    È una costante che fa da limite superiore valido e serve a "spegnere" un vincolo in base a una binaria (vincoli disgiuntivi, implicazioni). Se è troppo grande indebolisce il rilassamento continuo e crea instabilità numerica: va scelta il più piccola possibile.

??? exam "Vantaggi e limiti della simulazione rispetto ai modelli analitici."
    Pro: rappresenta sistemi complessi e incerti, permette esperimenti impossibili dal vero. Contro: dà indicazioni e non l'ottimo, l'output va analizzato con la statistica, può essere laboriosa e lenta. I modelli analitici di ottimizzazione trovano direttamente la decisione ottima ma richiedono semplificazioni.

??? exam "Che cos'è il simulation clock e come avanza?"
    La variabile con il tempo simulato. Avanza al prossimo evento (salta da un evento all'altro) oppure a incrementi fissi.
