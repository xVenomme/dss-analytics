# 27 · Caso reale: il processo di donazione degli organi

!!! abstract "In breve"
    Un caso che attraversa **tutte e tre le analytics** e finisce in un **DSS**. Obiettivo: gestire il **processo donativo** (dall'identificazione del potenziale donatore al prelievo) nel modo più efficiente ed efficace, per **aumentare gli organi utilizzabili**.

    - **Descriptive**: si modella il processo (diagrammi di flusso, UML, EPC), si studiano statisticamente le **durate** delle attività e con una **simulazione Monte Carlo** si stimano la durata complessiva e i **percorsi critici**.
    - **Predictive**: modelli di **machine learning** stimano la probabilità che i **familiari diano il consenso** quando il potenziale donatore non si era espresso in vita.
    - **Prescriptive**: (1) **ottimizzazione basata su simulazione** per scegliere *quando* fare gli esami rispetto al consenso (compromesso **tempo–costo**, analisi di **dominanza**); (2) **scheduling con fallimenti** (PSUF): un **MILP** minimizza il **costo atteso** rispettando una scadenza, poi **VaR/CVaR** della durata danno una **frontiera di Pareto costo–rischio**.

*Lezione 27 — mer 9/12/2026 (ore 8). Caso di studio del Centro Regionale Trapianti del Lazio.*

!!! note "Nota"
    Questa pagina riassume il **metodo** del caso di studio con parole mie. Non riporta i dati del caso: gli esempi numerici sono **inventati** per far capire il ragionamento.

---

## Il contesto

Il **trapianto** sostituisce un organo malato del **ricevente** con uno sano di un **donatore**, dopo una valutazione di **compatibilità**. Cura molte patologie senza alternative, ma è una terapia "vittima del proprio successo": **gli organi disponibili non bastano** a coprire la domanda. Per questo conviene studiare il processo che porta al trapianto e capire dove si perdono organi o tempo.

**Tipi di donatore**

- **vivente**: dona volontariamente, di solito a un familiare (es. un rene);
- **deceduto**: a **cuore battente** (morte encefalica, DBD) oppure a **cuore fermo** (DCD). Il caso riguarda i donatori a cuore battente.

**La dichiarazione di volontà**

| Sistema | Regola | Paesi |
|---|---|---|
| **opt-in** | si dona solo se c'è un consenso esplicito | Italia, Germania |
| **opt-out** | "silenzio-assenso": si è donatori se non ci si è opposti | Spagna, Paesi Bassi |

In Italia la volontà si può registrare in Comune (alla carta d'identità), all'ASL, con un'associazione di donatori, con un tesserino o anche su un foglio firmato e datato. Per ogni potenziale donatore si consulta il **Sistema Informativo Trapianti**:

- **opposizione** espressa in vita → il processo non parte;
- **consenso** espresso in vita → il processo parte;
- **nessuna volontà espressa** → decidono i **familiari aventi diritto** (coniuge o convivente; in mancanza figli maggiorenni, poi genitori). È qui che entra la **predizione del consenso**;
- nessun avente diritto → si procede come donatore.

**L'organizzazione** è su tre livelli: centro **nazionale**, centri **regionali**, coordinamenti **ospedalieri**.

**Perché è un problema di decisione difficile**

- **incertezza** elevata: idoneità del donatore e consenso non sono noti in anticipo;
- **molte attività e molti attori** che devono coordinarsi (esami clinici, valutazioni, allocazione degli organi, sale operatorie);
- ogni attività ha un **tempo** e un **costo**; il tempo conta molto, perché influisce sulla **qualità dell'organo**;
- **vincoli di legge**, come il periodo di osservazione per accertare la morte encefalica.

Il progetto segue i [7 passi del processo decisionale](../decisioni/02-processo-decisionale.md#i-7-passi-del-processo-decisionale) e applica in sequenza le tre analytics.

```mermaid
flowchart LR
  D["<b>Descriptive</b><br/>modellazione del processo<br/>statistica delle durate<br/>Monte Carlo, percorsi critici"] --> P["<b>Predictive</b><br/>probabilità del consenso<br/>(machine learning)"]
  P --> X["<b>Prescriptive</b><br/>politiche di gestione (simulazione)<br/>scheduling con fallimenti (MILP + VaR/CVaR)"]
  X --> S["<b>DSS</b><br/>per il centro trapianti"]
```

---

## 1. Descriptive analytics

### Modellare il processo

Si individuano **tutte le attività** (esami per valutare il potenziale donatore, verifiche di compatibilità, consenso, definizione del livello di rischio, allocazione, prelievo…) e le loro **precedenze**. Strumenti di modellazione dei processi:

- **diagrammi di flusso**;
- **diagrammi UML** (diagrammi di attività);
- **EPC** (*Event-driven Process Chain*), tipici del *Business Process Modeling*: alternano **eventi** e **funzioni** collegati da connettori logici (AND, OR, XOR).

Gli esami vengono raggruppati in blocchi, così il diagramma resta leggibile anche in versione "condensata".

### Analisi statistica delle durate

Con i dati storici dei casi di donazione andati a buon fine si calcolano, per ogni attività, **minimo, massimo, media, deviazione standard** e la **distribuzione** delle durate (istogrammi).

- Per stimare una distribuzione continua dai dati si può usare la **stima kernel della densità** (kernel gaussiano): si mette una piccola "campana" su ogni osservazione e si sommano.
- Il tempo di acquisizione del **consenso** si è rivelato **multimodale** (più "picchi"): con il **clustering** si separano gruppi di casi con comportamento diverso (consenso rapido, tipico, molto lungo).

### Simulazione Monte Carlo e percorsi critici

Le durate sono **aleatorie**, quindi la durata complessiva del processo non si ottiene sommando le medie. Si usa la **simulazione Monte Carlo**:

1. si estrae a caso una durata per ogni attività, dalla sua distribuzione;
2. si calcola la durata del processo come **cammino più lungo** nella rete delle precedenze (come nel metodo del percorso critico, CPM);
3. si annota quale percorso è risultato **critico**;
4. si ripete migliaia di volte.

Si ottengono la **durata media** del processo (dell'ordine di un giorno) e la **frequenza** con cui ogni percorso è critico. Le attività che compaiono nei percorsi critici più frequenti sono quelle su cui conviene intervenire; tra queste c'è l'**acquisizione del consenso**.

??? example "Perché non basta usare le durate medie (numeri inventati)"
    Due rami in parallelo, poi il prelievo:

    - ramo 1: **consenso** (1, 3 o 9 ore con probabilità 0,3 / 0,5 / 0,2) e poi **tipizzazione** (4 ore);
    - ramo 2: **esami** (6 ore).

    Durata fino al prelievo \(=\max(\text{consenso}+4,\ 6)\).

    | Consenso | Probabilità | Ramo 1 | Ramo 2 | Durata | Ramo critico |
    |---|---|---|---|---|---|
    | 1 h | 0,3 | 5 | 6 | 6 | esami |
    | 3 h | 0,5 | 7 | 6 | 7 | consenso |
    | 9 h | 0,2 | 13 | 6 | 13 | consenso |

    - Durata attesa: \(0{,}3\cdot6+0{,}5\cdot7+0{,}2\cdot13=7{,}9\) ore.
    - Con le **medie** (consenso medio 3,6 h) si otterrebbe \(\max(7{,}6;\ 6)=7{,}6\) ore: una **sottostima**, perché \(E[\max]\ge\max(E)\).
    - Il ramo del consenso è critico con probabilità \(0{,}5+0{,}2=0{,}7\).

---

## 2. Predictive analytics: prevedere il consenso

**Problema**: il potenziale donatore non ha espresso la sua volontà in vita (si dice **astenuto**) e la decisione spetta ai familiari. Si vuole stimare **presto** la probabilità che diano il consenso, per ridurre tempi e costi del processo.

**Dati** (dal database del centro regionale e dal Sistema Informativo Trapianti): informazioni anagrafiche del potenziale donatore e dei familiari (genere, età, luogo di nascita e di residenza, nazionalità, causa del decesso, grado di parentela…).

**Preparazione dei dati** (le fasi di [CRISP-DM](24-predictive.md)):

- **pulizia**: si eliminano attributi inutili o ridondanti e se ne creano di nuovi (es. "grandezza della città di residenza", "area geografica di nascita");
- gestione dei **valori mancanti**, che sono frequenti soprattutto per i dati sui familiari;
- **riduzione** da molte decine di attributi grezzi a un insieme più piccolo e significativo;
- analisi su **sottoinsiemi** di donatori (tutti gli astenuti, europei, italiani, stranieri, casi con informazioni sui familiari).

**Che tipo di risposta si vuole**

- **classificazione**: ogni caso viene etichettato come *consenso* o *opposizione*;
- **previsione probabilistica**: il modello dà la **probabilità** del consenso. Per un DSS è spesso più utile, perché si può usare direttamente nelle decisioni successive.

**Tecniche** confrontate per **accuratezza** e con la **matrice di confusione** ([pagina 24](24-predictive.md)):

| Tecnica | Idea |
|---|---|
| **alberi di classificazione** | regole if-then interpretabili ([pagina 24](24-predictive.md), [25](25-alberi-ottimi.md)) |
| **regressione logistica** | probabilità = funzione sigmoide di una combinazione lineare degli attributi |
| **AdaBoost** | tanti classificatori deboli (es. alberi molto piccoli) addestrati in sequenza, dando più peso agli esempi sbagliati; voto pesato finale |
| **reti neurali** | strati di neuroni artificiali che apprendono relazioni non lineari |

Risultati qualitativi: i metodi di **ensemble** e le **reti neurali** danno le accuratezze migliori, e **aggiungere le informazioni sui familiari migliora tutti i modelli**. Si individuano anche gli **attributi più significativi** (ad esempio l'ospedale di provenienza, l'età e il genere del donatore, la causa del decesso, la regione di residenza).

!!! tip "Collegamento con la parte prescrittiva"
    La probabilità di consenso stimata è proprio il genere di parametro che serve ai modelli di ottimizzazione: è la "probabilità di successo" dell'attività *consenso* nello scheduling con fallimenti qui sotto.

---

## 3. Prescriptive analytics

### Il dilemma: esami prima o dopo il consenso?

- Se il consenso arriva tardi e gli esami lo **aspettano**, il processo si **allunga**.
- Se gli esami (soprattutto quelli **costosi**) si fanno **prima** del consenso, il processo è più **rapido**, ma se poi il consenso viene **negato** quei costi sono **sprecati**.

Serve quindi un **compromesso tempo–costo**.

### Fase 1 — Ottimizzazione basata su simulazione

- Una **politica di gestione** è un insieme di **vincoli di precedenza** tra gli esami e il consenso: ogni esame può partire **prima** o **dopo** il consenso.
- Per ogni politica si fanno **molte simulazioni Monte Carlo** del processo (*what-if analysis*) e si misurano due indicatori: **durata media** e **costo sprecato se il consenso è negato**.
- Si confrontano le politiche con un'**analisi di dominanza**: una politica è **dominata** se un'altra è migliore o uguale su entrambi gli indicatori e strettamente migliore su almeno uno. Le politiche **non dominate** formano la **frontiera di Pareto**. Per ognuna si individuano anche le attività critiche.
- **Risultato qualitativo**: anticipare gli esami riduce la durata ma aumenta il costo in caso di diniego; ritardarli riduce il costo ma allunga il processo. La gestione attuale del centro sta in mezzo. La scelta finale spetta al decisore, che vede il compromesso in modo esplicito.

### Fase 2 — Scheduling con fallimenti irreversibili (PSUF)

**Problema** (*Project Scheduling with Unrecoverable Failures*), un caso particolare dei problemi di scheduling stocastico, vicino ai **problemi di sequential testing**:

- una rete di **attività** con precedenze e una **scadenza** \(T\);
- ogni attività \(i\) ha **durata** \(p_i\), **costo** \(c_i\) e **probabilità di successo** \(\pi_i\);
- se un'attività **fallisce**, il progetto si **interrompe subito** e si pagano i costi di tutte le attività **già iniziate**;
- si cerca una schedulazione che, se nulla fallisce, finisca **entro \(T\)** e che **minimizzi il costo atteso**.

Problemi così compaiono nella diagnostica sanitaria, nella produzione industriale e nella gestione di progetti di ricerca e sviluppo.

??? example "L'idea con due attività (numeri inventati)"
    | Attività | Durata | Costo | Prob. di successo |
    |---|---|---|---|
    | C = consenso | 4 h | 50 | 0,8 |
    | E = esame costoso | 3 h | 600 | 0,9 |

    | Schedulazione | Durata | Costo atteso |
    |---|---|---|
    | in **parallelo** (esame anticipato) | 4 h | \(50+600=650\) (si paga tutto comunque) |
    | prima C, poi E (esame ritardato) | 7 h | \(50+0{,}8\cdot600=530\) |
    | prima E, poi C | 7 h | \(600+0{,}9\cdot50=645\) |

    - Con scadenza \(T<7\) l'unica possibilità è il parallelo (650). Con \(T\ge7\) conviene "prima il consenso" (530).
    - "Prima E, poi C" è **dominata**: stessa durata, costo maggiore. Le altre due sono entrambe sulla frontiera di Pareto tempo–costo.
    - Regola per le sequenze senza precedenze: conviene mettere **prima** l'attività con il rapporto \(c_i/(1-\pi_i)\) più **piccolo**, cioè quella economica e con buona probabilità di "fermare tutto". Qui: \(C\to250\), \(E\to6000\).

**Modello MILP** (forma indicizzata nel tempo; slot \(t=1,\dots,T\)):

- \(x_{it}=1\) se l'attività \(i\) **inizia** nello slot \(t\); \(y_{it}=1\) se **finisce** in \(t\) (cioè \(y_{it}=x_{i,t-p_i+1}\));
- \(P_t\) = probabilità che il progetto sia **ancora vivo** alla fine di \(t\) (tutte le attività finite fin lì hanno avuto successo), con \(P_0=1\);
- \(Q_{it}\) = probabilità di **pagare** \(c_i\) partendo in \(t\): vale \(P_{t-1}\) se \(x_{it}=1\), altrimenti 0.

\[
\begin{aligned}
\min\ & \sum_{i\in N}\sum_{t}c_i\,Q_{it}\\
\text{s.t. } & \textstyle\sum_{t=1}^{T-p_i+1}x_{it}=1 && \forall i \quad\text{(inizia una volta e finisce entro } T)\\
& \textstyle\sum_t t\,x_{jt}\ \ge\ \sum_t t\,x_{it}+p_i && \forall (i,j)\in A \quad\text{(precedenze)}\\
& Q_{it}\ \ge\ P_{t-1}-(1-x_{it}) && \forall i,t\\
& P_t\ \text{aggiornata moltiplicando } P_{t-1} \text{ per } \pi_i \text{ per ogni } i \text{ con } y_{it}=1 && \forall t\\
& x_{it}\in\{0,1\},\quad P_t,\ Q_{it}\ge0
\end{aligned}
\]

Il prodotto delle probabilità si scrive con vincoli lineari "a catena" sulle attività, con variabili ausiliarie \(P^{(i)}_t\) (partendo da \(P^{(0)}_t=P_{t-1}\) e arrivando a \(P_t=P^{(n)}_t\)):
\[
P^{(i)}_t\ \ge\ \pi_i\,P^{(i-1)}_t-(1-y_{it}),\qquad P^{(i)}_t\ \ge\ P^{(i-1)}_t-y_{it}.
\]
Se \(i\) finisce in \(t\) vale il primo (si moltiplica per \(\pi_i\)), altrimenti il secondo (la probabilità passa invariata). Poiché si **minimizza**, le variabili si fermano sul loro limite inferiore, che è proprio il valore giusto. Lo stesso trucco vale per \(Q_{it}\).

**Schema in due passi**

| Passo | Che cosa fa | Risultato |
|---|---|---|
| **I. Ottimizzazione dei costi** | si calcola un intervallo \([T_{min},T_{max}]\) di scadenze possibili e si risolve il MILP (Python + Gurobi) per **ogni** scadenza | un insieme di schedulazioni candidate, ognuna di costo atteso minimo per la sua scadenza |
| **II. Valutazione del rischio** | ogni schedulazione diventa una rete; le durate diventano **aleatorie** (uniformi tra minimo e massimo); si ricava la distribuzione della **durata totale** e se ne calcolano **VaR** e **CVaR** per vari livelli \(\alpha\) | le schedulazioni **Pareto-ottime** tra **costo atteso** e **rischio di ritardo** |

- \(\text{VaR}_\alpha\) della durata: la soglia che viene superata solo nel \((1-\alpha)\) dei casi peggiori. \(\text{CVaR}_\alpha\): la durata media in quei casi peggiori. Vedi la [pagina 23](23-rischio.md).
- Applicazione: la fase pre-trapianto del **cuore**, con una quindicina di attività (esami clinici, consenso, valutazione del rischio, allocazione, prelievo).
- **Messaggio chiave**: il metodo rende **esplicito il compromesso** tra costo atteso e rischio di ritardo, e lascia la scelta al decisore.
- Sviluppi in corso: un algoritmo di **programmazione dinamica** per il passo I; per il passo II, un algoritmo su rete già esatto per i grafi serie-parallelo e una simulazione Monte Carlo con **bootstrap**.

---

## 4. Il DSS

Le tre analytics vengono **integrate** in un **sistema di supporto alle decisioni** per il centro trapianti:

- la parte **descrittiva** dà il modello del processo e le distribuzioni dei tempi;
- quella **predittiva** stima la probabilità del consenso;
- quella **prescrittiva** suggerisce la politica di gestione e la schedulazione, mostrando i compromessi tempo–costo–rischio.

Insieme permettono di individuare le criticità, migliorare tempi e costi e affrontare l'incertezza in modo esplicito. È lo stesso schema del [DSS model-driven](../decisioni/03-dss.md): **dati + modelli + interfaccia** al servizio di chi decide.

---

## Verifica

??? exam "Descrivi il caso dei trapianti come esempio di descriptive, predictive e prescriptive analytics."
    **Descriptive**: modellazione del processo (UML, EPC), statistica delle durate, simulazione Monte Carlo della durata totale e frequenza dei percorsi critici. **Predictive**: modelli di ML (alberi, regressione logistica, AdaBoost, reti neurali) per stimare il consenso dei familiari quando il donatore non si era espresso. **Prescriptive**: simulazione di politiche di gestione con analisi di dominanza tempo–costo; MILP per lo scheduling con fallimenti e analisi VaR/CVaR. Il tutto confluisce in un DSS per il centro trapianti.

??? exam "Perché per stimare la durata del processo serve la simulazione Monte Carlo?"
    Le durate delle attività sono aleatorie e la durata del processo è un **massimo** di somme lungo percorsi paralleli. Usando le medie si sottostima: \(E[\max]\ge\max(E)\). La simulazione estrae molte volte le durate, calcola ogni volta il cammino più lungo e dà la distribuzione della durata e la frequenza con cui ogni percorso è critico.

??? exam "Qual è il compromesso tra anticipare e ritardare gli esami rispetto al consenso? Come si sceglie la politica?"
    Anticipare accorcia il processo ma, se il consenso è negato, spreca i costi degli esami; ritardare risparmia ma allunga i tempi (e il tempo incide sulla qualità dell'organo). Si simulano le politiche (diverse precedenze esami–consenso), si misurano durata media e costo in caso di diniego, si scartano le politiche dominate e si lascia al decisore la scelta sulla frontiera di Pareto.

??? exam "Che cos'è il problema PSUF e come si formula?"
    Attività con durata, costo e probabilità di successo, precedenze e scadenza; se un'attività fallisce il progetto si ferma e si pagano le attività già iniziate. Si cerca la schedulazione che rispetta la scadenza e minimizza il costo atteso. MILP indicizzato nel tempo: \(x_{it}\) per gli inizi, vincoli di unicità e precedenza; la probabilità che il progetto sia ancora vivo \(P_t\) e i costi attesi \(Q_{it}\) si linearizzano con vincoli del tipo \(Q_{it}\ge P_{t-1}-(1-x_{it})\).

??? exam "Come si usano VaR e CVaR nel caso dei trapianti?"
    Per ogni schedulazione candidata (di costo atteso minimo per una data scadenza) si considerano durate aleatorie e si ricava la distribuzione della durata totale. \(\text{VaR}_\alpha\) è la durata superata solo nel \((1-\alpha)\) dei casi peggiori, \(\text{CVaR}_\alpha\) la media in quei casi. Si tengono le schedulazioni Pareto-ottime tra costo atteso e rischio di ritardo.

??? exam "Perché nella predizione del consenso può servire più una probabilità che una classe?"
    Una probabilità si può usare direttamente nelle decisioni: ad esempio come probabilità di successo dell'attività "consenso" nel modello di scheduling, oppure per decidere se anticipare gli esami costosi (conviene di più quando il consenso è molto probabile).
