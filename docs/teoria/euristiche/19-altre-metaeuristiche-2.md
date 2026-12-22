# 19 · Altre metaeuristiche (2): metodi a popolazione

!!! abstract "In breve"
    - **Metodi a popolazione** = faccio evolvere un **insieme** di soluzioni, non una sola.
    - **Metodi di ricombinazione**: deterministici (**Scatter Search**, **Path Relinking**) o stocastici (algoritmi genetici/memetici, strategie evolutive).
    - **Swarm intelligence** (intelligenza dello sciame):
        - **Ant Colony Optimization**: ogni formica costruisce una soluzione guidata da **feromone** + euristica; il feromone evapora e si rinforza;
        - **Particle Swarm Optimization**: particelle con velocità = inerzia + spinta verso il proprio record + spinta verso il record dello sciame;
        - **Artificial Bee Colony**: api operaie, osservatrici, esploratrici.

*Lezione 21 — mar 17/11/2026*

---

## Panoramica

Tanti metodi a popolazione copiano processi naturali: l'evoluzione delle specie, il comportamento di gruppo di animali (formiche, api, stormi), il sistema immunitario, le gocce d'acqua…

**Metodi di ricombinazione**, schema generale:

1. costruisco una popolazione iniziale;
2. a ogni generazione **scelgo** piccoli gruppi di individui (di solito 1 o 2);
3. applico **mutazione** e **ricombinazione**;
4. raccolgo i nuovi individui e decido se **accettarli** (e in quante copie) → nuova popolazione.

Due famiglie:

- **deterministici**: Scatter Search, Path Relinking;
- **non deterministici**: algoritmi genetici, algoritmi **memetici** (GA + ricerca locale), strategie evolutive.

**Evolutionary computation**: strategie evolutive (Rechenberg, 1973), algoritmi genetici (Holland, 1975), programmazione evolutiva e programmazione genetica sono tutti **algoritmi evolutivi** (ispirati a Darwin). I GA sono la sottoclasse più famosa.

---

## Scatter Search

Approccio evolutivo **deterministico** (Glover).

- Idea: **combino vettori** di soluzioni per catturare informazioni che le soluzioni da sole non hanno (in origine: combinare vincoli in **vincoli surrogati**).
- Uso euristiche per valutare e migliorare le combinazioni.
- Obiettivo: una raccolta di soluzioni **buone** e il più possibile **diverse**.

```text
Scatter Search
  1. Diversification Generation: genera una popolazione iniziale di soluzioni diverse
  2. Improvement: migliora ogni soluzione con un'euristica di scambio
  3. Reference Set Update: R = B ∪ D
       B = le migliori soluzioni (qualità)
       D = le soluzioni più lontane tra loro e da B (diversità; es. distanza di Hamming)
  4. per ogni coppia (x, y) in B × (B ∪ D):
       Solution Combination: ricombina x e y → z
       Improvement: migliora z → z'
       se z' ∉ B ed è migliore della peggiore di B → la sostituisce
       se z' ∉ D ed è più lontana della più vicina di D → la sostituisce
  5. stop quando R non cambia più
```

| I 5 metodi | Cosa fanno |
|---|---|
| **Diversification Generation** | conta la **diversità**, non la qualità; spesso specifico del problema; popolazione ≤ 100 o \(5\,\lvert R\rvert \); deterministico o in parte casuale |
| **Improvement** | ricerca locale (steepest descent); deve saper gestire anche soluzioni **non ammissibili** |
| **Reference Set Update** | \(\lvert R\rvert \) di solito **< 20**: \(b_1\) migliori + \(b_2\) più distanti |
| **Subset Generation** | quali sottoinsiemi di \(R\) combinare: prima tutte le coppie (tipo 1), poi terne = coppia + la migliore soluzione che non c'è (tipo 2), poi quaterne (tipo 3)… |
| **Solution Combination** | combinazioni **strutturate e pesate**, che dipendono dalla rappresentazione; può dare più soluzioni, anche non ammissibili |

**Combinazione tipica** (soluzioni viste come sottoinsiemi):

1. parto da \(z := x\cap y\) (gli elementi in comune);
2. aggiungo elementi presi **alternativamente** a caso da \(x\setminus y\) e da \(y\setminus x\) finché \(z\) è ammissibile;
3. se serve, una **repair procedure** sistema \(z\).

Da ricordare: ricombinare in **B×B** → **intensifica**; in **B×D** → **diversifica**.

**Cosa la distingue**:

- è deterministica (GRASP e GA invece sono stocastici);
- unisce intensificazione (soluzioni di qualità) e diversificazione (soluzioni diverse);
- le combinazioni sono **strutturate**, non a caso;
- si integra bene con TS e Path Relinking.

