# 26 · Algoritmi di approssimazione e algoritmi online

!!! abstract "In breve"
    Due situazioni in cui si rinuncia all'ottimo, per motivi diversi.

    - **Approssimazione**: il problema è NP-difficile e non c'è tempo per l'ottimo. Un algoritmo **polinomiale** dà una **garanzia a priori**: su **ogni** istanza la soluzione è al più \(\varepsilon\) volte peggiore dell'ottimo (rapporto di approssimazione \(R_A(I)\le\varepsilon\)). Esempio: **vertex cover**, l'algoritmo greedy sugli archi è **2-approssimante**. Classi: \(PO\subseteq FPTAS\subseteq PTAS\subseteq APX\subseteq NPO\).
    - **Online**: i dati arrivano **un pezzo alla volta** e bisogna decidere subito, senza conoscere il futuro. Si confronta l'algoritmo con l'**ottimo offline** che conosce tutta la sequenza: **analisi competitiva**, \(A(\sigma)\le c\cdot OPT(\sigma)+\alpha\) per ogni sequenza. Esempi: **problema degli sci** (affitta \(B-1\) giorni poi compra: \(2-1/B\)), **bin packing** online (**Next Fit** 2, **First Fit** 1,7).

*Lezione 27 — mer 9/12/2026 (ore 8)*

---

## Due contesti, un confronto

| | Approssimazione | Online |
|---|---|---|
| perché non si trova l'ottimo | il problema è **difficile** e il tempo è poco | i **dati futuri non sono noti** quando si decide |
| che cosa si sacrifica | l'ottimalità, in cambio di tempo polinomiale | l'ottimalità, perché si decide al buio |
| con chi ci si confronta | l'ottimo \(OPT(I)\) della stessa istanza | l'ottimo **offline** \(OPT(\sigma)\), che vede tutta la sequenza |
| misura | rapporto di **approssimazione** | rapporto **competitivo** |

---

## Algoritmi di approssimazione

### Il "trilemma" dei problemi NP-difficili

Davanti a un problema NP-difficile (se P ≠ NP) non si possono avere insieme tutte e tre le proprietà:

1. trovare l'**ottimo**;
2. in **tempo polinomiale**;
3. per **qualsiasi istanza**.

Rinunciare alla 1 porta alle **soluzioni sub-ottime**, che possono essere di due tipi:

- **euristiche**: nessuna garanzia, ma da una verifica *a posteriori* risultano efficaci ([pagina 11](../euristiche/11-intro-euristiche.md));
- **algoritmi di approssimazione**: polinomiali e con una **garanzia a priori** sulla distanza dall'ottimo.

### Rapporto di approssimazione

Per un algoritmo \(A\) e un'istanza \(I\):
\[
R_A(I)=\max\left\{\frac{OPT(I)}{A(I)},\ \frac{A(I)}{OPT(I)}\right\}\ \ge 1
\]
Il massimo tra i due rapporti rende la definizione valida sia per la **minimizzazione** (conta \(A/OPT\)) sia per la **massimizzazione** (conta \(OPT/A\)): vale sempre \(R_A(I)\ge1\), e \(R_A(I)=1\) vuol dire che \(A\) ha trovato l'ottimo.

**Definizione.** Un algoritmo **polinomiale** \(A\) è **\(\varepsilon\)-approssimante** se \(R_A(I)\le\varepsilon\) **per ogni** istanza \(I\).

- Interessano soprattutto gli algoritmi con \(\varepsilon\) **costante**, cioè con errore relativo limitato **indipendentemente dalla dimensione** dell'istanza. Per alcuni problemi non si conoscono (o non esistono, se P ≠ NP).
- Nel corso la garanzia si chiama \(\varepsilon\); in molti testi si usa \(\rho\) o \(\alpha\).

**Come si dimostra una garanzia** (minimizzazione): si trova un **lower bound** \(LB\le OPT\) facile da legare all'algoritmo e si prova che \(A\le\varepsilon\cdot LB\). Allora \(A\le\varepsilon\cdot OPT\).

### Esempio: vertex cover

**Istanza**: un grafo non orientato \(G=(V,E)\).
**Problema**: trovare un insieme di nodi \(C\subseteq V\) di **cardinalità minima** tale che ogni arco \((u,v)\in E\) abbia almeno un estremo in \(C\).

Applicazione tipica: piazzare il minimo numero di sensori sui nodi di una rete in modo che ogni collegamento sia controllato da almeno un estremo.

**Algoritmo greedy 2-approssimante**

