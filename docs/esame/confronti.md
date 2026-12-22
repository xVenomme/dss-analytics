# Confronti e collegamenti

!!! tip "Perché questa pagina"
    Molte domande aperte chiedono "confronta A e B". Qui trovi i confronti più probabili in tabella e, sotto ognuno, **la frase con cui chiudere** la risposta.

---

## Chi sa che cosa: dall'ignoranza al futuro che arriva a pezzi

| | Certezza | Ignoranza | Rischio | Online |
|---|---|---|---|---|
| cosa conosco | tutto | gli scenari possibili | scenari **e probabilità** | solo il passato |
| criterio | ottimo | Wald, Hurwicz, Laplace, Savage; robustezza | valore atteso, utilità, CVaR | rapporto competitivo |
| confronto con | — | scenario peggiore o ottimo per scenario | media | ottimo offline |
| pagina | [4](../teoria/modelli/04-programmazione-matematica.md) | [22](../teoria/analytics/22-incertezza.md) | [23](../teoria/analytics/23-rischio.md) | [26](../teoria/analytics/26-approssimazione-online.md) |

**In una frase**: più informazione ho sugli scenari, meno devo ragionare sul caso peggiore.

## Esatto, approssimato, euristico

| | Esatto | Approssimazione | Euristica |
|---|---|---|---|
| garanzia | ottimo | entro un fattore, **su ogni istanza** | nessuna |
| tempo | esponenziale nel caso peggiore | polinomiale | di solito breve |
| si valuta | tempi | a priori, con una dimostrazione | a posteriori, con esperimenti |
| esempio | branch-and-bound | Christofides | tabu search |

**In una frase**: l'approssimazione promette, l'euristica dimostra sul campo.

## Rapporto di approssimazione e rapporto competitivo

| | Approssimazione | Competitivo |
|---|---|---|
| ostacolo | manca il **tempo** (NP-difficile) | manca l'**informazione** (futuro) |
| ottimo di confronto | stessa istanza | offline, conosce tutta la sequenza |
| l'algoritmo deve essere polinomiale? | sì | non è richiesto |
| esempio | vertex cover, 2 | sci, 2 − 1/B |

## Tabu Search e Simulated Annealing

| | Tabu Search | Simulated Annealing |
|---|---|---|
| scelta della mossa | il **migliore** vicino non tabu | un vicino **a caso** |
| peggioramenti | accettati sempre, se è il migliore disponibile | accettati con probabilità \(e^{-\Delta/\theta}\) |
| cosa evita i cicli | la **memoria** (tabu list) | il **caso** |
| parametri | tenure, aspirazione | \(\theta_0,\alpha,L\) |
| costo per iterazione | alto: esploro il vicinato | basso: un solo vicino |
| garanzia | nessuna | convergenza solo con raffreddamento logaritmico |

**In una frase**: la TS è deterministica e ricorda, il SA è casuale e dimentica.

## Simulated e Quantum Annealing

| | SA | QA |
|---|---|---|
| fluttuazioni | termiche | quantistiche |
| barriere | le **scavalca** | le **attraversa** (tunneling) |
| va bene con barriere | basse o larghe | alte ma **strette** |
| stato durante la ricerca | una soluzione | sovrapposizione di tutte |
| forma del problema | qualunque, basta un vicinato | QUBO o Ising |

## ILS, VNS, GLS, GRASP: su cosa agiscono

| | Agisce su | Cosa succede nel minimo locale |
|---|---|---|
| ILS | soluzione di partenza | perturbo e riparto |
| VNS | vicinato | passo a \(N_{k+1}\) |
| GLS | funzione obiettivo | penalizzo gli elementi costosi |
| GRASP | costruzione | butto via e ricostruisco |
| ALNS | parti della soluzione | distruggo e riparo |

**Trappola**: ILS e VNS si somigliano. Nella ILS la forza della perturbazione è una mia scelta, nella VNS cresce **in modo sistematico** con \(k\).

## GRASP e ACO

Tutti e due costruiscono soluzioni **greedy randomizzate**. Nel GRASP ogni iterazione è **indipendente**; nell'ACO le probabilità **imparano**, perché il feromone ricorda le soluzioni buone. Con \(\alpha=0\) (feromone ignorato) l'ACO diventa un GRASP.

## Algoritmi genetici e Scatter Search

| | Genetici | Scatter Search |
|---|---|---|
| natura | stocastica | **deterministica** |
| popolazione | grande (decine o centinaia) | reference set piccolo (< 20) |
| combinazione | crossover casuale | strutturata e pesata |
| diversità | mutazione | sottoinsieme \(D\) scelto apposta |
| ricerca locale | opzionale (memetici) | parte del metodo |

## CART e OCT

| | CART | OCT |
|---|---|---|
| come decide | uno split alla volta, dall'alto | tutti gli split insieme |
| criterio | indice di Gini nel nodo | errori + \(\alpha\) · numero di split |
| ottimo | locale | **globale** per la profondità data |
| dati grandi | sì | profondità e \(n\) limitati |

**Collegamento**: CART sta all'OCT come il nearest neighbour sta al TSP risolto all'ottimo.

## DFJ e MTZ

| | DFJ | MTZ |
|---|---|---|
| vincoli | \(\approx2^n\) | \(\approx n^2\) |
| rilassamento | **forte** | debole |
| come si usa | si aggiungono solo i vincoli violati | si scrive tutto subito |

## p-mediana, p-centro, UFLP

| | Obiettivo | Quanti centri | Parola chiave |
|---|---|---|---|
| p-mediana | somma | \(p\) fissato | **efficienza** |
| p-centro | massimo | \(p\) fissato | **equità** |
| UFLP | somma + costi di apertura | li decide il modello | **compromesso** |

## Data-driven e model-driven DSS

Data-driven: molti dati, guarda al **passato**, monitora. Model-driven: pochi dati, un **modello** al centro, fa what-if e consiglia. Corrispondono alla descriptive e alla prescriptive analytics.

---

## La stessa idea in pagine diverse

| Idea | Dove torna |
|---|---|
| **min-max** (linearizzo con una variabile \(z\)) | p-centro, turni delle guardie mediche, makespan, robustezza assoluta |
| **big-M** | costo fisso, disgiunzioni, scheduling, lifetime dei campioni, OCT |
| **guardare il caso peggiore** | complessità, approssimazione, analisi competitiva, Wald |
| **greedy che si pente dopo** | zaino, nearest neighbour, CART, GRASP come rimedio |
| **matching** | vertex cover, Christofides, kidney exchange con \(L=2\) |
| **grafo + cammino** | CPM nei trapianti, cammino minimo robusto, flow shop come TSP |
| **prima prevedi, poi ottimizza** | churn e budget, consenso e PSUF, domanda e scorte |
| **aggiungere i vincoli quando servono** | sottocicli del TSP, generazione dei vincoli in AMPL |
| **penalità al posto dei vincoli** | SA per la partizione, genetici, ALNS dei campioni, QUBO |
| **trade-off tempo–costo–rischio** | politiche nel caso trapianti, precisione e velocità delle euristiche |

!!! note "Come usarla all'esame"
    Una frase di collegamento a fine risposta ("la stessa penalizzazione si usa anche nel QUBO") mostra che hai capito il corso nel suo insieme.
