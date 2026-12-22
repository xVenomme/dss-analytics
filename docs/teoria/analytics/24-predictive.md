# 24 · Cenni di predictive analytics

!!! abstract "In breve"
    - **Predictive analytics** = imparo dai dati storici il legame tra variabili esplicative e variabile da prevedere, poi lo applico a casi nuovi (a grana fine: una previsione per ogni cliente, prodotto, transazione).
    - Un progetto si organizza con **CRISP-DM**: 6 fasi che si ripetono (business understanding, data understanding, data preparation, modeling, evaluation, deployment).
    - Nel modeling uso il **machine learning**: **classificazione** (output = classe) o **regressione** (output = numero).
    - **Alberi di classificazione**: facili da leggere; **CART** li costruisce in modo **greedy** (indice di **Gini**).
    - Valutazione su un **test set** (o k-fold cross validation) con **matrice di confusione**, accuratezza, TPR, TNR. Occhio a **overfitting/underfitting**.
    - Costruire un classificatore è un **problema di ottimizzazione** → [alberi ottimi](25-alberi-ottimi.md).

*Lezione 25 — mar 1/12/2026*

---

## Dove si colloca

I gradini dell'analytics, dal più facile al più utile:

**Descriptive** (cosa è successo) → **diagnostic** (perché) → **predictive** (cosa succederà) → **prescriptive** (cosa mi conviene fare).
Salendo cresce il valore per l'azienda, ma anche la difficoltà.

**Predictive analytics** = area della statistica (e non solo: machine learning, deep learning, data mining) che tira fuori dai dati informazioni per prevedere tendenze ed eventi futuri.

- impara dai **casi passati con esito noto** le relazioni tra variabili → applica il modello ai **casi nuovi con esito ignoto**;
- rispetto al *forecasting* classico lavora a **grana fine** (un cliente, un prodotto, una transazione alla volta);
- quanto è precisa dipende dalla **qualità dei dati** e delle ipotesi.

**Perché adesso**:

- più dati (sensori, transazioni, log, immagini; strumenti come Hadoop e Spark);
- più concorrenza: chi prevede prima vince (es. **manutenzione predittiva** offerta da chi produce i macchinari).

**Esempi tipici**:

- **churn analysis**: quali clienti passeranno alla concorrenza → offerte mirate;
- **rilevazione di anomalie**: frodi con carte di credito, frodi assicurative;
- **cross/up-selling**: quali clienti compreranno un certo prodotto.

??? example "Esempio guida: churn di un operatore telefonico (esempio mio)"
    | Cliente | A | B | C | D | E |
    |---|---|---|---|---|---|
    | mesi di contratto | 30 | 5 | 22 | 9 | 3 |
    | reclami (ultimi 6 mesi) | 1 | 4 | 0 | 2 | 1 |
    | spesa mensile (€) | 50 | 25 | 55 | 35 | 30 |
    | abbandona? | no | **sì** | no | **sì** | **?** |

    A–D sono clienti passati (esito noto); E è nuovo e voglio prevedere se se ne andrà. Nella realtà ogni cliente ha decine di attributi.

---

## CRISP-DM

**CR**oss **I**ndustry **S**tandard **P**rocess for **D**ata **M**ining = modello di processo proposto a fine anni '90 da un consorzio di aziende; oggi è il riferimento più usato.
Occhio: è **iterativo**, dai risultati si torna spesso indietro.

```mermaid
flowchart LR
  BU[1. Business<br/>Understanding] <--> DU[2. Data<br/>Understanding]
  DU --> DP[3. Data<br/>Preparation]
  DP <--> MO[4. Modeling]
  MO --> EV[5. Evaluation]
  EV --> DE[6. Deployment]
  EV -.-> BU
```

| Fase | Cosa si fa | Nell'esempio del churn |
|---|---|---|
| **1. Business understanding** | lo scopo è risolvere un **problema aziendale**, non fare un modello: obiettivi, requisiti, risorse, vincoli, rischi, **criteri di successo** | ridurre gli abbandoni di una certa % con un budget fisso per le offerte |
| **2. Data understanding** | fonti, tipi di dati, esplorazione (distribuzioni, correlazioni), **qualità** (dati mancanti, errori) | anagrafica, contratti, fatture, chiamate all'assistenza, storico degli abbandoni |
| **3. Data preparation** | pulizia, integrazione, riduzione, trasformazione; di solito è la fase **più lunga** | unire le tabelle per cliente, contare i reclami, gestire le fatture mancanti |
| **4. Modeling** | scegliere e addestrare le tecniche (alberi, regressione, SVM, reti neurali…), regolare i parametri, confrontare | albero di classificazione e altri modelli |
| **5. Evaluation** | prestazioni su dati **mai visti**, niente over/underfitting, obiettivi di business raggiunti? | trova davvero chi se ne va? quanti clienti fedeli segnala per sbaglio? |
| **6. Deployment** | metterlo nei processi, **monitorarlo** (i dati cambiano), manutenzione (riaddestrare), documentazione | ogni mese stimo il rischio di ogni cliente; **chi contattare con un budget limitato è già un problema di ottimizzazione** |

