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

**Descriptive** (cosa è successo) → **diagnostic** (perché) → **predictive** (cosa succederà) → **prescriptive** (cosa conviene fare): il valore per l'azienda cresce, così come la difficoltà.

**Predictive analytics**: area della statistica (e non solo: machine learning, deep learning, data mining) che estrae informazioni dai dati per prevedere tendenze ed eventi futuri.

- apprende dai **casi passati con esito noto** le relazioni tra variabili → applica il modello ai **casi nuovi con esito ignoto**;
- rispetto al *forecasting* classico lavora a **grana fine**;
- l'accuratezza dipende dalla **qualità dei dati** e delle ipotesi.

**Perché oggi**: più dati (sensori, transazioni, log, immagini; strumenti come Hadoop e Spark) e più concorrenza (prevedere prima degli altri; es. **manutenzione predittiva** offerta da chi produce macchinari).

**Esempi**: **churn analysis** (quali clienti passeranno alla concorrenza → offerte mirate), **rilevazione di anomalie** (frodi con carte di credito, assicurative), **cross/up-selling** (quali clienti compreranno un prodotto).

??? example "Esempio guida: churn di un operatore telefonico"
    | Cliente | A | B | C | D | E |
    |---|---|---|---|---|---|
    | mesi di contratto | 30 | 5 | 22 | 9 | 3 |
    | reclami (ultimi 6 mesi) | 1 | 4 | 0 | 2 | 1 |
    | spesa mensile (€) | 50 | 25 | 55 | 35 | 30 |
    | abbandona? | no | **sì** | no | **sì** | **?** |

    A–D sono clienti passati (esito noto); E è nuovo: vogliamo prevedere se abbandonerà. Nella realtà si usano decine di attributi per cliente.

---

## CRISP-DM

**CR**oss **I**ndustry **S**tandard **P**rocess for **D**ata **M**ining: modello di processo proposto a fine anni '90 da un consorzio di aziende, oggi il riferimento più diffuso. È **iterativo**: dai risultati si torna spesso alle fasi precedenti.

```mermaid
flowchart LR
  BU[1. Business<br/>Understanding] <--> DU[2. Data<br/>Understanding]
  DU --> DP[3. Data<br/>Preparation]
  DP <--> MO[4. Modeling]
  MO --> EV[5. Evaluation]
  EV --> DE[6. Deployment]
  EV -.-> BU
```

| Fase | Contenuto | Nell'esempio del churn |
|---|---|---|
| **1. Business understanding** | l'obiettivo è risolvere un **problema aziendale**, non costruire un modello: obiettivi, requisiti, risorse, vincoli, rischi, **criteri di successo** | ridurre gli abbandoni di una certa % con un budget fisso per le offerte |
| **2. Data understanding** | fonti, tipi di dati, esplorazione (distribuzioni, correlazioni), **qualità** (mancanti, errori) | anagrafica, contratti, fatture, chiamate all'assistenza, storico degli abbandoni |
| **3. Data preparation** | pulizia, integrazione, riduzione, trasformazione; di solito la fase **più lunga** | unire le tabelle per cliente, contare i reclami, gestire le fatture mancanti |
| **4. Modeling** | scegliere e addestrare tecniche (alberi, regressione, SVM, reti neurali…), regolare i parametri, confrontare | albero di classificazione e altri modelli |
| **5. Evaluation** | prestazioni su dati **mai visti**, niente over/underfitting, obiettivi di business raggiunti? | trova davvero chi abbandona? quanti fedeli segnala per errore? |
| **6. Deployment** | integrazione nei processi, **monitoraggio** (i dati cambiano), manutenzione (riaddestramento), documentazione | ogni mese si stima il rischio di ogni cliente; **chi contattare con budget limitato è già un problema di ottimizzazione** |

**Perché usarlo**: standardizzazione, riduzione del rischio, allineamento con il business, flessibilità, linguaggio comune analisti–manager, documentazione.

