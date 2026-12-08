# 26 · Approssimazione, algoritmi online, prescriptive analytics

!!! warning "Anteprima: da completare dopo le lezioni del 9/12"
    Le lezioni 27 e 28 si tengono **mercoledì 9/12/2026**. Questa pagina è un'**anteprima** con i concetti standard degli argomenti in calendario (approssimazione, algoritmi online, caso dei trapianti d'organo, prescriptive analytics). **Non** è tratta dalle slide della lezione: dopo la lezione va confrontata con gli appunti e integrata. Le parti più sicure per l'esame sono quelle già viste nel corso (garanzie delle euristiche per il TSP, cammino minimo robusto).

*Lezioni 27–28 — mer 9/12/2026 (ore 8 e ore 12, aula N8)*

---

## Algoritmi di approssimazione

Per un problema NP-difficile si rinuncia all'ottimo ma si vuole una **garanzia a priori** sulla qualità.

**Definizione** (minimizzazione): un algoritmo polinomiale \(A\) è **\(\rho\)-approssimato** (\(\rho\ge1\)) se per **ogni** istanza \(I\)
\[
z_A(I)\le\rho\cdot z^*(I)
\]
(per la massimizzazione: \(z_A(I)\ge z^*(I)/\rho\), oppure \(\ge\rho\, z^*\) con \(\rho\le1\)). \(\rho\) è il **rapporto di approssimazione** (caso peggiore).

**Come si dimostra**: quasi sempre con un **lower bound** \(LB\le z^*\) facile da calcolare e una prova che \(z_A\le\rho\cdot LB\).

| Problema | Algoritmo | Garanzia | Idea della prova |
|---|---|---|---|
| TSP metrico | [doppio albero](../euristiche/12-costruttive.md) | 2 | \(c(MST)\le z^*\); il giro euleriano costa \(2c(MST)\); le scorciatoie non aumentano (triangolare) |
| TSP metrico | [Christofides](../euristiche/12-costruttive.md) | 3/2 | \(c(MST)\le z^*\) e matching perfetto sui nodi dispari \(\le z^*/2\) |
| TSP generale | qualsiasi | **nessuna** costante (se P ≠ NP) | un \(\rho\)-approssimato deciderebbe il ciclo hamiltoniano |
| zaino 0-1 | greedy per densità + confronto con l'oggetto più prezioso | 1/2 | il rilassamento continuo \(\ge z^*\) |
| vertex cover | estremi di un **matching massimale** | 2 | ogni copertura contiene almeno un estremo di ogni arco del matching |
| \(P\,\|\,C_{max}\) (macchine identiche) | **list scheduling** (Graham) | \(2-1/m\) | \(LB=\max\{\sum p_j/m,\ \max p_j\}\) |
| \(P\,\|\,C_{max}\) | **LPT** (prima i lavori più lunghi) | \(4/3-1/(3m)\) | |

??? example "List scheduling: perché \(2-1/m\)"
    Ogni lavoro va sulla macchina che si libera per prima. Sia \(j\) l'ultimo lavoro a finire: quando inizia, tutte le macchine sono occupate, quindi inizia al più a \((\sum_h p_h - p_j)/m\). Allora
    \(C_{max}\le \frac{\sum_h p_h}{m}+\left(1-\frac1m\right)p_j\le z^*+\left(1-\frac1m\right)z^*\).

**Schemi di approssimazione**: un **PTAS** dà \((1+\varepsilon)\)-approssimazione per ogni \(\varepsilon>0\) in tempo polinomiale in \(n\) (per \(\varepsilon\) fisso); un **FPTAS** anche polinomiale in \(1/\varepsilon\) (es. lo **zaino**, tramite programmazione dinamica sui profitti arrotondati).

---

## Algoritmi online

Molte decisioni si prendono **senza conoscere il futuro**: l'input arriva **un pezzo alla volta** e ogni decisione è **irrevocabile** (assegnare un lavoro appena arriva, servire una richiesta, comprare o affittare).

**Analisi competitiva**: si confronta l'algoritmo online \(A\) con l'**ottimo offline** \(OPT\) che conosce tutto l'input in anticipo. \(A\) è **\(c\)-competitivo** (minimizzazione) se per ogni sequenza \(\sigma\)
\[
A(\sigma)\le c\cdot OPT(\sigma)\;(+\text{costante})
\]
È un'analisi di **caso peggiore**: si immagina un **avversario** che costruisce l'input più sfavorevole.