```text
C ← ∅ ;  E' ← E
finché E' ≠ ∅:
    scegli un arco qualsiasi (u, v) di E'
    C ← C ∪ {u, v}              (prendi ENTRAMBI gli estremi)
    togli da E' tutti gli archi incidenti in u oppure in v
restituisci C
```

**Perché \(|C|\le2\,OPT\)**:

1. Gli archi scelti non hanno estremi in comune (quando un arco viene scelto, tutti quelli che toccano i suoi estremi vengono tolti): formano un **matching** \(M\).
2. Qualunque copertura, anche quella ottima, deve contenere **almeno un estremo di ogni arco di \(M\)**, e questi estremi sono tutti diversi: \(OPT\ge|M|\). Qui \(|M|\) è il lower bound.
3. L'algoritmo prende **due** nodi per ogni arco di \(M\): \(|C|=2|M|\le 2\,OPT\).

??? example "Esempio svolto"
    Grafo con nodi A…G e archi A–B, B–C, B–D, C–E, D–E, E–F, F–G, esaminati in questo ordine.

    | Passo | Arco scelto | Nodi aggiunti | Archi tolti |
    |---|---|---|---|
    | 1 | A–B | A, B | A–B, B–C, B–D |
    | 2 | C–E | C, E | C–E, D–E, E–F |
    | 3 | F–G | F, G | F–G |

    Risultato: \(C=\{A,B,C,E,F,G\}\), \(|C|=6\). Il matching è \(M=\{AB, CE, FG\}\), quindi \(OPT\ge3\).
    L'ottimo vale proprio 3: \(\{B,E,F\}\) copre tutti gli archi. In questo caso il rapporto è \(6/3=2\): la garanzia è **stretta**.

### Classi di approssimazione

Dal punto di vista dell'approssimazione i problemi NP-difficili **non sono tutti uguali**:

\[
PO\ \subseteq\ FPTAS\ \subseteq\ PTAS\ \subseteq\ APX\ \subseteq\ NPO
\]

| Classe | Che cosa garantisce | Esempio |
|---|---|---|
| **NPO** | problemi di ottimizzazione la cui versione decisionale è in NP | TSP generale (nessuna garanzia costante se P ≠ NP) |
| **APX** | esiste un algoritmo \(\varepsilon\)-approssimante con \(\varepsilon\) **costante** | vertex cover (2), TSP metrico (1,5), k-center (2) |
| **PTAS** | per **ogni** \(\varepsilon>0\) un algoritmo \((1+\varepsilon)\)-approssimante, polinomiale in \(n\) per \(\varepsilon\) fissato | — |
| **FPTAS** | come PTAS, ma polinomiale **anche in \(1/\varepsilon\)** | zaino 0-1 |
| **PO** | risolvibili all'ottimo in tempo polinomiale | cammino minimo, PL |

