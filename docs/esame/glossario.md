# Glossario

Definizioni brevi in ordine alfabetico. Il link porta alla pagina dove il concetto è spiegato.

ACO (Ant Colony Optimization)
:   Metaeuristica a popolazione: le formiche costruiscono soluzioni scegliendo le componenti con probabilità proporzionale a feromone e informazione euristica; il feromone evapora e viene rinforzato sulle soluzioni buone. → [19](../teoria/euristiche/19-altre-metaeuristiche-2.md)

ALNS (Adaptive Large Neighborhood Search)
:   Ricerca a vicinato molto grande con più operatori di *destroy* e *repair*, scelti con pesi che si adattano ai successi. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

Algoritmo ρ-approssimato
:   Algoritmo polinomiale con garanzia \(z_A\le\rho z^*\) (minimo) su ogni istanza. → [26](../teoria/analytics/26-approssimazione-online.md)

Algoritmo online / c-competitivo
:   Decide senza conoscere l'input futuro; è c-competitivo se costa al più c volte l'ottimo offline. → [26](../teoria/analytics/26-approssimazione-online.md)

Analisi competitiva
:   Valutazione di un algoritmo online confrontandolo con l'ottimo offline sulla sequenza peggiore, scelta da un avversario. È spesso troppo pessimistica. → [26](../teoria/analytics/26-approssimazione-online.md)

APX, PTAS, FPTAS
:   Classi di approssimazione: garanzia costante (APX); \(1+\varepsilon\) per ogni \(\varepsilon\), polinomiale in \(n\) (PTAS) o anche in \(1/\varepsilon\) (FPTAS). \(PO\subseteq FPTAS\subseteq PTAS\subseteq APX\subseteq NPO\). → [26](../teoria/analytics/26-approssimazione-online.md)

Aspirazione (criterio di)
:   Regola che permette una mossa tabu, tipicamente se porta a una soluzione migliore della migliore trovata. → [14](../teoria/euristiche/14-tabu-search.md)

Big-M
:   Costante grande usata con variabili binarie per attivare o disattivare vincoli; va scelta il più piccola possibile. → [4](../teoria/modelli/04-programmazione-matematica.md)

Business Analytics
:   Uso di dati, statistica, modelli matematici e informatica per decisioni migliori e basate sui fatti (descrittiva, predittiva, prescrittiva). → [1](../teoria/decisioni/01-introduzione.md)

CART
:   Algoritmo greedy che costruisce alberi di classificazione o regressione scegliendo a ogni nodo lo split di minima impurità. → [24](../teoria/analytics/24-predictive.md)

Christofides
:   Algoritmo 3/2-approssimato per il TSP metrico (MST + matching sui nodi dispari + ciclo euleriano + scorciatoie). → [12](../teoria/euristiche/12-costruttive.md)

CRISP-DM
:   Processo standard in 6 fasi per i progetti di data mining, dalla comprensione del business al deployment. → [24](../teoria/analytics/24-predictive.md)

CVaR
:   Valore atteso dell'impatto nella coda degli scenari peggiori. → [23](../teoria/analytics/23-rischio.md)

Deviazione robusta
:   Criterio min-max sul rammarico \(f(x,\omega)-f^*(\omega)\). → [22](../teoria/analytics/22-incertezza.md)

DSS (Decision Support System)
:   Sistema interattivo che combina dati, modelli e interfaccia per supportare il decisore. → [3](../teoria/decisioni/03-dss.md)

Embedding
:   Mappatura delle variabili di un QUBO sui qubit fisici della QPU. → [17](../teoria/euristiche/17-quantum-annealing.md)

EVPI
:   Valore atteso dell'informazione perfetta: quanto si guadagna, in media, conoscendo in anticipo lo scenario. → [23](../teoria/analytics/23-rischio.md)

EPC (Event-driven Process Chain)
:   Diagramma di *business process modeling* che alterna eventi e funzioni collegati da connettori logici; usato per modellare il processo di donazione. → [27](../teoria/analytics/27-caso-trapianti.md)

Feature (GLS)
:   Caratteristica di una soluzione (es. un arco nel ciclo) che la GLS può penalizzare. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

First Fit / Next Fit
:   Algoritmi online per il bin packing: FF mette l'oggetto nel primo contenitore in cui entra (\(\le1{,}7\,OPT\)); NF tiene aperto un solo contenitore (\(\le2\,OPT-1\)). → [26](../teoria/analytics/26-approssimazione-online.md)

Fitness
:   Misura di qualità di un individuo in un algoritmo genetico. → [16](../teoria/euristiche/16-genetici.md)

Gap
:   Distanza relativa tra la soluzione trovata e l'ottimo, o un bound. → [Laboratorio](../laboratorio/index.md)

Generazione di vincoli
:   Si risolve un master con pochi vincoli e si aggiungono solo quelli violati dalla soluzione corrente. → [Laboratorio · TSP](../laboratorio/ampl-tsp.md)

Gini (indice di)
:   Misura di impurità di un nodo: \(1-\sum_k p_k^2\). → [24](../teoria/analytics/24-predictive.md)

GRASP
:   Multistart con costruzione semi-greedy tramite lista ristretta dei candidati (RCL) seguita da ricerca locale. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

