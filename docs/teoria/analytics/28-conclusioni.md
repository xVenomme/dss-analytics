# 28 · Conclusioni: analytics, prescriptive e DSS

!!! abstract "In breve"
    - Per **decidere meglio con i dati** servono 4 cose: un **problema decisionale chiaro** (chi decide, che cosa, con quali vincoli e obiettivi), **dati di qualità**, un **modello** (statistico, di simulazione o di ottimizzazione) e un **DSS** che porti i risultati a chi sceglie.
    - Il valore dell'analytics si misura sulle **decisioni che migliora**.
    - I tre gradini (**descriptive**, **predictive**, **prescriptive**) si appoggiano l'uno sull'altro; il corso si è concentrato sulla **prescriptive**, cioè sull'**ottimizzazione**.
    - In sanità le risorse sono scarse: esempi tipici sono lo **scambio di reni** (cicli disgiunti in un grafo), le cure domiciliari, i turni e le sale operatorie.
    - Messaggio finale: **tra i dati e la decisione serve un modello**, e saperlo formulare è una competenza rara.

*Lezione 28 — mer 9/12/2026 (ore 12, aula N8)*

---

## Che cos'è l'analytics, rivista a fine corso

All'inizio del corso: l'analytics trasforma **dati grezzi** in **informazioni utili per decidere meglio** ([pagina 1](../decisioni/01-introduzione.md)). Ora sappiamo che cosa serve in pratica:

1. un **problema decisionale chiaro**: chi decide, che cosa, con quali vincoli e quali obiettivi ([pagina 2](../decisioni/02-processo-decisionale.md));
2. **dati di qualità**, raccolti e organizzati in modo coerente;
3. un **modello** che rappresenti il problema: statistico, di simulazione o di ottimizzazione ([pagina 4](../modelli/04-programmazione-matematica.md));
4. un **sistema di supporto alle decisioni** che porti i risultati a chi deve scegliere ([pagina 3](../decisioni/03-dss.md)).

**Il valore dell'analytics si misura sulle decisioni che riesce a migliorare**, non sulla quantità di dati o sulla raffinatezza degli algoritmi.

Nata come *business* analytics per aiutare i manager a decidere in base ai fatti, oggi si chiama semplicemente **analytics**: lo stesso metodo vale in azienda, in sanità e nella pubblica amministrazione.

| Settore | Esempio di decisione |
|---|---|
| banche | individuare in anticipo le frodi sul credito |
| commercio | capire i clienti e consigliare prodotti |
| manifattura | pianificare produzione, acquisti e scorte |
| compagnie aeree e hotel | prezzi dinamici per massimizzare i ricavi |
| sanità | gestire il processo di donazione degli organi ([pagina 27](27-caso-trapianti.md)) |

!!! tip "Gli strumenti cambiano, il metodo resta"
    **Problema → dati → modello → decisione.**

---

## I tre passi dell'analytics

Le figure che si trovano in giro usano nomi e numeri di livelli diversi, ma descrivono sempre gli stessi tre passi:

| Passo | Domanda | A volte comprende |
|---|---|---|
| **Descriptive** | che cosa è successo, e perché? | la *diagnostic* |
| **Predictive** | che cosa succederà? | |
| **Prescriptive** | che cosa conviene fare? | la *cognitive* |

I passi **non sono separati**: ognuno si appoggia sul precedente, e il **valore** per l'organizzazione **cresce con la complessità**.

**Nel nostro corso**

- **Descriptive**: non trattata.
- **Predictive**: solo cenni, cioè apprendimento supervisionato e alberi di classificazione ([pagina 24](24-predictive.md)), alberi di classificazione **ottimi** ([pagina 25](25-alberi-ottimi.md)).
- **Prescriptive**: il **cuore del corso**, attraverso gli algoritmi di ottimizzazione:
    - modelli di PL, PLI e PNL e [solutori](../modelli/06-solutori.md);
    - [euristiche](../euristiche/index.md) e metaeuristiche;
    - ottimizzazione con [scenari multipli e programmazione robusta](22-incertezza.md), decisioni in condizioni di [rischio](23-rischio.md);
    - casi reali: [sanità](../modelli/07-sanita.md), [catena del freddo](../modelli/08-localizzazione.md), [campioni di laboratorio](20-caso-campioni.md), [magazzino](21-caso-magazzino.md), [trapianti](27-caso-trapianti.md).

---

## Prescriptive analytics

- È un concetto dei primi anni 2000. Parte dall'analisi **predittiva** ma va oltre: fornisce **regole d'azione** applicabili direttamente all'attività dell'organizzazione.
- Permette ai decisori di **agire subito**, sulla base di **previsioni probabilistiche** e di **regole chiare e comprensibili** che escono dal modello stesso.
- Usa anche il **feedback**: osserva gli effetti delle azioni intraprese e ne tiene conto per correggere le regole.
- Uno schema tipico è **"prima prevedi, poi ottimizza"** (*predict, then optimize*): un modello predittivo stima i parametri incerti (domanda, tempi, probabilità) e un modello di ottimizzazione decide. Nel caso dei trapianti la probabilità di consenso stimata alimenta lo scheduling ([pagina 27](27-caso-trapianti.md)).

