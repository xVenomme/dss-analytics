# Algoritmi euristici e metaeuristiche

!!! abstract "In questa sezione"
    La parte più ampia del corso. Che cos'è un'euristica e come si **valuta**; le euristiche **costruttive** (greedy, inserimento, savings, alberi ricoprenti); la **ricerca locale** (2-opt, 3-opt, Or-opt, Kernighan-Lin); le **metaeuristiche** a traiettoria (Tabu Search, Simulated Annealing, ILS, VNS, GLS, GRASP, LNS/ALNS) e a popolazione (algoritmi genetici, Scatter Search, Path Relinking, ACO, PSO, ABC); il **Quantum Annealing**.

| Lez. | Pagina | Cosa devi saper fare all'esame |
|---|---|---|
| 13 | [Introduzione agli algoritmi euristici](11-intro-euristiche.md) | definire euristica vs algoritmo approssimato; valutazione a priori e a posteriori; come si progetta un esperimento |
| 13–14 | [Euristiche costruttive](12-costruttive.md) | greedy per il knapsack (e la garanzia 1/2); nearest neighbor e inserimenti; savings; doppio albero (2) e Christofides (3/2) |
| 14–15 | [Ricerca locale](13-ricerca-locale.md) | definire vicinato e ottimo locale; first vs best improvement; 2-opt, 3-opt, Or-opt; Kernighan-Lin |
| 16 | [Tabu Search](14-tabu-search.md) | tabu list, tenure, attributi, aspirazione, intensificazione e diversificazione; **eseguire a mano** qualche iterazione |
| 16–17 | [Simulated Annealing](15-simulated-annealing.md) | regola di Metropolis, temperatura e raffreddamento, convergenza; **eseguire a mano** con numeri casuali dati |
| 17, 19 | [Algoritmi genetici](16-genetici.md) | rappresentazione, selezione, crossover (anche PMX e OX per il TSP), mutazione, gestione dei figli non ammissibili |
| 18 | [Quantum Annealing](17-quantum-annealing.md) | QUBO e penalità, Ising, embedding sulla QPU |
| 19–21 | [Altre metaeuristiche (1)](18-altre-metaeuristiche-1.md) | ILS, VNS e varianti, DLS/GLS, GRASP, LNS/ALNS; classificazione delle metaeuristiche |
| 21 | [Altre metaeuristiche (2)](19-altre-metaeuristiche-2.md) | Scatter Search, Path Relinking, ACO, PSO, ABC |

!!! tip "Come studiare questa sezione"
    1. Per ogni metaeuristica sappi dire **come esce dai minimi locali** (soluzione iniziale, vicinato, obiettivo, criterio di accettazione, costruzione, popolazione).
    2. Allenati sugli **esempi numerici**: le domande d'esame chiedono spesso di "eseguire qualche passo".
    3. Usa la tabella comparativa nel [formulario](../../esame/formulario.md#metaeuristiche-a-confronto).