---

## Machine learning: l'essenziale

Costruisce un modello **da esempi** (descritti da **attributi**) invece che da regole scritte a mano.

- **Supervisionato**: ogni esempio ha un'**etichetta** nota da imparare a prevedere.
- **Non supervisionato**: niente etichette; si cercano gruppi o strutture.
- **Classificazione**: output = **classe** (abbandona sì/no, specie di un fiore). **Regressione**: output = **numero reale** (minuti per evadere un ordine, vendite del prossimo mese).

### Il problema di classificazione

Training set \(D=\{(x_i,y_i): i=1,\dots,n\}\), con \(x_i\in\mathbb R^p\) (valori dei \(p\) attributi) e \(y_i\in\mathcal Y\) (insieme finito di classi). Si cerca \(f:\mathbb R^p\to\mathcal Y\) che approssimi la relazione tra \(x\) e \(y\). Binaria se \(\mathcal Y=\{-1,+1\}\), altrimenti multiclasse.
Nell'esempio: \(x_B=(5,4,25)\), \(y_B=+1\) (abbandona).

Due fasi: **training** (si costruisce il modello sul training set) e **test** (si stima l'accuratezza su istanze non usate); se va bene, si usa su istanze nuove.

Tecniche: alberi di decisione e random forest, **Support Vector Machines**, reti neurali, metodi a regole, Naive Bayes…

---

## Alberi di classificazione

Struttura simile a un flow-chart:

- **nodo interno**: test su un attributo (es. "mesi < 15?");
- **ramo**: esito del test;
- **foglia**: classe (o distribuzione di probabilità delle classi).

Per classificare un nuovo dato si parte dalla radice e si seguono i test fino a una foglia. Ogni cammino radice–foglia è una regola **"se… allora…"**: il percorso è anche la **spiegazione** della decisione → alberi **interpretabili**.

??? example "Un albero per l'esempio"
    Radice: "mesi di contratto < 15?" → sì: **abbandona**; no: **resta**. Classifica correttamente A–D. Il cliente E (3 mesi) va a sinistra → **abbandona**.

### CART (Breiman, Friedman, Olshen, Stone, 1984)

Costruisce l'albero **dall'alto, un nodo alla volta**:

1. considera tutte le domande "attributo < soglia?";
2. per ognuna divide i dati in due gruppi e misura quanto sono **mescolati**;
3. sceglie la domanda che dà i gruppi più **puri**;
4. ripete su ciascun gruppo;
5. si ferma quando i gruppi sono puri o troppo piccoli.

**Indice di Gini** di un gruppo: \(G=1-\sum_k p_k^2\) (0 se puro, 0.5 se metà e metà con due classi); una divisione si valuta con la media dei Gini dei due gruppi pesata per le numerosità.

??? example "CART sull'esempio"
    Clienti ordinati per mesi: B (5, sì), D (9, sì), C (22, no), A (30, no).

    - "mesi < 15?": {B, D} e {A, C} → entrambi **puri**, Gini pesato 0, 0 errori.
    - "mesi < 25?": {B, D, C} (2 sì, 1 no) → \(G=1-(2/3)^2-(1/3)^2=4/9\); {A} puro → Gini pesato \(\frac34\cdot\frac49=\frac13\), 1 errore.

    CART sceglie "mesi < 15?".

!!! warning "CART è greedy"
    Sceglie la domanda migliore **per il nodo corrente** e non torna indietro: una domanda che separa bene ora può costringere a un albero peggiore più in basso (come il nearest neighbour nel TSP). Per evitare alberi troppo grandi si fa **potatura** (*pruning*). Trovare l'albero ottimo è **NP-hard**.

---

## Valutare un classificatore

**Overfitting**: modello troppo complesso che impara anche il **rumore** (pochi errori sul training, molti su dati nuovi). **Underfitting**: modello troppo semplice, sbaglia anche sul training.

Un modello **non si valuta sui dati con cui è stato costruito**:

- **training/test split** (es. 70/30), a volte con un **validation set** per scegliere i parametri;
- **k-fold cross validation**: \(k\) parti, a turno una fa da test e le altre da training; si fa la media.

**Matrice di confusione** (binaria; positivo = l'evento da scoprire):

| | positivo reale | negativo reale |
|---|---|---|
| **previsto positivo** | VP (veri positivi) | FP (falsi positivi) |
| **previsto negativo** | FN (falsi negativi) | VN (veri negativi) |

- **Accuratezza** \(=(VP+VN)/\text{totale}\);
- **TPR** (sensibilità, *recall*) \(=VP/(VP+FN)\): quanti positivi reali trova;
- **TNR** (specificità) \(=VN/(VN+FP)\): quanti negativi reali riconosce.

??? example "Quando l'accuratezza inganna"
    Test set: 2000 clienti, 200 abbandonano. Il modello: VP = 140, FN = 60, FP = 100, VN = 1700.
    Accuratezza = (140 + 1700)/2000 = **92%**; ma un modello che risponde sempre "resta" ottiene **90%** senza trovare nessun abbandono!
    TPR = 140/200 = **70%**, TNR = 1700/1800 ≈ **94%**. Con classi sbilanciate servono TPR e TNR.

---

## Dalla previsione all'ottimizzazione

Costruire un classificatore è un problema di ottimizzazione:

\[
\min_{f\in\mathcal F}\ \text{errori}(f)+\lambda\cdot\text{complessità}(f)
\]

- \(\mathcal F\): modelli ammessi (es. alberi di profondità ≤ \(D\));
- errori: istanze del training set classificate male;
- complessità: penalità contro l'overfitting (per un albero: numero di split);
- \(\lambda\ge0\): più è grande, più il modello è semplice.

**Bertsimas e Dunn (2017)**: l'albero si costruisce con un modello di **ottimizzazione intera mista**, scegliendo **tutti gli split insieme** → [alberi di classificazione ottimi](25-alberi-ottimi.md).

---

## Verifica

??? exam "Che cos'è la predictive analytics e come si colloca rispetto a descriptive e prescriptive?"
    Estrae dai dati storici relazioni tra variabili per prevedere eventi futuri su casi nuovi (a grana fine). Viene dopo descriptive/diagnostic e prima della prescriptive, che usa le previsioni per decidere (spesso con ottimizzazione).

??? exam "Descrivi le sei fasi di CRISP-DM."
    Business understanding (obiettivi e criteri di successo di business), data understanding (fonti, esplorazione, qualità), data preparation (pulizia, integrazione, riduzione, trasformazione), modeling (scelta e addestramento dei modelli), evaluation (prestazioni su dati nuovi e obiettivi di business), deployment (integrazione, monitoraggio, manutenzione). Processo iterativo.

??? exam "Come funziona CART e perché non trova l'albero ottimo?"
    Costruisce l'albero top-down scegliendo a ogni nodo lo split che massimizza la purezza (minimo indice di Gini), poi ricorsivamente sui figli, con potatura finale. È greedy: non riconsidera le scelte fatte e uno split localmente buono può portare a un albero globalmente peggiore. Trovare l'albero ottimo è NP-hard.

??? exam "Come si valuta un classificatore? Perché l'accuratezza può non bastare?"
    Su dati non usati per l'addestramento (test set, cross validation), con la matrice di confusione e le metriche accuratezza, TPR, TNR. Con classi sbilanciate un classificatore banale che predice sempre la classe maggioritaria ha accuratezza alta ma TPR nullo.

??? exam "Che cosa sono overfitting e underfitting?"
    Overfitting: il modello è troppo complesso e si adatta anche al rumore del training set, generalizzando male. Underfitting: è troppo semplice e sbaglia anche sul training set. Si controllano con test set, cross validation e penalità sulla complessità.