**Metodi usati in letteratura** (rassegna di Lepenioti e altri, 2020): modelli probabilistici, machine learning e data mining, **programmazione matematica**, algoritmi evolutivi, **simulazione**, modelli basati sulla logica. Sono gli stessi strumenti del corso.

**Gli stessi metodi, in settori diversi**

| Settore | Problemi tipici |
|---|---|
| logistica | percorsi, magazzino |
| energia | reti, rinnovabili, domanda |
| produzione | pianificazione, scheduling, scorte |
| trasporti | orari, flotte, traffico |
| commercio | prezzi, assortimento, domanda |
| banche e finanza | frodi, portafogli, rischio |
| telecomunicazioni | reti, abbandono dei clienti |
| marketing | segmentazione, campagne |
| settore pubblico | servizi, risorse, controlli |
| agricoltura | raccolti, irrigazione |
| sport | prestazioni, calendari |
| sanità | trapianti, turni, sale operatorie |

---

## Sanità: risorse scarse, decisioni da ottimizzare

Molti problemi di gestione delle risorse sanitarie sono problemi di prescriptive analytics, e la Ricerca Operativa ha moltissimi contributi in questo campo. Alcune applicazioni importanti:

- **scambio di reni** (*Kidney Exchange Problem*);
- **logistica delle cure domiciliari** (chi visita quali pazienti, con quali percorsi);
- **turni del personale** (*nurse rostering*, [pagina 7](../modelli/07-sanita.md));
- **pianificazione delle sale operatorie**.

### Lo scambio di reni (*Kidney Exchange Problem*)

Chi ha bisogno di un trapianto di rene ha spesso un familiare o un amico disposto a donare, ma che può essere **incompatibile** (gruppo sanguigno o altri fattori immunologici). Soluzione: **scambiare i donatori** tra coppie incompatibili.

- **2-scambio**: il donatore della coppia A dona al paziente della coppia B, e il donatore di B al paziente di A.
- Il progetto finalista dell'**Edelman Award** di INFORMS nel 2014 (Alliance for Paired Kidney Donation, con ricercatori tra cui il premio Nobel per l'economia **Alvin Roth**) ha mostrato che con **3-scambi e 4-scambi** si realizzano **più trapianti**.
- La lunghezza degli scambi si limita a 3 o 4 per ragioni **logistiche**: gli interventi di uno scambio vanno fatti **contemporaneamente**, quindi servono sale operatorie e équipe chirurgiche disponibili nello stesso momento.
- Algoritmi di questo tipo sono usati come supporto alle decisioni nei programmi di scambio di Stati Uniti, Regno Unito, Portogallo e Polonia.

**Modello sul grafo**: un nodo per ogni coppia paziente–donatore; un arco \(i\to j\) se il donatore di \(i\) è compatibile con il paziente di \(j\). Uno scambio è un **ciclo** orientato. Il problema è trovare un insieme di **cicli disgiunti** (ogni coppia al più in uno) di lunghezza \(\le L\) che **massimizzi i trapianti** (numero di nodi coperti). È un problema di **ottimizzazione combinatoria**.

**Formulazione a cicli** (PLI). Sia \(\mathcal C_L\) l'insieme dei cicli di lunghezza \(\le L\), e \(x_c=1\) se si sceglie il ciclo \(c\):
\[
\max\sum_{c\in\mathcal C_L}|c|\,x_c\qquad\text{s.t.}\quad\sum_{c\ni i}x_c\le1\ \ \forall i,\qquad x_c\in\{0,1\}
\]
Al posto di \(|c|\) si può usare un **peso** \(w_c\) (qualità del trapianto, priorità clinica). Con \(L=2\) il problema diventa un **matching** (risolvibile in tempo polinomiale); con \(L\ge3\) è NP-difficile.

??? example "Esempio: perché i 3-scambi aiutano (numeri inventati)"
    6 coppie, compatibilità: 1→2, 2→1, 2→3, 3→4, 4→2, 1→5, 5→6, 6→1.

    Cicli: {1,2} (lunghezza 2), {2,3,4} e {1,5,6} (lunghezza 3).

    | Lunghezza massima \(L\) | Scelta ottima | Trapianti |
    |---|---|---|
    | 2 | {1,2} | 2 |
    | 3 | {2,3,4} + {1,5,6} | **6** |

    Con soli 2-scambi le coppie 1 e 2 si "bloccano" a vicenda; ammettendo i 3-scambi si trapiantano tutti e sei i pazienti.

---

## Un caso che percorre tutti i passi: i trapianti

Il caso del [processo di donazione](27-caso-trapianti.md) li mette tutti in fila:

