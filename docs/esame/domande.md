# Domande d'esame con traccia di risposta

!!! tip "Come usare questa pagina"
    Leggi la domanda, **scrivi la tua risposta** in 5–10 righe (definizione → formula o modello → esempio → proprietà e limiti), poi apri la traccia e confronta. Le tracce sono volutamente sintetiche: all'esame aggiungi un esempio.

---

## Decisioni e DSS

??? exam "1. Che cos'è un DSS? Descrivine caratteristiche e componenti."
    È un sistema informatico **interattivo** che combina **dati**, **modelli** e **interfaccia** per **supportare**, non sostituire, il decisore in problemi semi-strutturati o non strutturati.

    - **Caratteristiche**: flessibile e adattabile, facile da usare, permette analisi **what-if** e di sensibilità, si usa ripetutamente.
    - **Componenti**: gestione dei **dati** (DB), gestione dei **modelli** (base dei modelli), **interfaccia utente** (dialogo), ed eventualmente una componente di **conoscenza**.

    Esempio: un DSS per i turni ospedalieri, con dati su personale e vincoli, un modello PLI e un'interfaccia per il caposala. → [pagina 3](../teoria/decisioni/03-dss.md)

??? exam "2. Distingui analytics descrittiva, predittiva e prescrittiva con un esempio."
    - **Descrittiva**: cosa è successo. Report e dashboard delle vendite passate.
    - **Predittiva**: cosa potrebbe succedere. Modello che stima la domanda del prossimo mese o la probabilità di abbandono di un cliente.
    - **Prescrittiva**: cosa conviene fare. Modello di ottimizzazione che, usando le previsioni, decide quanto produrre o quali clienti contattare.

    La ricerca operativa è il cuore della parte prescrittiva. → [pagina 1](../teoria/decisioni/01-introduzione.md)

??? exam "3. Come si classificano le decisioni? Quali sono le fasi del processo decisionale?"
    - Per **livello**: strategiche (lungo periodo, alta dirigenza), tattiche, operative (breve periodo, ripetitive).
    - Per **struttura**: strutturate, semi-strutturate, non strutturate.
    - Per **ricorrenza**: programmate e non programmate.

    Il processo ha **7 passi**: identificazione del problema o dell'opportunità, raccolta delle informazioni, generazione delle alternative, valutazione delle alternative, scelta, attuazione, monitoraggio. → [pagina 2](../teoria/decisioni/02-processo-decisionale.md)

??? exam "4. Formalizza un problema di decisione. Quali sono i fattori complicanti?"
    La sestupla è \(P=(X,\Omega,F,f,D,\Pi)\):

    - \(X\): alternative ammissibili;
    - \(\Omega\): scenari;
    - \(F\): impatti;
    - \(f:X\times\Omega\to F\): funzione impatto;
    - \(D\): decisori;
    - \(\Pi\): preferenze di ciascun decisore.

    I tre fattori complicanti, ciascuno con la sua famiglia di modelli:

    - **preferenze complesse** (più obiettivi) → programmazione **multiobiettivo**;
    - **più scenari** (\(|\Omega|>1\)) → decisioni in **incertezza** o **rischio**;
    - **più decisori** → **teoria dei giochi** e decisioni di gruppo.

    Senza fattori complicanti si ha la programmazione matematica classica.

??? exam "5. Che cos'è un model-driven DSS? Cita la classificazione di Power."
    Power distingue DSS **data-**, **document-**, **knowledge-**, **model-** e **communication-driven**. Il model-driven DSS mette un **modello quantitativo** (ottimizzazione, simulazione, analisi decisionale) nelle mani di un utente non tecnico, che lo usa ripetutamente per scenari what-if, analisi di sensibilità e *goal seeking*. I dati servono a parametrizzare il modello: non sono il fulcro del sistema.

---

## Modelli

??? exam "6. Simulazione e programmazione matematica: differenze e quando usarle."
    - La **simulazione** riproduce il comportamento di un sistema, spesso stocastico. Valuta **alternative date** con esperimenti ripetuti e dà stime, non l'ottimo.
    - La **programmazione matematica** descrive il sistema con variabili, obiettivo e vincoli e **cerca la soluzione ottima**.

    La simulazione si usa per sistemi troppo complessi da formulare. L'ottimizzazione si usa quando il modello è trattabile e serve la decisione migliore. Spesso le due si combinano (*simulation-optimization*). → [pagina 4](../teoria/modelli/04-programmazione-matematica.md)