Se P ≠ NP tutte le inclusioni sono **strette**. Il set cover, con garanzia solo logaritmica (\(\ln n\), che cresce con l'istanza), **non** sta in APX.

### Problemi classici e garanzie note

| Problema | Esempio applicativo | Garanzia nota |
|---|---|---|
| zaino 0-1 | scegliere progetti con budget limitato | \(1+\varepsilon\) per ogni \(\varepsilon>0\) (FPTAS) |
| bin packing offline | caricare camion o container | **FFD**: \(\frac{11}{9}OPT+\frac{6}{9}\) |
| scheduling su macchine identiche | assegnare lavori a macchine uguali | **LPT** (Graham): 4/3 |
| vertex cover | sensori sui collegamenti di una rete | 2 |
| k-center | dove aprire k ospedali | 2 (*farthest-first*) |
| set cover | antenne per coprire delle zone | \(\ln n\) |
| TSP metrico | giro di consegne più breve | 1,5 ([Christofides](../euristiche/12-costruttive.md)) |
| TSP generale | giro senza disuguaglianza triangolare | nessuna costante (se P ≠ NP) |

!!! info "Collegamenti con il resto del corso"
    - Il **doppio albero** (2) e **Christofides** (3/2) per il TSP metrico: [pagina 12](../euristiche/12-costruttive.md).
    - Il TSP generale non è approssimabile: [pagina 10](../complessita/10-tsp.md).
    - L'**algoritmo del punto medio** è 2-approssimante per il cammino minimo robusto: [pagina 22](22-incertezza.md).
    - **List scheduling** di Graham (ogni lavoro sulla macchina che si libera per prima): \(2-1/m\). **LPT** (prima i lavori più lunghi): \(4/3-1/(3m)\), cioè al più 4/3.

??? example "List scheduling: perché \(2-1/m\)"
    Lower bound: \(OPT\ge\max\left\{\frac{\sum_h p_h}{m},\ \max_h p_h\right\}\).
    Sia \(j\) l'ultimo lavoro a finire. Quando inizia, tutte le macchine sono occupate, quindi inizia al più a \(\frac{\sum_h p_h-p_j}{m}\). Allora
    \[
    C_{max}\le\frac{\sum_h p_h}{m}+\left(1-\frac1m\right)p_j\le OPT+\left(1-\frac1m\right)OPT=\left(2-\frac1m\right)OPT .
    \]

---

## Algoritmi online

### Definizione e analisi competitiva

Un algoritmo **online** riceve l'input **un pezzo alla volta** e a ogni passo deve prendere una decisione **senza sapere che cosa arriverà dopo**. L'algoritmo **offline** invece conosce tutta la sequenza in anticipo.

**Analisi competitiva**: si confronta il costo dell'algoritmo online con quello dell'**ottimo offline** sulla stessa sequenza. Si immagina un **avversario** che, a ogni passo, sceglie la richiesta che mette più in difficoltà l'algoritmo: è un'analisi di **caso peggiore**.

**Rapporto competitivo** (Sleator e Tarjan, 1985). Sia \(\sigma\) una sequenza di richieste e \(A(\sigma)\) il costo dell'algoritmo \(A\). \(A\) è **\(c\)-competitivo** se esiste una costante \(\alpha\) tale che, **per ogni** \(\sigma\) di qualsiasi lunghezza,
\[
A(\sigma)\le c\cdot OPT(\sigma)+\alpha .
\]
\(c\) è il **rapporto competitivo**. Se vale con \(\alpha=0\) si parla di algoritmo **strettamente** \(c\)-competitivo.

### Dove servono

I primi problemi online studiati (anni '70) sono lo scheduling su più processori e il bin packing; negli anni '80 e '90 paging, k-server e *metrical task systems*. Oggi: strutture dati, dati distribuiti, scheduling, bilanciamento del carico, instradamento, robotica, finanza.

| Problema | Che cosa arriva nel tempo | Decisione da prendere subito |
|---|---|---|
| bin packing | oggetti di varie dimensioni | in quale contenitore metterlo |
| paging (cache) | richieste di pagine | quale pagina togliere dalla cache |
| scheduling | lavori con la loro durata | su quale macchina eseguirlo |
| k-server | richieste sui nodi di una rete | quale server spostare |
| instradamento di chiamate | richieste di connessione | accettarla? su quale percorso? |
| investimenti | prezzi giorno per giorno | quando comprare o vendere |
| robotica | ciò che il robot vede muovendosi | dove andare |

### Il problema degli sci (*ski rental*)

Uno sciatore, ogni volta che va a sciare, decide se **affittare** gli sci (1 € al giorno) o **comprarli** (\(B\) €). Non sa per quanti giorni \(T\) sciarà.

**Offline** (conosce \(T\)): compra se \(T>B\), altrimenti affitta sempre. Quindi
\[
OPT=\min\{B,\ T\}.
\]

**Online**: affitta per \(i\) giorni, poi compra (se scia ancora). Il costo è
\[
A=\begin{cases}T & \text{se } T\le i\\ i+B & \text{se } T>i\end{cases}
\]
La prestazione dipende dalla scelta di \(i\). La scelta migliore è \(i=B-1\):

- se \(T\le B-1\), l'algoritmo spende \(T\), come l'ottimo;
- se \(T\ge B\), spende \((B-1)+B=2B-1\) contro \(B\) dell'ottimo.

Rapporto competitivo: \(\dfrac{2B-1}{B}=2-\dfrac1B\). È il migliore possibile per un algoritmo deterministico.

??? example "Esempio numerico con B = 10"
    Strategia "affitta 9 giorni, poi compra":

    | Giorni \(T\) | Online | Offline | Rapporto |
    |---|---|---|---|
    | 3 | 3 | 3 | 1 |
    | 9 | 9 | 9 | 1 |
    | 10 | 9 + 10 = 19 | 10 | 1,9 |
    | 30 | 19 | 10 | 1,9 |

    Caso peggiore per altre scelte di \(i\) (l'avversario fa smettere lo sciatore il giorno dopo l'acquisto):

    | \(i\) | Caso peggiore | Rapporto |
    |---|---|---|
    | 0 (compra subito) | \(T=1\): 10 contro 1 | 10 |
    | 4 | \(T=5\): 14 contro 5 | 2,8 |
    | **9** | \(T\ge10\): 19 contro 10 | **1,9** |
    | 14 | \(T=15\): 24 contro 10 | 2,4 |

    La stessa logica "affitta o compra" si ritrova in molte decisioni aziendali: noleggiare o acquistare un macchinario, pagare a consumo o abbonarsi.

### Bin packing online

**Input**: una sequenza \(L\) di oggetti di dimensione \(a_i\in(0,1]\), da mettere in contenitori di capacità 1 usandone il **minimo numero**. Ogni oggetto va sistemato appena arriva.

Applicazioni: caricare camion con un limite di peso, riempire gli spazi pubblicitari, problemi di taglio con sfridi, dividere file in pacchetti di dimensione fissa.

**Next Fit (NF)**: tiene aperto un solo contenitore. Se l'oggetto ci sta lo mette lì, altrimenti chiude il contenitore e ne apre uno nuovo.
\[
NF(L)\le 2\,OPT(L)-1\quad\text{per ogni } L
\]
Perché: due contenitori consecutivi insieme contengono più di 1 (altrimenti il secondo oggetto sarebbe entrato nel primo).

**First Fit (FF)**: tiene aperti tutti i contenitori e mette l'oggetto nel **primo** in cui entra.
\[
FF(L)\le 1{,}7\,OPT(L)\quad\text{per ogni } L
\]

??? example "Esempio svolto: NF, FF e FFD sulla stessa sequenza"
    \(L=(0{,}3;\ 0{,}3;\ 0{,}5;\ 0{,}6;\ 0{,}2;\ 0{,}6;\ 0{,}1;\ 0{,}4)\). La somma è 3, quindi \(OPT\ge3\).

    | Algoritmo | Contenitori | Numero |
    |---|---|---|
    | Next Fit | {0,3 0,3} {0,5} {0,6 0,2} {0,6 0,1} {0,4} | 5 |
    | First Fit | {0,3 0,3 0,2 0,1} {0,5 0,4} {0,6} {0,6} | 4 |
    | FFD (offline: ordina in modo decrescente, poi FF) | {0,6 0,4} {0,6 0,3 0,1} {0,5 0,3 0,2} | 3 = ottimo |

    Next Fit spreca spazio perché non torna sui contenitori chiusi. FFD fa meglio perché **conosce tutta la sequenza** e la può ordinare: non è un algoritmo online.

??? example "Le istanze peggiori"
    **Next Fit.** Sequenza di \(4n\) oggetti che alternano \(\tfrac12\) e \(\tfrac1{2n}\). NF mette ogni coppia \(\left(\tfrac12,\tfrac1{2n}\right)\) in un contenitore: **\(2n\)** contenitori. L'ottimo accoppia i \(\tfrac12\) (\(n\) contenitori) e mette tutti i \(2n\) oggetti piccoli insieme (1 contenitore): **\(n+1\)**. Il rapporto tende a 2.

    **First Fit.** \(6n\) oggetti da \(\tfrac17+\delta\), poi \(6n\) da \(\tfrac13+\delta\), poi \(6n\) da \(\tfrac12+\delta\) (\(\delta\) piccolo). FF ne usa \(n+3n+6n=10n\): 6 piccoli per contenitore, poi 2 medi, poi 1 grande. L'ottimo mette in ognuno dei \(6n\) contenitori un oggetto di ogni tipo (\(\tfrac17+\tfrac13+\tfrac12=\tfrac{41}{42}<1\)). Il rapporto è \(10n/6n=5/3\).

**Miglioramenti nel tempo** (rapporto competitivo nel caso peggiore):

| Algoritmo | Rapporto |
|---|---|
| First Fit e Best Fit (Johnson, 1973) | 1,7 |
| Refined First Fit (Yao, 1980) | 5/3 ≈ 1,667 |
| famiglia *Harmonic* (anni '80–2000) | da circa 1,636 fino a circa 1,589 |
| Advanced Harmonic (Balogh e altri, 2018) | ≈ 1,578 |
| **limite inferiore** per ogni algoritmo online (Balogh e altri, 2021) | ≈ 1,543 |

Una curiosità: gli algoritmi che battono First Fit **nel caso peggiore** tendono a fare **peggio nel caso medio**. La garanzia nel caso peggiore non dice tutto.

### Limiti dell'analisi competitiva

- È spesso **troppo pessimistica**: l'avversario è così potente che l'analisi perde di significato. Esempio classico: nel **paging** LRU e FIFO hanno lo stesso rapporto competitivo (\(k\), la dimensione della cache), ma in pratica LRU funziona molto meglio.
- Alternative proposte: **analisi comparativa**, **aumento delle risorse** (*resource augmentation*: l'algoritmo online ha un po' più di risorse dell'ottimo), **avversario diffuso** (*diffuse adversary*: l'input segue una distribuzione, in parte ignota).
- Funzionano bene su problemi specifici, ma nessuna si è affermata come alternativa generale all'analisi competitiva.

!!! tip "Collegamento con l'incertezza"
    Decidere online significa decidere in condizioni di **ignoranza** sul futuro (come nella [pagina 22](22-incertezza.md)). Il rapporto competitivo è un criterio di **caso peggiore relativo**, simile alla robustezza relativa.

---

## Verifica

??? exam "Differenza tra euristica e algoritmo di approssimazione."
    Entrambi rinunciano all'ottimo. L'euristica non dà garanzie: la sua bontà si verifica a posteriori, con esperimenti. L'algoritmo di approssimazione è polinomiale e dà una garanzia a priori: su ogni istanza il rapporto con l'ottimo non supera \(\varepsilon\).

??? exam "Definisci il rapporto di approssimazione e l'algoritmo ε-approssimante."
    \(R_A(I)=\max\{OPT(I)/A(I),\ A(I)/OPT(I)\}\ge1\), valido sia per problemi di minimo sia di massimo. Un algoritmo polinomiale è \(\varepsilon\)-approssimante se \(R_A(I)\le\varepsilon\) per ogni istanza \(I\).

??? exam "Descrivi l'algoritmo 2-approssimante per il vertex cover e dimostra la garanzia."
    Finché restano archi: si sceglie un arco \((u,v)\), si mettono **entrambi** gli estremi in \(C\) e si tolgono tutti gli archi incidenti in \(u\) o \(v\). Gli archi scelti formano un matching \(M\). Ogni copertura deve contenere almeno un estremo di ogni arco di \(M\), quindi \(OPT\ge|M|\). Poiché \(|C|=2|M|\), vale \(|C|\le2\,OPT\).

??? exam "Che cosa sono le classi APX, PTAS e FPTAS?"
    APX: problemi con un algoritmo \(\varepsilon\)-approssimante a \(\varepsilon\) costante (vertex cover, TSP metrico). PTAS: per ogni \(\varepsilon>0\) un algoritmo \((1+\varepsilon)\)-approssimante polinomiale in \(n\) per \(\varepsilon\) fisso. FPTAS: polinomiale anche in \(1/\varepsilon\) (zaino). \(PO\subseteq FPTAS\subseteq PTAS\subseteq APX\subseteq NPO\), inclusioni strette se P ≠ NP.

??? exam "Che cos'è un algoritmo online e come si valuta?"
    Riceve l'input un pezzo alla volta e decide subito, senza conoscere il futuro. Si valuta con l'analisi competitiva: \(A\) è \(c\)-competitivo se \(A(\sigma)\le c\cdot OPT(\sigma)+\alpha\) per ogni sequenza \(\sigma\), dove \(OPT\) è l'ottimo offline che conosce tutta la sequenza. Si pensa a un avversario che sceglie la sequenza peggiore.

??? exam "Risolvi il problema degli sci e calcola il rapporto competitivo."
    Affitto 1 al giorno, acquisto \(B\), giorni \(T\) ignoti. \(OPT=\min\{B,T\}\). La strategia "affitta \(i\) giorni, poi compra" costa \(T\) se \(T\le i\), altrimenti \(i+B\). Con \(i=B-1\): se \(T<B\) costa come l'ottimo, altrimenti \(2B-1\) contro \(B\). Rapporto \(2-1/B\), il migliore tra gli algoritmi deterministici.

??? exam "Next Fit e First Fit: come funzionano e che garanzie hanno?"
    NF tiene aperto un solo contenitore e ne apre uno nuovo quando l'oggetto non entra: \(NF\le2\,OPT-1\), e l'istanza che alterna \(\tfrac12\) e \(\tfrac1{2n}\) mostra che 2 è il valore giusto. FF mette ogni oggetto nel primo contenitore in cui entra: \(FF\le1{,}7\,OPT\). Nessun algoritmo online può scendere sotto circa 1,54.

??? exam "Quali sono i limiti dell'analisi competitiva?"
    È troppo pessimistica, perché l'avversario è molto potente: nel paging LRU e FIFO hanno lo stesso rapporto \(k\), ma LRU in pratica è molto migliore. Alternative: analisi comparativa, aumento delle risorse, avversario diffuso. Nessuna però si è imposta in generale.