Hurwicz (criterio di)
:   Combinazione di caso peggiore e caso migliore pesata dal coefficiente di pessimismo α. → [22](../teoria/analytics/22-incertezza.md)

ILS (Iterated Local Search)
:   Ricerca locale ripetuta a partire da perturbazioni dell'ultimo ottimo locale. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

Kidney exchange
:   Scambio di donatori di rene tra coppie incompatibili: cicli disgiunti di lunghezza \(\le L\) (3–4) in un grafo di compatibilità che massimizzano i trapianti. → [28](../teoria/analytics/28-conclusioni.md)

Model-driven DSS
:   DSS centrato su un modello quantitativo usato per analisi what-if. → [3](../teoria/decisioni/03-dss.md)

NP-completo
:   Problema in NP a cui si riduce polinomialmente ogni problema di NP. → [9](../teoria/complessita/09-complessita.md)

OCT (Optimal Classification Trees)
:   Alberi di classificazione costruiti con un modello di ottimizzazione intera mista che sceglie tutti gli split insieme. → [25](../teoria/analytics/25-alberi-ottimi.md)

Ottimo locale
:   Soluzione senza vicini migliori rispetto a un dato vicinato. → [13](../teoria/euristiche/13-ricerca-locale.md)

Path Relinking
:   Esplorazione delle soluzioni intermedie tra una soluzione iniziale e una guida. → [19](../teoria/euristiche/19-altre-metaeuristiche-2.md)

Prescriptive analytics
:   Analytics che suggerisce cosa fare: regole d'azione chiare ottenute con ottimizzazione e simulazione alimentate dalle previsioni, corrette con il feedback. → [28](../teoria/analytics/28-conclusioni.md)

Prezzo ombra
:   Variazione dell'ottimo per unità di aumento del termine noto di un vincolo. → [7](../teoria/modelli/07-sanita.md)

Problema degli sci (ski rental)
:   Affittare (1 al giorno) o comprare (\(B\)) senza sapere quanti giorni si scierà: "affitta \(B-1\) giorni poi compra" è \((2-1/B)\)-competitivo. → [26](../teoria/analytics/26-approssimazione-online.md)

PSO (Particle Swarm Optimization)
:   Metaeuristica a popolazione: particelle che si muovono con inerzia e attrazione verso il migliore personale e globale. → [19](../teoria/euristiche/19-altre-metaeuristiche-2.md)

PSUF (Project Scheduling with Unrecoverable Failures)
:   Scheduling di attività con durata, costo e probabilità di successo: un fallimento ferma il progetto. Si minimizza il costo atteso rispettando una scadenza (MILP). → [27](../teoria/analytics/27-caso-trapianti.md)

QUBO
:   Quadratic Unconstrained Binary Optimization: \(\min x^\top Qx\) con \(x\) binario. → [17](../teoria/euristiche/17-quantum-annealing.md)

Rammarico (regret)
:   Differenza tra l'impatto di una scelta e quello della scelta migliore nello stesso scenario. → [22](../teoria/analytics/22-incertezza.md)

Rapporto di approssimazione
:   \(R_A(I)=\max\{OPT(I)/A(I),\ A(I)/OPT(I)\}\ge1\); un algoritmo polinomiale è \(\varepsilon\)-approssimante se \(R_A(I)\le\varepsilon\) per ogni istanza. → [26](../teoria/analytics/26-approssimazione-online.md)

RCL
:   Restricted Candidate List: candidati tra cui la costruzione GRASP sceglie a caso. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

Ricerca locale
:   Miglioramento iterativo di una soluzione esplorandone il vicinato. → [13](../teoria/euristiche/13-ricerca-locale.md)

Robustezza assoluta
:   Criterio min-max sul caso peggiore. → [22](../teoria/analytics/22-incertezza.md)

SEC (subtour elimination constraints)
:   Vincoli che vietano i sottocicli nel TSP. → [10](../teoria/complessita/10-tsp.md)

Simulated Annealing
:   Metaeuristica che accetta peggioramenti con probabilità \(e^{-\Delta/\theta}\) decrescente con la temperatura. → [15](../teoria/euristiche/15-simulated-annealing.md)

Tabu list / tenure
:   Memoria degli attributi delle mosse recenti vietate, e durata del divieto. → [14](../teoria/euristiche/14-tabu-search.md)

Totale unimodularità
:   Proprietà della matrice dei vincoli (es. trasporto, flussi) che rende interi tutti i vertici del poliedro con termini noti interi. → [Laboratorio](../laboratorio/ampl-esercizi.md)

VaR
:   Soglia dell'impatto superata con probabilità \(1-\alpha\). → [23](../teoria/analytics/23-rischio.md)

Vertex cover
:   Insieme minimo di nodi che tocca ogni arco. Prendere entrambi gli estremi degli archi di un matching dà una 2-approssimazione. → [26](../teoria/analytics/26-approssimazione-online.md)

VNS (Variable Neighborhood Search)
:   Metaeuristica che cambia sistematicamente vicinato quando non trova miglioramenti. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

What-if (analisi)
:   Analisi degli effetti di cambiamenti negli input di un modello. → [3](../teoria/decisioni/03-dss.md)