??? example "Ski rental (affitto o acquisto)"
    Gli sci si affittano a 1 al giorno o si comprano a \(B\); non si sa quanti giorni si sciarà.
    Strategia: **affittare per \(B-1\) giorni, poi comprare**. Se si scia meno di \(B\) giorni si spende come l'ottimo; altrimenti si spende \((B-1)+B\) contro \(B\) dell'ottimo → rapporto \(2-1/B\): **(2 − 1/B)-competitivo**, ed è il migliore possibile per un algoritmo deterministico.

Altri esempi: il **list scheduling** di Graham è un algoritmo online (assegna ogni lavoro all'arrivo) ed è \((2-1/m)\)-competitivo; nel **paging** (gestione di una cache di \(k\) pagine) LRU e FIFO sono \(k\)-competitivi.
**Collegamento con l'incertezza**: online = decisioni in condizioni di **ignoranza** sul futuro, valutate con un criterio di **caso peggiore relativo** (simile alla robustezza relativa).

---

## Caso reale: un DSS per i trapianti d'organo

Tema tipico: lo **scambio di reni da donatore vivente** (*kidney exchange*). Un paziente ha un donatore disponibile ma **incompatibile**; più coppie incompatibili possono **scambiarsi** i donatori.

- **Grafo** orientato: un nodo per coppia paziente–donatore; arco \(i\to j\) se il donatore di \(i\) è compatibile con il paziente di \(j\) (con un **peso** = qualità/priorità del trapianto).
- Uno scambio è un **ciclo** (2-way, 3-way…): gli interventi di un ciclo vanno fatti **contemporaneamente**, quindi si limita la lunghezza dei cicli a \(L\) (tipicamente 2 o 3). Donatori altruisti avviano **catene**.
- **Formulazione a cicli** (PLI): \(x_c=1\) se si sceglie il ciclo \(c\) (di lunghezza \(\le L\)):
  \[
  \max\sum_c w_c\,x_c\quad\text{s.t.}\quad\sum_{c\ni i}x_c\le1\ \ \forall i,\qquad x_c\in\{0,1\}
  \]
  (ogni coppia in al più un ciclo). Con \(L=2\) è un matching (polinomiale); con \(L\ge3\) è NP-difficile.
- Il DSS supporta il centro trapianti: raccolta dati e compatibilità, ottimizzazione periodica, criteri multipli (numero di trapianti, priorità cliniche, robustezza rispetto ad archi che saltano).

*(Se il caso presentato a lezione è diverso — es. allocazione di organi da donatore deceduto — aggiornare questa sezione.)*

---

## Prescriptive analytics e ottimizzazione

- **Data analytics**: descriptive (cosa è successo) → diagnostic (perché) → **predictive** (cosa succederà, [pag. 24](24-predictive.md)) → **prescriptive** (cosa conviene fare).
- La prescriptive usa **modelli di ottimizzazione, simulazione e regole decisionali** alimentati dalle **previsioni**: "**predict, then optimize**" (si stimano i parametri incerti con il ML e si risolve il modello di ottimizzazione), oppure approcci integrati in cui il modello predittivo è addestrato pensando alla qualità della **decisione** finale.
- Collegamenti nel corso: [DSS model-driven](../decisioni/03-dss.md), [programmazione matematica](../modelli/04-programmazione-matematica.md), [ottimizzazione in condizioni di incertezza](22-incertezza.md) e di [rischio](23-rischio.md), [alberi di classificazione ottimi](25-alberi-ottimi.md) (ottimizzazione al servizio del ML).

---

## Modalità d'esame e tesine

Le regole su **tesine teoriche** e **implementative** vengono presentate nella lezione 28: vedi la pagina [Tesine](../../esame/tesine.md) e aggiornala dopo la lezione.

---

## Verifica (provvisoria)

??? exam "Che cos'è un algoritmo ρ-approssimato? Fai degli esempi visti nel corso."
    Un algoritmo polinomiale che su ogni istanza restituisce una soluzione di valore al più ρ volte l'ottimo (per la minimizzazione). Esempi: doppio albero (2) e Christofides (3/2) per il TSP metrico; list scheduling (2 − 1/m) per P||Cmax; greedy modificato per lo zaino (1/2). Per il TSP generale nessuna garanzia costante se P ≠ NP.

??? exam "Che cos'è un algoritmo online e come si valuta?"
    Un algoritmo che riceve l'input un pezzo alla volta e prende decisioni irrevocabili senza conoscere il futuro. Si valuta con il rapporto competitivo: il caso peggiore del rapporto tra il suo costo e quello dell'ottimo offline. Esempio: ski rental, 2 − 1/B.

??? exam "Che cosa si intende per prescriptive analytics?"
    La fase dell'analytics che, a partire da dati e previsioni, suggerisce le decisioni migliori tramite modelli di ottimizzazione, simulazione o regole, tipicamente integrati in un DSS.