---

## Path Relinking

Si usa ovunque abbia una popolazione di soluzioni, spesso come **intensificazione finale**.

**Idea**: tra due buone soluzioni forse ce n'è una migliore "in mezzo" → trasformo **gradualmente** una soluzione nell'altra e guardo cosa trovo per strada.

```text
Path Relinking (dato il vicinato N di un'euristica di scambio ausiliaria)
  R := soluzioni d'élite trovate dall'euristica
  per ogni coppia x, y in R:
    z(0) := x
    repeat  z(k+1) := argmin_{z ∈ N(z(k))} d(z, y)    # mossa che avvicina di più a y
            (a parità di distanza, la migliore per f)
    until z(k) = y
    z*_xy := migliore soluzione lungo il cammino
    se z*_xy ∉ R ed è migliore della peggiore di R → la inserisce in R
```

Perché funziona:

- i cammini collegano soluzioni buone → **intensificazione**;
- in genere sono **diversi** da quelli già esplorati dall'euristica (soprattutto se gli estremi sono lontani).

Strategie: *forward* (dalla peggiore alla migliore), *backward*, *mixed* (da entrambe le parti), *truncated*.

??? example "Path relinking sullo zaino 0-1 (esempio mio)"
    Capacità 13; profitti (5, 3, 9, 2), pesi (5, 5, 6, 2). Soluzioni d'élite \(x=(1,1,0,0)\) (peso 10, profitto 8) e \(y=(0,0,1,1)\) (peso 8, profitto 11).
    Mossa = cambio un bit in cui \(z\) è diverso da \(y\) (ogni mossa riduce di 1 la distanza di Hamming); tra le mosse ammissibili scelgo la più profittevole.

    | passo | \(z\) | peso | profitto |
    |---|---|---|---|
    | 0 | (1, 1, 0, 0) = \(x\) | 10 | 8 |
    | 1 | (1, 1, 0, 1) | 12 | 10 |
    | 2 | (1, 0, 0, 1) (aggiungere l'oggetto 3 sforerebbe: peso 18) | 7 | 7 |
    | 3 | **(1, 0, 1, 1)** | 13 | **16** |
    | 4 | (0, 0, 1, 1) = \(y\) | 8 | 11 |

    Lungo il cammino trovo **16**, meglio di entrambi gli estremi (ed è l'ottimo dell'istanza).

---

## Ant Colony Optimization (ACO)

**Da dove viene**: una colonia di formiche, senza un capo e senza vedere il percorso, trova la strada più breve tra nido e cibo.

1. All'inizio le formiche partono su tutti i percorsi: senza feromone ognuna sceglie a caso.
2. Muovendosi ogni formica lascia **feromone**; a un bivio sceglie a caso ma preferisce le tracce più intense.
3. Sul percorso breve si va e si torna prima → passando di nuovo, le formiche rinforzano quella traccia più in fretta.
4. Il feromone **evapora** → le tracce poco usate si indeboliscono e spariscono.

--8<-- "fig/aco.svg"

Nessuna formica conosce il percorso migliore: lo trova la colonia, comunicando **in modo indiretto** attraverso l'ambiente (**stigmergia**).

**Tappe**:

- 1992: Dorigo, tesi di dottorato al Politecnico di Milano → nasce l'Ant System;
- 1996: Dorigo, Maniezzo e Colorni applicano l'Ant System al TSP;
- 1999: Dorigo e Di Caro definiscono la metaeuristica ACO.

È una metaeuristica **costruttiva a popolazione** della famiglia **swarm intelligence** (come PSO e ABC). Oggi si usa per TSP, instradamento di veicoli, scheduling, routing nelle reti.

| Colonia | Algoritmo |
|---|---|
| formica | agente che costruisce una soluzione passo passo |
| percorso nido-cibo | soluzione (es. un tour) |
| tratto del percorso | componente (es. un arco) |
| feromone | valore \(\tau\) del componente: **memoria condivisa** di quanto è stato utile |
| percorso più breve | soluzione migliore |
| evaporazione | \(\tau\) cala a ogni iterazione (dimentico le scelte cattive) |

In più la formica artificiale usa un'**informazione euristica** \(\eta\) (es. la vicinanza) e si ricorda i passi già fatti.

### Elementi da definire

1. **componenti** = i pezzi con cui costruisco una soluzione (archi nel TSP, oggetti nello zaino), ognuno con un feromone \(\tau\), all'inizio uguale per tutti: \(\tau_0\);
2. **euristica** \(\eta\) = quanto un componente sembra buono "a colpo d'occhio", senza memoria (TSP: \(\eta=1/d\), città vicina; zaino: \(\eta=p/w\));
3. **scelte ammissibili** \(N_k\) = componenti che la formica \(k\) può ancora aggiungere senza violare vincoli (TSP: città non ancora visitate);
4. **parametri**: \(m\) formiche, \(\alpha\) peso del feromone, \(\beta\) peso dell'euristica, \(\rho\) evaporazione, \(Q\) quantità di feromone.

### Regola di scelta

Feromone ed euristica insieme:

\[
p_c=\frac{\tau_c^{\alpha}\,\eta_c^{\beta}}{\sum_{j\in N_k}\tau_j^{\alpha}\,\eta_j^{\beta}}
\]

- \(\beta=0\): conta solo l'esperienza della colonia; \(\alpha=0\): conta solo l'euristica → greedy randomizzato (come GRASP);
- la scelta resta **casuale**: anche un componente poco promettente può uscire.

??? example "Una formica in A (numeri miei)"
    \(\tau=1\) su tutti gli archi, \(\alpha=\beta=1\); distanze da A: B 3, C 6, D 4.
    \(\eta\) = 0.333, 0.167, 0.25 (somma 0.75) → \(p_B=44\%\), \(p_C=22\%\), \(p_D=33\%\).
    B è la più probabile (è la più vicina), ma anche C e D possono uscire.

### Aggiornamento del feromone

Prima evapora, poi si rinforza:

\[
\tau_c \leftarrow (1-\rho)\,\tau_c + \sum_{k}\Delta\tau_c^k,\qquad
\Delta\tau_c^k=\begin{cases} Q/L_k & \text{se la formica } k \text{ ha usato } c\\ 0 & \text{altrimenti}\end{cases}
\]

- **evaporazione**: ogni \(\tau\) perde la frazione \(\rho\) → le scelte che nessuno ripete si dimenticano;
- **rinforzo**: più forte quanto più la soluzione è buona (\(L_k\) piccolo) e quante più formiche usano quel componente;
- varianti: rinforzo solo la **migliore dell'iterazione** o la **migliore finora** → più intensificazione;
- \(\rho\) **grande**: la colonia dimentica in fretta ed esplora; \(\rho\) **piccolo**: si fissa presto su poche scelte.

??? example "Un aggiornamento"
    \(\rho=0.5\), \(Q=10\), \(\tau=1\) ovunque; due formiche con giri lunghi 20 e 25.

    - arco usato da entrambe: \(0.5+10/20+10/25=1.4\);
    - usato solo dalla prima: \(0.5+0.5=1.0\);
    - non usato da nessuna: \(0.5\).

### Schema

```text
ACO
  inizializza τ := τ0 su tutti i componenti
  repeat
    ogni formica costruisce una soluzione con la regola di scelta
    valuta le soluzioni (opzionale: ricerca locale); aggiorna la migliore
    aggiorna τ: evaporazione + rinforzo
  until arresto
```

Differenza con GRASP: anche qui ogni iterazione costruisce soluzioni con scelte greedy randomizzate, ma qui le **probabilità imparano** dalle iterazioni precedenti grazie a \(\tau\).

- **ACO per il TSP**: componenti = archi, \(\eta_{ij}=1/d_{ij}\), ammissibili = città non visitate, rinforzo \(Q/L_k\) sugli archi del giro.
- **Zaino**: componenti = oggetti, \(\eta=p/w\), ammissibili = oggetti che entrano ancora, rinforzo proporzionale al profitto.

---

## Particle Swarm Optimization (PSO)

Kennedy e Eberhart (1995), ispirata a stormi di uccelli e banchi di pesci. I modelli originali vengono dalla computer graphics, con tre regole: **separazione**, **allineamento**, **coesione**, e nessun capo.
Nella PSO resta l'idea "ognuno imita gli altri", semplificata: ogni **particella** (una soluzione completa che si muove nello spazio) guarda il **proprio record** e il **record dello sciame**.

La **velocità** (direzione e lunghezza del passo) è la somma di tre spinte, con piccoli disturbi casuali:

1. **inerzia**: continuo nella direzione che avevo;
2. **componente cognitiva**: torno verso il mio miglior punto \(p_i\);
3. **componente sociale**: vado verso il miglior punto dello sciame \(g\).

\[
v_i \leftarrow w\,v_i + c_1 r_1\,(p_i-x_i) + c_2 r_2\,(g-x_i),\qquad x_i\leftarrow x_i+v_i
\]

--8<-- "fig/pso.svg"

```text
PSO
  inizializza posizioni e velocità casuali
  repeat
    valuta ogni particella; aggiorna record personale p_i e dello sciame g
    calcola la velocità (inerzia + cognitiva + sociale) e muovi ogni particella
  until arresto
```

Da ricordare:

- rispetto al SA esplora **più zone in parallelo**; rischio: **convergenza prematura** se le particelle si ammassano troppo presto;
- differenza con ACO: la formica **costruisce** la soluzione pezzo per pezzo, la particella **è già** una soluzione completa che si sposta → naturale per variabili **continue**.

---

## Artificial Bee Colony (ABC)

Karaboga e Basturk (2007). Fonte di cibo = soluzione; nettare = qualità della soluzione. Tre ruoli:

1. **api operaie**: ognuna è legata a una fonte, prova una soluzione **vicina** e la tiene se è migliore (sfrutta), poi comunica la qualità alle altre con la **waggle dance**;
2. **api osservatrici**: restano nell'alveare e scelgono una fonte con probabilità **proporzionale alla qualità**;
3. **api esploratrici**: una fonte che non migliora da troppo tempo (esaurita) la **abbandono** e la sostituisco con una a caso.

Si ripete fino al criterio di arresto. Operaie e osservatrici **intensificano**, le esploratrici **diversificano**.

**Bees Algorithm** (Pham et al., 2005):

1. soluzioni iniziali a caso, valuto la fitness;
2. scelgo i **siti** migliori per la ricerca nel vicinato;
3. mando molte api attorno ai siti migliori e poche attorno agli altri; le api rimaste esplorano a caso;
4. per ogni sito tengo l'ape migliore; ripeto.

---

## Mappa storica

| Metodi a traiettoria | Metodi a popolazione |
|---|---|
| Simulated Annealing (1983) | Evolutionary Programming (1962) |
| Tabu Search (1986) | Strategie evolutive (1973) |
| GRASP (1989) | Algoritmi genetici (1975) |
| Guided Local Search (1995) | Ant Colony Optimization (1992) |
| Variable Neighborhood Search (1997) | Particle Swarm Optimization (1995), Differential Evolution (1995) |
| Iterated Local Search (1999) | EDA (1996), Adaptive Memory Programming (1997), Scatter Search / Path Relinking (1999), Honey-Bees Mating (2005) |

Riferimento di sintesi: Blum e Roli, *Metaheuristics in combinatorial optimization: overview and conceptual comparison*, ACM Computing Surveys, 2003.

---

## Verifica

??? exam "Descrivi la Scatter Search e i suoi cinque metodi."
    Metaeuristica a popolazione deterministica. Diversification Generation (soluzioni diverse), Improvement (ricerca locale), Reference Set Update (R = B migliori ∪ D più diverse), Subset Generation (coppie, terne…), Solution Combination (combinazioni strutturate, es. intersezione + elementi alternati). Si ferma quando R non cambia. B×B intensifica, B×D diversifica.

??? exam "Che cos'è il Path Relinking?"
    Ho un insieme di soluzioni d'élite. Per ogni coppia costruisco un cammino nel vicinato che trasforma la prima nella seconda, scegliendo a ogni passo la mossa che riduce di più la distanza (a parità, la migliore per f). La migliore soluzione del cammino entra nell'élite se è migliore della peggiore. Serve a intensificare.

??? exam "Spiega l'ACO: regola di scelta e aggiornamento del feromone."
    Ogni formica costruisce una soluzione scegliendo il componente c, tra quelli ammissibili, con probabilità proporzionale a τ_c^α η_c^β. A fine iterazione il feromone evapora (τ ← (1−ρ)τ) e si rinforza di Q/L_k sui componenti usati. α e β pesano esperienza ed euristica; ρ regola quanto si dimentica.

??? exam "Che differenza c'è tra ACO e GRASP? E tra ACO e PSO?"
    GRASP costruisce con scelte greedy randomizzate indipendenti da un'iterazione all'altra (senza memoria); ACO usa il feromone come memoria che cambia le probabilità nel tempo. ACO costruisce le soluzioni componente per componente; nella PSO ogni particella è già una soluzione completa che si sposta nello spazio (adatta al continuo).

??? exam "Descrivi la PSO."
    Popolazione di particelle con posizione e velocità. La velocità è la somma di inerzia, attrazione verso il miglior punto personale e attrazione verso il miglior punto dello sciame (con coefficienti casuali). Esplora più zone in parallelo ma può convergere troppo presto.

??? exam "Quali sono i ruoli delle api nell'ABC?"
    Operaie (sfruttano il vicinato della propria fonte), osservatrici (scelgono le fonti in proporzione alla qualità), esploratrici (sostituiscono le fonti esaurite con fonti a caso). Le prime due intensificano, le esploratrici diversificano.