**Perché usarlo**: standardizza, riduce il rischio, tiene il lavoro allineato al business, è flessibile, dà un linguaggio comune ad analisti e manager, obbliga a documentare.

---

## Machine learning: l'essenziale

Machine learning = costruisco un modello **a partire da esempi** (descritti da **attributi**) invece che da regole scritte a mano.

- **Supervisionato**: ogni esempio ha un'**etichetta** nota, che il modello deve imparare a prevedere.
- **Non supervisionato**: niente etichette; cerco gruppi o strutture nei dati.
- **Classificazione**: output = **classe** (abbandona sì/no, specie di un fiore).
- **Regressione**: output = **numero reale** (minuti per evadere un ordine, vendite del mese prossimo).

### Il problema di classificazione

- **Training set** \(D=\{(x_i,y_i): i=1,\dots,n\}\), con \(x_i\in\mathbb R^p\) = valori dei \(p\) attributi e \(y_i\in\mathcal Y\) = classe (insieme finito).
- Cerco una funzione \(f:\mathbb R^p\to\mathcal Y\) che approssimi il legame tra \(x\) e \(y\).
- **Binaria** se \(\mathcal Y=\{-1,+1\}\), altrimenti **multiclasse**.

Nell'esempio: \(x_B=(5,4,25)\), \(y_B=+1\) (abbandona).

Due fasi:

1. **training**: costruisco il modello sul training set;
2. **test**: stimo quanto è preciso su istanze che non ho usato. Se va bene, lo uso sui casi nuovi.

Tecniche: alberi di decisione e random forest, **Support Vector Machines**, reti neurali, metodi a regole, Naive Bayes…

---

## Alberi di classificazione

Somigliano a un diagramma di flusso:

- **nodo interno** = un test su un attributo (es. "mesi < 15?");
- **ramo** = l'esito del test;
- **foglia** = la classe (o la probabilità di ogni classe).

Per classificare un dato nuovo parto dalla radice e seguo i test fino a una foglia.
Ogni cammino radice–foglia è una regola **"se… allora…"** → il percorso è anche la **spiegazione** della decisione → gli alberi sono **interpretabili**.

??? example "Un albero per l'esempio"
    Radice: "mesi di contratto < 15?" → sì: **abbandona**; no: **resta**. Classifica bene A–D. Il cliente E (3 mesi) va a sinistra → **abbandona**.

### CART (Breiman, Friedman, Olshen, Stone, 1984)

Costruisce l'albero **dall'alto, un nodo alla volta**:

1. prova tutte le domande "attributo < soglia?";
2. per ognuna divide i dati in due gruppi e misura quanto sono **mescolati**;
3. sceglie la domanda che dà i gruppi più **puri**;
4. ripete su ognuno dei due gruppi;
5. si ferma quando i gruppi sono puri o troppo piccoli.

**Indice di Gini** di un gruppo:

\[
G=1-\sum_k p_k^2
\]

(\(p_k\) = frazione del gruppo nella classe \(k\)). Vale 0 se il gruppo è puro, 0.5 se è metà e metà con due classi. Una divisione la valuto con la media dei Gini dei due gruppi, pesata per quanti elementi hanno.

--8<-- "fig/cart.svg"

??? example "CART sull'esempio"
    Clienti in ordine di mesi: B (5, sì), D (9, sì), C (22, no), A (30, no).

    - "mesi < 15?": {B, D} e {A, C} → tutti e due **puri**, Gini pesato 0, 0 errori.
    - "mesi < 25?": {B, D, C} (2 sì, 1 no) → \(G=1-(2/3)^2-(1/3)^2=4/9\); {A} puro → Gini pesato \(\frac34\cdot\frac49=\frac13\), 1 errore.

    CART sceglie "mesi < 15?".