??? exam "7. Come si usano le variabili binarie per modellare costi fissi e vincoli logici?"
    - **Costo fisso**: \(\min\ c\,x+f\,y\) con \(x\le M y\), \(y\in\{0,1\}\). Se si produce (\(x>0\)) si paga \(f\).
    - **Vincoli disgiuntivi** (o l'uno o l'altro): \(g_1(x)\le b_1+M y\), \(g_2(x)\le b_2+M(1-y)\).
    - **Almeno \(k\) di \(n\)** vincoli: \(g_i(x)\le b_i+M(1-z_i)\), \(\sum z_i\ge k\).
    - **Implicazioni**: \(y_1\le y_2\) significa "se 1 allora 2".

    \(M\) va scelto **il più piccolo possibile** tra i valori validi: un \(M\) enorme indebolisce il rilassamento continuo e crea problemi numerici.

??? exam "8. Perché due formulazioni equivalenti dello stesso problema possono comportarsi diversamente?"
    Hanno le stesse soluzioni intere, ma **rilassamenti continui** diversi. Il bound più stretto riduce i nodi del branch-and-bound.

    Esempio UFL: i vincoli disaggregati \(x_{ij}\le y_j\) danno un rilassamento molto più forte del vincolo aggregato \(\sum_i x_{ij}\le m\,y_j\) (nell'esempio del laboratorio, 48 contro 31,67). Al contrario, una formulazione compatta come MTZ per il TSP è più debole di DFJ ma ha un numero polinomiale di vincoli. → [esercizi](../teoria/modelli/05-esercizi-formulazione.md), [UFL](../laboratorio/ampl-esercizi.md#3-uncapacitated-facility-location-ufl)

??? exam "9. Descrivi il modello per il dimensionamento dei posti letto e cosa dice l'analisi di sensibilità."
    \(x_i\) = pazienti del percorso \(i\). Il modello: \(\max\sum_i x_i\) con

    - giorni-letto \(\sum_i g_i x_i\le 365B\);
    - risorse \(\sum_i a_{ri}x_i\le R_r\);
    - limiti \(m_i\le x_i\le M_i\).

    I **prezzi ombra** dei vincoli saturi indicano i **colli di bottiglia**: quanti pazienti in più si trattano con un'unità in più di risorsa. Così si decide dove investire. → [pagina 7](../teoria/modelli/07-sanita.md)

??? exam "10. Formula il problema dei turni degli infermieri 5+2."
    \(x_j\) = infermieri che iniziano il turno di 5 giorni consecutivi nel giorno \(j\). Il modello: \(\min\sum_j x_j\) con, per ogni giorno \(t\), \(\sum_{j\text{ che coprono }t}x_j\ge d_t\), e \(x_j\) interi \(\ge0\). È un problema di **copertura**, in cui ciascun giorno è coperto dai turni iniziati nei 5 giorni precedenti, lui compreso.

??? exam "11. p-mediana, p-centro, facility location: differenze."
    - **p-mediana**: si aprono \(p\) centri e si minimizza la **somma** dei costi di servizio (efficienza).
    - **p-centro**: si minimizza il **massimo** costo di servizio (equità, es. emergenze).
    - **UFL**: il numero di centri non è fissato e si paga un **costo fisso** di apertura.
    - **CFL**: come l'UFL, con le capacità dei centri.
    - **Covering**: LSCP, minimo numero di centri per coprire tutti; MCLP, massima domanda coperta con \(p\) centri.

    → [pagina 8](../teoria/modelli/08-localizzazione.md)

??? exam "11b. Che cos'è un linguaggio di modellazione algebrica (es. AMPL)? Perché si separano modello e dati?"
    È un linguaggio in cui scrivo il modello quasi come sulla carta (insiemi, parametri, variabili, obiettivo, vincoli). Il generatore lo traduce nel formato del **solutore** (CPLEX, Gurobi, MINOS…).

    - **Modello** (`.mod`) e **dati** (`.dat`) stanno in file diversi → stesso modello, istanze diverse, senza toccare le formule.
    - Il solutore è intercambiabile: scelgo quello adatto (PL, PLI, non lineare).
    - Occhio ai solutori non lineari: partono da un punto iniziale e trovano un ottimo **locale**. Esempio silos: MINOS partendo da 0 si ferma subito a volume 0; con `let x:=1; let y:=1;` trova la soluzione buona.

    → [pagina 6](../teoria/modelli/06-solutori.md)

??? exam "11c. Descrivi il caso della catena del freddo (Sagit): cosa si decide e come è fatto il modello."
    Distribuzione di gelati e surgelati (4 commodity = prodotto × canale) dai nodi di produzione (sourcing) ai centri primari (**CPD**, che esistono già) e da lì ai centri secondari (**CSD**), rispettando la catena del freddo.

    - **Decisioni**: a quale CPD assegnare ogni CSD (\(x_{jh}\) binarie), quanto spedire dal sourcing ai CPD e tra CPD, quanta scorta tenere in ogni CPD mese per mese (continue).
    - **Vincoli**: bilancio delle scorte (scorta di oggi = scorta di ieri + arrivi − consegne − invii ad altri CPD), capacità dei CPD (effettiva ≈ 80% della nominale), produzione smaltita per intero, ogni CSD servito da **un solo** CPD.
    - **Obiettivo**: minimizzare stoccaggio + movimentazione + trasporto.
    - È un **MIP** capacitato, multi-periodo (12 mesi), multi-commodity. Aggregando (un CSD per provincia) si scende a 3.816 variabili (≈ 10% binarie) e 954 vincoli; senza aggregare sarebbero circa 21.000 variabili.

    → [pagina 8](../teoria/modelli/08-localizzazione.md)

??? exam "11d. Turni delle guardie mediche (Bruni & Detti): variabili, vincoli principali, obiettivo."
    - **Variabili**: \(x_{ij}\in\{0,1\}\) = il medico \(i\) copre il turno \(j\) (caso reale: 32 medici × 240 turni = 7.680 binarie); \(y_k, z_k\) = carico massimo del gruppo \(k\).
    - **Vincoli**: copertura dei turni regolari (solo gruppi abilitati) e irregolari; **riposo** dopo ogni turno (finestra di \(\rho_1\) turni; con \(\rho_1\ge1\) si rispettano le 11 h della direttiva UE 2003/88); **weekend distanziati** (\(\rho_2\)); **indisponibilità** (ferie ecc.); carico massimo per alcune categorie; bilanciamento.
    - **Obiettivo** (min-max): \(\min b_1\sum_k y_k+b_2\sum_k z_k\), con \(\sum_j x_{ij}\le y_k\) e \(\sum_j w_jx_{ij}\le z_k\) (turni indesiderati **pesati**) → carico il più uniforme possibile.
    - Risultati: 4 mesi in pochi secondi, 24 mesi in circa 17 minuti; nel gruppo grande lo scarto tra il più e il meno carico passa da 5 turni a 1.

    → [pagina 7](../teoria/modelli/07-sanita.md)

---

## Complessità e TSP

??? exam "12. Definisci le classi P e NP e i problemi NP-completi. Che conseguenze pratiche hanno?"
    - **P**: problemi di decisione risolvibili in tempo polinomiale.
    - **NP**: problemi di decisione le cui istanze "sì" hanno un **certificato verificabile** in tempo polinomiale. \(P\subseteq NP\).
    - **NP-completo**: sta in NP e ogni problema di NP vi si riduce polinomialmente (Cook: SAT).
    - **NP-difficile**: almeno difficile quanto un NP-completo, ma non necessariamente in NP, come le versioni di ottimizzazione.

    Conseguenza: salvo P = NP non esistono algoritmi polinomiali per questi problemi. Si ricorre a metodi esatti enumerativi (branch-and-bound) per istanze piccole, ad algoritmi approssimati, a euristiche e metaeuristiche, o a casi particolari polinomiali. → [pagina 9](../teoria/complessita/09-complessita.md)

??? exam "12b. Che cos'è una riduzione polinomiale? Come si dimostra che un problema è NP-completo?"
    **Riduzione** \(A\le_p B\) = trasformo in tempo polinomiale ogni istanza di \(A\) in un'istanza di \(B\) con la stessa risposta (sì/no). Se so risolvere \(B\) in fretta, so risolvere anche \(A\) → \(B\) è "almeno difficile quanto" \(A\).

    Per dimostrare che \(B\) è NP-completo:

    1. faccio vedere che \(B\in NP\) (un certificato si verifica in tempo polinomiale);
    2. prendo un problema \(A\) già noto NP-completo (SAT, 3-SAT, ciclo hamiltoniano…);
    3. costruisco una riduzione polinomiale \(A\le_p B\).

    Esempio: ciclo hamiltoniano ≤ TSP (decisionale): archi del grafo a costo 1, archi mancanti a costo 2, chiedo un giro di costo \(\le n\).

??? exam "12c. Fai degli esempi di applicazioni del TSP."
    - **Foratura di circuiti stampati (PCB)**: città = fori, distanza = tempo di spostamento della punta (metrica \(L_1\), \(L_2\) o \(L_\infty\) secondo come si muovono i motori).
    - **Scheduling con tempi di setup** su una macchina: città = lavori, \(c_{ij}\) = setup per passare da \(i\) a \(j\).
    - **Prelievo in magazzino** (order picking): città = posizioni da visitare.
    - **Flow shop a 2 macchine senza buffer** (con un nodo fittizio): \(c_{ij}=\max\{0,\,b_i-a_j\}\).
    - **Vehicle routing** (più veicoli con capacità), es. la challenge Amazon sulle rotte di consegna.

    → [pagina 10](../teoria/complessita/10-tsp.md)

??? exam "13. Scrivi due formulazioni PLI del TSP e confrontale."
    Entrambe partono dall'**assegnamento** (un arco uscente e uno entrante per nodo) e aggiungono:

    - **DFJ**: SEC \(\sum_{i\in S}\sum_{j\notin S}x_{ij}\ge1\) per ogni \(S\subset V\). Sono in numero esponenziale ma il rilassamento è **forte**. Si gestiscono generandoli dinamicamente.
    - **MTZ**: variabili d'ordine \(u_i\) e \(u_i-u_j+n\,x_{ij}\le n-1\) per \(i,j\ne1\). È compatta (\(O(n^2)\) vincoli) ma il rilassamento è **debole**.

    → [pagina 10](../teoria/complessita/10-tsp.md), [laboratorio](../laboratorio/ampl-tsp.md)

??? exam "14. Il TSP è approssimabile?"
    Nel caso **generale** no: un algoritmo \(\rho\)-approssimato permetterebbe di decidere se esiste un ciclo hamiltoniano (archi del grafo a costo 1, gli altri a costo enorme), quindi P = NP.

    Nel caso **metrico** (disuguaglianza triangolare) sì: il **doppio albero** è 2-approssimato e **Christofides** è 3/2-approssimato (MST, più matching perfetto minimo sui nodi di grado dispari, ciclo euleriano, scorciatoie).

---

## Euristiche

??? exam "15. Euristica e algoritmo approssimato: che differenza c'è? Come si valuta un'euristica?"
    - Un algoritmo **approssimato** ha una **garanzia a priori** sul caso peggiore (rapporto \(\rho\)).
    - Un'**euristica** non ha garanzie, ma spesso in pratica fa meglio.

    La valutazione si fa in due modi:

    - **a priori**: complessità e, se esiste, rapporto di approssimazione;
    - **a posteriori**, sperimentale: gap rispetto all'ottimo o a un bound, tempi, robustezza, su istanze di diversa dimensione e tipo, con esperimenti riproducibili.

    → [pagina 11](../teoria/euristiche/11-intro-euristiche.md)

??? exam "16. Descrivi le euristiche greedy per lo zaino e la garanzia 1/2."
    Si ordinano gli oggetti per **densità** \(p_i/w_i\) decrescente e si inseriscono finché entrano. Da sola questa greedy può essere arbitrariamente cattiva: un oggetto piccolo e denso blocca un oggetto grande e prezioso.

    Si prende allora il **migliore** tra la soluzione greedy e l'oggetto di profitto massimo. Il rilassamento continuo vale al più greedy + profitto dell'oggetto critico, che è \(\le\) greedy + \(p_{max}\le 2\max\{\text{greedy}, p_{max}\}\). Quindi la soluzione vale almeno \(z^*/2\). → [pagina 12](../teoria/euristiche/12-costruttive.md)

??? exam "17. Euristiche costruttive per il TSP."
    - **Nearest neighbor**: si va sempre alla città più vicina non visitata. È veloce ma tra le peggiori.
    - **Inserimento** (nearest, farthest, cheapest, random): si parte da un piccolo ciclo e si inserisce la città scelta nella posizione di minimo aumento.
    - **Savings** (Clarke-Wright): \(s_{ij}=c_{0i}+c_{0j}-c_{ij}\); si uniscono i giri con il risparmio maggiore.
    - **Alberi ricoprenti**: doppio albero (2), Christofides (3/2).
    - **Metodi geometrici**: inviluppo convesso, sweep, sezioni.

??? exam "18. Ricerca locale: definizioni e mosse per il TSP."
    Si parte da una soluzione, si esplora un **vicinato** \(N(x)\) e ci si sposta su un vicino migliore. La strategia può essere *first improvement* o *best improvement* (*steepest descent*). Ci si ferma in un **ottimo locale**.

    - **2-opt**: si tolgono 2 archi e si riconnette; \(O(n^2)\) vicini, ciascuno valutato in \(O(1)\).
    - **3-opt**: \(O(n^3)\) vicini.
    - **Or-opt**: si sposta un segmento di 1–3 città.

    Limite: l'ottimo locale dipende dalla soluzione iniziale e dal vicinato, da cui il multistart e le metaeuristiche. → [pagina 13](../teoria/euristiche/13-ricerca-locale.md)

??? exam "19. Kernighan-Lin: che cos'è una ricerca a profondità variabile?"
    Per la partizione uniforme di un grafo si costruisce una **sequenza** di scambi di coppie di nodi, ciascuno scelto come il migliore tra i nodi non ancora "bloccati", **anche se peggiora**. Poi si applica il **prefisso** della sequenza con guadagno cumulato massimo. La mossa composta ha profondità variabile: si accettano peggioramenti temporanei dentro una mossa complessivamente migliorativa. Lin-Kernighan applica la stessa idea al TSP.

??? exam "20. Descrivi la Tabu Search. Che cosa sono tabu list, tenure e criterio di aspirazione?"
    A ogni iterazione ci si sposta sul **miglior vicino non tabu**, anche se peggiore, per uscire dai minimi locali.

    - La **tabu list** memorizza **attributi** delle mosse recenti (es. gli archi tolti) e vieta per **tenure** iterazioni le mosse che li ripristinerebbero, così da evitare i cicli.
    - Il **criterio di aspirazione** permette una mossa tabu se porta a una soluzione **migliore della migliore trovata**.
    - Memorie a medio e lungo termine (frequenze) servono per **intensificazione** e **diversificazione**. La *reactive TS* adatta la tenure.
    - Arresto: numero di iterazioni, iterazioni senza miglioramento, tempo.

    → [pagina 14](../teoria/euristiche/14-tabu-search.md)

??? exam "21. Descrivi il Simulated Annealing: regola di accettazione, raffreddamento, convergenza."
    Si sceglie un vicino a caso, con \(\Delta=f(y)-f(x)\):

    - se \(\Delta\le0\) lo si accetta;
    - altrimenti lo si accetta con probabilità \(e^{-\Delta/\theta}\) (regola di Metropolis).

    La temperatura \(\theta\) parte alta (accetta quasi tutto) e scende, per esempio geometricamente \(\theta\leftarrow\alpha\theta\) ogni \(L\) iterazioni. Alla fine il metodo è una ricerca locale.

    In teoria converge all'ottimo globale con raffreddamento logaritmico (lentissimo); in pratica è un'euristica, che va tarata (\(\theta_0\), \(\alpha\), \(L\), arresto). → [pagina 15](../teoria/euristiche/15-simulated-annealing.md)

??? exam "22. Algoritmi genetici: componenti e problemi di rappresentazione per il TSP."
    Una **popolazione** di cromosomi evolve per **generazioni**:

    - **selezione** in base alla fitness (roulette, torneo);
    - **crossover**;
    - **mutazione**;
    - **ricambio** (generazionale, steady-state, elitismo).

    Per le **permutazioni** il crossover a un punto crea figli non ammissibili, con città ripetute. Ci sono tre rimedi:

    - **operatori specifici**: PMX (mappatura tra i segmenti), OX (si conserva l'ordine relativo), crossover greedy;
    - **riparazione o penalità**;
    - **rappresentazione ordinale**, che rende ammissibile qualunque crossover.

    → [pagina 16](../teoria/euristiche/16-genetici.md)

??? exam "23. Quantum Annealing: come si porta un problema su una QPU?"
    1. Si scrive il problema come **QUBO**: \(\min x^\top Qx\), \(x\) binario, senza vincoli. I vincoli diventano **penalità** quadratiche, es. \(P(\sum x_i-1)^2\). Equivalentemente come modello di **Ising** (\(s=2x-1\)).
    2. Il grafo del problema va **immerso** (*embedding*) nella topologia dei qubit: catene di qubit fisici per ogni variabile.
    3. Il sistema evolve dall'Hamiltoniana iniziale a quella del problema. Lo stato a minima energia corrisponde all'ottimo.

    È un'euristica: si fanno molte letture e si tiene la migliore. → [pagina 17](../teoria/euristiche/17-quantum-annealing.md)

??? exam "24. ILS, VNS e GLS: come escono dai minimi locali?"
    - **ILS** agisce sul **punto di partenza**: perturba l'ottimo locale (*kick*), riapplica la ricerca locale e decide con un criterio di accettazione.
    - **VNS** agisce sul **vicinato**: usa vicinati \(N_1,\dots,N_{k_{max}}\). Fa *shaking* in \(N_k\) e ricerca locale: se migliora torna a \(k=1\), altrimenti \(k\leftarrow k+1\). Varianti: VND, RVNS, Basic, General, Skewed, VNDS.
    - **GLS** agisce sull'**obiettivo**: negli ottimi locali penalizza le feature con utilità massima \(c_i/(1+p_i)\) e ricerca sulla funzione \(f+\lambda\sum p_iI_i\).

    → [pagina 18](../teoria/euristiche/18-altre-metaeuristiche-1.md)

??? exam "25. GRASP e ALNS."
    - **GRASP** è un multistart in cui ogni iterazione ha una **costruzione semi-greedy** e una ricerca locale. La costruzione sceglie a caso nella **RCL**: gli elementi con \(c\le c_{min}+\alpha(c_{max}-c_{min})\). \(\alpha=0\) è greedy puro, \(\alpha=1\) casuale.
    - **LNS** distrugge parte della soluzione e la ricostruisce (*destroy/repair*): vicinati grandissimi.
    - **ALNS** usa più operatori di destroy e repair, scelti con probabilità proporzionali a **pesi adattivi** aggiornati in base ai successi. L'accettazione è spesso in stile SA.

??? exam "26. Ant Colony Optimization e Particle Swarm Optimization."
    **ACO.** Ogni formica costruisce una soluzione scegliendo la componente \(c\) con probabilità \(\propto\tau_c^\alpha\eta_c^\beta\), dove \(\tau\) è il feromone e \(\eta\) l'informazione euristica, es. \(1/d\). Poi \(\tau\leftarrow(1-\rho)\tau+\sum_k\Delta\tau^k\), con \(\Delta\tau^k=Q/L_k\) sulle componenti usate. L'evaporazione evita la convergenza prematura.

    **PSO.** \(v_i\leftarrow w v_i+c_1r_1(p_i-x_i)+c_2r_2(g-x_i)\) e \(x_i\leftarrow x_i+v_i\): inerzia, componente cognitiva (migliore personale) e sociale (migliore globale). → [pagina 19](../teoria/euristiche/19-altre-metaeuristiche-2.md)

??? exam "27. Scatter Search e Path Relinking."
    - **Scatter Search** mantiene un piccolo *reference set* di soluzioni **buone e diverse**. Le combina in modo **deterministico**, migliora i risultati con la ricerca locale e aggiorna il reference set.
    - **Path Relinking** esplora il **cammino** tra una soluzione iniziale e una guida: a ogni passo introduce un attributo della guida e valuta le soluzioni intermedie, che spesso sono migliori di entrambe.

??? exam "28. Come si classificano le metaeuristiche?"
    - traiettoria contro popolazione;
    - ispirate o non ispirate alla natura;
    - funzione obiettivo statica o dinamica (GLS);
    - uno o più vicinati (VNS);
    - con o senza memoria (TS sì, SA no).

    Un altro modo di leggerle è il "punto" su cui agiscono per uscire dai minimi locali: soluzione iniziale, vicinato, obiettivo, criterio di accettazione, costruzione, ricombinazione. → [formulario](formulario.md#metaeuristiche-a-confronto)

---

## Casi reali

??? exam "29. Descrivi il caso della raccolta dei campioni biologici."
    Veicoli in più depositi raccolgono campioni dai centri prelievo e li portano al laboratorio centrale, con **finestre temporali** e **vita utile** dei campioni. Negli spoke un campione può essere **stabilizzato**, al più una volta, ottenendo tempo extra. I campioni stabilizzati possono **cambiare veicolo**.

    È un *multi-depot pickup and delivery problem with transfers and time windows* con vincoli di lifetime. Si risolve con un **MILP time-indexed** sulle istanze piccole e con una **ALNS ibrida** sulle istanze reali; la ALNS esplora anche soluzioni non ammissibili penalizzandole. → [pagina 20](../teoria/analytics/20-caso-campioni.md)

??? exam "30. Order batching e routing in magazzino."
    - Il **batching** raggruppa gli ordini in picklist rispettando la capacità del carrello, senza dividere gli ordini.
    - Il **routing** cerca il giro più corto per raccogliere una picklist: è un **TSP**.

    Nel caso reale il magazzino ha una forma non standard e lo stoccaggio è **caotico**: lo stesso articolo si trova in più posizioni e bisogna scegliere quale visitare. L'approccio combina un'euristica di batching con il routing ottimizzato e riduce di circa un terzo il percorso rispetto alla pratica aziendale. → [pagina 21](../teoria/analytics/21-caso-magazzino.md)

---

## Incertezza e rischio

??? exam "31. Elenca i criteri di decisione in condizioni di ignoranza e applicali a una matrice."
    Per costi da minimizzare:

    - **Wald**: \(\min_x\max_\omega f\);
    - **ottimismo**: \(\min\min\);
    - **Hurwicz**: \(\alpha\max+(1-\alpha)\min\);
    - **Laplace**: media;
    - **Savage**: minimo del massimo rammarico \(f(x,\omega)-f^*(\omega)\);
    - **eccedenze**.

    Esempio a pagina 22: Wald sceglie \(x_2\), l'ottimismo \(x_3\), Hurwicz con \(\alpha=0{,}6\) e Laplace \(x_4\), Savage \(x_2\) o \(x_4\).

    **Nessun criterio** soddisfa tutte le proprietà desiderabili. Il rammarico ha il *rank reversal*, Laplace dipende dalla duplicazione degli scenari, Wald e Hurwicz dalla variazione uniforme di uno scenario. → [pagina 22](../teoria/analytics/22-incertezza.md)

??? exam "32. Robustezza assoluta, deviazione robusta, robustezza relativa: definizioni e complessità."
    - **Assoluta**: \(\min_x\max_\omega f(x,\omega)\).
    - **Deviazione**: \(\min_x\max_\omega[f(x,\omega)-f^*(\omega)]\).
    - **Relativa**: la deviazione divisa per \(f^*(\omega)\).

    Il cammino minimo robusto:

    - **a scenari**: NP-hard anche con 2 scenari (Yu e Yang); l'algoritmo dei costi medi garantisce un fattore \(K\);
    - **a intervalli**: la robustezza assoluta è polinomiale (tutti i costi al massimo); la deviazione è NP-hard, ma il punto medio garantisce un fattore 2;
    - **con budget \(\Gamma\)** (Bertsimas–Sim): al più \(\Gamma\) costi peggiorano insieme; resta polinomiale e \(\Gamma\) dosa il pessimismo.

??? exam "33. Criteri in condizioni di rischio: valore atteso, utilità, VaR e CVaR."
    - Il **valore atteso** è neutrale al rischio e con probabilità uguali coincide con Laplace.
    - L'**utilità attesa** con \(u\) concava rappresenta l'**avversione** al rischio.
    - **Media–varianza** (Markowitz): \(E-\lambda\,\mathrm{Var}\).
    - **VaR**: il risultato superato con probabilità \(1-\alpha\).
    - **CVaR**: la media nella coda peggiore. È più informativo del VaR e trattabile in PL.

    Altri modelli: **chance constraints** (vincoli rispettati con una probabilità minima) e **due stadi** (decisione ora e *recourse* dopo aver visto lo scenario). → [pagina 23](../teoria/analytics/23-rischio.md)

??? exam "34. Che cos'è l'EVPI? Calcolalo su un esempio."
    È il valore atteso con informazione perfetta (per ogni scenario si sceglie il meglio) meno il miglior valore atteso senza informazione. È il **massimo** che conviene pagare per una previsione perfetta e coincide con il **rammarico atteso minimo**.

    Esempio della pagina 23: 37,5 − 29,5 = **8**.

??? exam "35. Come si risolve un albero decisionale?"
    I **nodi decisione** (quadrati) scelgono il ramo migliore, i **nodi caso** (cerchi) calcolano il valore atteso. Si procede **a ritroso** (*rollback*) dalle foglie alla radice e si ottiene una **strategia**: cosa fare in ogni nodo decisione raggiungibile.

---

## Analytics

??? exam "36. Descrivi CRISP-DM."
    Sei fasi iterative:

    1. business understanding;
    2. data understanding;
    3. data preparation (di solito la più lunga);
    4. modeling;
    5. evaluation, sia tecnica sia rispetto agli obiettivi di business;
    6. deployment, con monitoraggio.

    Si torna indietro quando serve. → [pagina 24](../teoria/analytics/24-predictive.md)

??? exam "37. Come costruisce un albero di classificazione CART? Come si valuta un classificatore?"
    **Costruzione.** È top-down e **greedy**: a ogni nodo sceglie lo split (variabile e soglia) che minimizza l'impurità, cioè l'indice di **Gini** \(1-\sum_k p_k^2\) pesato sui figli. Poi si fa la potatura contro l'overfitting. Non trova l'albero ottimo, che è NP-hard.

    **Valutazione.** Si usa la **matrice di confusione** su dati di test:

    - accuratezza \((VP+VN)/N\);
    - TPR o recall \(VP/(VP+FN)\);
    - TNR \(VN/(VN+FP)\);
    - precisione \(VP/(VP+FP)\).

    Con classi sbilanciate l'accuratezza inganna.

??? exam "38. Alberi di classificazione ottimi (Bertsimas–Dunn): idea e formulazione."
    L'albero di profondità \(\le D\) si costruisce con un **MIO** che decide **tutti gli split insieme**.

    - **Variabili**: \(d_t\) (il nodo fa uno split), \(a_t\) e \(b_t\) (variabile e soglia), \(z_{it}\) (punto \(i\) nella foglia \(t\)), \(l_t\) (foglia usata), \(c_{kt}\) (etichetta della foglia).
    - **Vincoli big-M** di instradamento sugli antenati sinistri e destri, con un \(\varepsilon\) per la disuguaglianza stretta; numero minimo di punti per foglia; conteggio degli errori \(L_t\).
    - **Obiettivo**: errore di training normalizzato + \(\alpha\cdot\) numero di split.

    Rispetto a CART è più accurato a parità di profondità e non è miope, ma è più costoso. Si parte da CART come soluzione iniziale. → [pagina 25](../teoria/analytics/25-alberi-ottimi.md)

??? exam "39. Algoritmi di approssimazione: definizione, un esempio con dimostrazione, classi."
    - **Rapporto di approssimazione**: \(R_A(I)=\max\{OPT(I)/A(I),\ A(I)/OPT(I)\}\ge1\). Un algoritmo **polinomiale** è **\(\varepsilon\)-approssimante** se \(R_A(I)\le\varepsilon\) per **ogni** istanza. A differenza di un'euristica, la garanzia è **a priori**.
    - **Vertex cover, 2-approssimante**: si prende un arco qualsiasi, si mettono **entrambi** gli estremi nella copertura e si tolgono gli archi incidenti. Gli archi scelti formano un matching \(M\): \(OPT\ge|M|\) e \(|C|=2|M|\), quindi \(|C|\le2\,OPT\).
    - **Classi**: \(PO\subseteq FPTAS\subseteq PTAS\subseteq APX\subseteq NPO\). APX: \(\varepsilon\) costante (vertex cover, TSP metrico 3/2). FPTAS: zaino. TSP generale: nessuna costante se P ≠ NP.

    → [pagina 26](../teoria/analytics/26-approssimazione-online.md)

??? exam "40. Algoritmi online e analisi competitiva: definizioni, problema degli sci, bin packing."
    - **Online**: l'input arriva un pezzo alla volta e si decide senza conoscere il futuro. **\(c\)-competitivo**: \(A(\sigma)\le c\cdot OPT(\sigma)+\alpha\) per ogni sequenza, dove \(OPT\) è l'ottimo **offline**. Si pensa a un **avversario** che sceglie la sequenza peggiore.
    - **Sci**: \(OPT=\min\{B,T\}\). "Affitta \(B-1\) giorni poi compra" costa al più \(2B-1\) contro \(B\): rapporto \(2-1/B\), il migliore tra i deterministici.
    - **Bin packing**: Next Fit \(\le2\,OPT-1\); First Fit \(\le1{,}7\,OPT\); nessun algoritmo online scende sotto circa 1,54.
    - **Limiti**: analisi troppo pessimistica (nel paging LRU e FIFO hanno lo stesso rapporto \(k\)). Alternative: analisi comparativa, aumento delle risorse, avversario diffuso.

    → [pagina 26](../teoria/analytics/26-approssimazione-online.md)

??? exam "41. Il caso della donazione degli organi: come si usano le tre analytics?"
    - **Descriptive**: modello del processo (UML, EPC), statistica delle durate, **Monte Carlo** per la durata totale e i **percorsi critici** (con le medie si sottostima: \(E[\max]\ge\max E\)).
    - **Predictive**: machine learning (alberi, regressione logistica, AdaBoost, reti neurali) per la **probabilità di consenso** dei familiari; le informazioni sui familiari migliorano tutti i modelli.
    - **Prescriptive**: (1) simulazione delle **politiche** (esami prima o dopo il consenso), confronto **tempo–costo** e **dominanza**; (2) **PSUF**: MILP che minimizza il **costo atteso** con scadenza, poi **VaR/CVaR** della durata e frontiera di Pareto costo–rischio.
    - Tutto confluisce in un **DSS** per il centro regionale trapianti.

    → [pagina 27](../teoria/analytics/27-caso-trapianti.md)

??? exam "42. Prescriptive analytics e kidney exchange."
    - **Prescriptive**: dice **che cosa fare**. Parte dalle previsioni, produce regole d'azione chiare e usa il feedback delle azioni. Metodi: programmazione matematica, simulazione, modelli probabilistici, ML, algoritmi evolutivi. Per decidere servono un problema chiaro, dati di qualità, un modello e un DSS.
    - **Kidney exchange**: coppie paziente–donatore incompatibili si scambiano i donatori. Nel grafo (arco \(i\to j\) se il donatore di \(i\) è compatibile con il paziente di \(j\)) si cercano **cicli disgiunti** di lunghezza \(\le L\) (3–4, perché gli interventi sono simultanei) che massimizzano i trapianti: \(\max\sum_c|c|x_c\), \(\sum_{c\ni i}x_c\le1\). Con \(L=2\) è un matching; con \(L\ge3\) è NP-difficile, ma permette più trapianti.

    → [pagina 28](../teoria/analytics/28-conclusioni.md)

---

## Laboratorio (utile anche per lo scritto)

??? exam "43. Spiega la generazione dinamica dei vincoli e perché è corretta."
    1. Si risolve un **master** con un sottoinsieme \(F'\) dei vincoli.
    2. La **separazione** cerca un vincolo di \(F\) violato da \(x^*\).
    3. Se lo trova lo si aggiunge e si risolve di nuovo; altrimenti STOP.

    È corretta per tre ragioni:

    - il master è un rilassamento, quindi dà un bound \(\le z^*\) che migliora a ogni passo;
    - quando nessun vincolo è violato, \(x^*\) è ammissibile e quindi ottima;
    - termina perché \(F\) è finita.

    Esempio: i SEC del TSP. → [laboratorio](../laboratorio/ampl-tsp.md)