1. **descrizione**: modello del processo, statistica dei tempi, simulazione Monte Carlo della durata, per capire come funziona, quanto dura e dove intervenire;
2. **predizione**: machine learning per stimare la probabilità del consenso dei familiari;
3. **ottimizzazione**: scheduling delle attività con durate ed esiti incerti; simulazione per confrontare le politiche di gestione; programmazione matematica e analisi del rischio (VaR, CVaR) con frontiere di Pareto costo–rischio;
4. **DSS**: predizione e ottimizzazione integrate per le decisioni operative del centro regionale trapianti.

---

## Tanti dati, poche decisioni basate sui dati

Secondo l'Osservatorio Data & Decision Intelligence del Politecnico di Milano (novembre 2026):

- il mercato italiano di *Data Management & Analytics* vale circa **5 miliardi di euro**, con una crescita record (circa +24%);
- ma solo il **18%** delle grandi imprese usa **sistematicamente** i dati nelle decisioni;
- tra le PMI, il 30% decide in base all'**esperienza**, il 9% **simula scenari** e appena il 2% **automatizza** le azioni a partire dalle analisi.

Il messaggio dell'Osservatorio: si sta passando da un approccio centrato sui **dati** (*data-centric*) a uno centrato sulle **decisioni** (*decision-centric*). La vera sfida è trasformare i dati in **decisioni migliori**.

---

## Dove entrano analytics e DSS nel processo decisionale

I [7 passi del processo decisionale](../decisioni/02-processo-decisionale.md#i-7-passi-del-processo-decisionale) e gli strumenti che li supportano:

| Passo | Strumento |
|---|---|
| 1. identificare opportunità e diagnosticare problemi | descriptive |
| 2. raccogliere le informazioni | descriptive |
| 3. generare le alternative | predictive |
| 4. valutare le alternative | prescriptive |
| 5. decidere | DSS |
| 6. scegliere le strategie di attuazione | |
| 7. monitorare e valutare | si misura e si corregge (feedback) |

```mermaid
flowchart LR
  D[Dati] --> M[Modelli]
  M --> X[Decisione]
  X --> R[Risultati]
  R -.si misura e si corregge.-> D
```

---

## Le tre conclusioni del corso

1. **L'analytics serve a decidere meglio**: il suo valore si misura sulla qualità delle decisioni che supporta.
2. **Tra i dati e la decisione serve un modello**: saper **formulare** il problema (chi decide, che cosa, con quali vincoli e obiettivi) è una competenza ancora **rara** nelle aziende.
3. **Il DSS mette il modello nelle mani di chi decide** e lo inserisce nel processo decisionale, come nel caso dei trapianti.

---

## Verifica

??? exam "Che cosa serve, in pratica, per fare analytics?"
    Un problema decisionale chiaro (chi decide, che cosa, vincoli, obiettivi), dati di qualità, un modello (statistico, di simulazione o di ottimizzazione) e un DSS che porti i risultati a chi decide. Il valore si misura sulle decisioni migliorate.

??? exam "Descrivi i tre passi dell'analytics e il loro rapporto."
    Descriptive (cosa è successo e perché, a volte con la diagnostic), predictive (cosa succederà), prescriptive (cosa conviene fare, a volte con la cognitive). Ogni passo si appoggia sul precedente e il valore cresce con la complessità. Nel corso la prescriptive (ottimizzazione) è il cuore, la predictive è trattata per cenni.

??? exam "Che cos'è la prescriptive analytics e quali metodi usa?"
    È l'analytics che suggerisce che cosa fare: parte dalle previsioni e produce regole d'azione chiare, che permettono di agire subito, e usa il feedback delle azioni per correggersi. Metodi: programmazione matematica, simulazione, modelli probabilistici, machine learning, algoritmi evolutivi, modelli logici. Schema tipico: prima si prevede, poi si ottimizza.

??? exam "Descrivi il Kidney Exchange Problem e una sua formulazione."
    Coppie paziente–donatore incompatibili si scambiano i donatori. Grafo orientato con un nodo per coppia e un arco \(i\to j\) se il donatore di \(i\) è compatibile con il paziente di \(j\); uno scambio è un ciclo. Si cercano cicli disgiunti di lunghezza \(\le L\) (3 o 4, perché gli interventi vanno fatti insieme) che massimizzino i trapianti: \(\max\sum_c|c|x_c\) con \(\sum_{c\ni i}x_c\le1\). Con \(L=2\) è un matching, con \(L\ge3\) è NP-difficile. Cicli più lunghi permettono più trapianti.

??? exam "Perché si dice che tra dati e decisione serve un modello?"
    I dati da soli non dicono che cosa fare: bisogna formulare il problema (decisore, variabili, vincoli, obiettivi) e risolverlo con un modello. Molte aziende raccolgono dati ma pochissime li usano sistematicamente per decidere: la formulazione è la competenza che manca. Il DSS poi porta il modello a chi decide e chiude il ciclo con il monitoraggio dei risultati.