!!! warning "CART è greedy"
    Sceglie la domanda migliore **per il nodo in cui si trova** e non torna mai indietro. Una domanda che separa bene adesso può costringere a un albero peggiore più in basso (come il nearest neighbour nel TSP).
    Per evitare alberi troppo grandi si fa **potatura** (*pruning*). Trovare l'albero ottimo è **NP-hard**.

---

## Valutare un classificatore

- **Overfitting** = modello troppo complesso, impara anche il **rumore**: pochi errori sul training, tanti su dati nuovi.
- **Underfitting** = modello troppo semplice: sbaglia già sul training.

--8<-- "fig/overfitting.svg"

Regola d'oro: un modello **non si valuta sui dati con cui l'ho costruito**.

- **training/test split** (es. 70/30), a volte con un **validation set** per scegliere i parametri;
- **k-fold cross validation**: divido i dati in \(k\) parti; a turno una fa da test e le altre da training; faccio la media.

**Matrice di confusione** (caso binario; positivo = l'evento che voglio scoprire):

| | positivo reale | negativo reale |
|---|---|---|
| **previsto positivo** | VP (veri positivi) | FP (falsi positivi) |
| **previsto negativo** | FN (falsi negativi) | VN (veri negativi) |

- **Accuratezza** \(=(VP+VN)/\text{totale}\);
- **TPR** (sensibilità, *recall*) \(=VP/(VP+FN)\) → quanti positivi veri trova;
- **TNR** (specificità) \(=VN/(VN+FP)\) → quanti negativi veri riconosce.

??? example "Quando l'accuratezza inganna"
    Test set: 2000 clienti, 200 se ne vanno. Il modello: VP = 140, FN = 60, FP = 100, VN = 1700.

    - Accuratezza = (140 + 1700)/2000 = **92%**. Sembra ottimo… ma un modello che risponde sempre "resta" fa **90%** senza trovare nessun abbandono!
    - TPR = 140/200 = **70%**, TNR = 1700/1800 ≈ **94%**.

    Da ricordare: con classi sbilanciate servono TPR e TNR, non solo l'accuratezza.

---

## Dalla previsione all'ottimizzazione

Costruire un classificatore è un problema di ottimizzazione:

\[
\min_{f\in\mathcal F}\ \text{errori}(f)+\lambda\cdot\text{complessità}(f)
\]

- \(\mathcal F\): i modelli che ammetto (es. alberi di profondità ≤ \(D\));
- errori: istanze del training set classificate male;
- complessità: penalità contro l'overfitting (per un albero: numero di split);
- \(\lambda\ge0\): più è grande, più il modello viene semplice.

**Bertsimas e Dunn (2017)**: costruiscono l'albero con un modello di **ottimizzazione intera mista**, scegliendo **tutti gli split insieme** → [alberi di classificazione ottimi](25-alberi-ottimi.md).

---

## Verifica

??? exam "Che cos'è la predictive analytics e come si colloca rispetto a descriptive e prescriptive?"
    Impara dai dati storici le relazioni tra variabili per prevedere eventi futuri sui casi nuovi (a grana fine). Viene dopo descriptive/diagnostic e prima della prescriptive, che usa le previsioni per decidere (spesso con l'ottimizzazione).

??? exam "Descrivi le sei fasi di CRISP-DM."
    Business understanding (obiettivi e criteri di successo di business), data understanding (fonti, esplorazione, qualità), data preparation (pulizia, integrazione, riduzione, trasformazione), modeling (scelta e addestramento dei modelli), evaluation (prestazioni su dati nuovi e obiettivi di business), deployment (messa in uso, monitoraggio, manutenzione). È un processo iterativo.

??? exam "Come funziona CART e perché non trova l'albero ottimo?"
    Costruisce l'albero dall'alto: a ogni nodo sceglie lo split che rende i gruppi più puri (minimo indice di Gini), poi ripete sui figli, e alla fine pota. È greedy: non riconsidera le scelte fatte, e uno split buono localmente può portare a un albero peggiore nel complesso. Trovare l'albero ottimo è NP-hard.

??? exam "Come si valuta un classificatore? Perché l'accuratezza può non bastare?"
    Su dati non usati per l'addestramento (test set, cross validation), con la matrice di confusione e le misure accuratezza, TPR, TNR. Con classi sbilanciate un classificatore banale che dice sempre la classe più frequente ha accuratezza alta ma TPR zero.

??? exam "Che cosa sono overfitting e underfitting?"
    Overfitting: modello troppo complesso che si adatta anche al rumore del training set e generalizza male. Underfitting: modello troppo semplice che sbaglia anche sul training set. Si tengono sotto controllo con test set, cross validation e penalità sulla complessità.
