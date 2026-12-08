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

Feature (GLS)
:   Caratteristica di una soluzione (es. un arco nel ciclo) che la GLS può penalizzare. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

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
:   Analytics che suggerisce cosa fare, con ottimizzazione e simulazione alimentate dalle previsioni. → [26](../teoria/analytics/26-approssimazione-online.md)

Prezzo ombra
:   Variazione dell'ottimo per unità di aumento del termine noto di un vincolo. → [7](../teoria/modelli/07-sanita.md)

PSO (Particle Swarm Optimization)
:   Metaeuristica a popolazione: particelle che si muovono con inerzia e attrazione verso il migliore personale e globale. → [19](../teoria/euristiche/19-altre-metaeuristiche-2.md)

QUBO
:   Quadratic Unconstrained Binary Optimization: \(\min x^\top Qx\) con \(x\) binario. → [17](../teoria/euristiche/17-quantum-annealing.md)

Rammarico (regret)
:   Differenza tra l'impatto di una scelta e quello della scelta migliore nello stesso scenario. → [22](../teoria/analytics/22-incertezza.md)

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

VNS (Variable Neighborhood Search)
:   Metaeuristica che cambia sistematicamente vicinato quando non trova miglioramenti. → [18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

What-if (analisi)
:   Analisi degli effetti di cambiamenti negli input di un modello. → [3](../teoria/decisioni/03-dss.md)
