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

Molti metodi a popolazione si ispirano a processi naturali: evoluzione delle specie, comportamento collettivo di animali (formiche, api, stormi), sistema immunitario, gocce d'acqua…

**Metodi di ricombinazione** (schema generale): si costruisce un insieme iniziale; a ogni generazione si **selezionano** sottoinsiemi di individui (di solito 1 o 2), si applicano **mutazione** e **ricombinazione**, si raccolgono i nuovi individui e si decide se **accettarli** (e in quante copie) → nuova popolazione.

- **Deterministici**: Scatter Search, Path Relinking.
- **Non deterministici**: algoritmi genetici, algoritmi **memetici** (GA + ricerca locale), strategie evolutive.

**Evolutionary computation**: strategie evolutive (Rechenberg, 1973), algoritmi genetici (Holland, 1975), programmazione evolutiva e programmazione genetica sono tutti **algoritmi evolutivi** (ispirati a Darwin); i GA ne sono la sottoclasse più nota.

---

## Scatter Search

Approccio evolutivo **deterministico** (Glover): combina **vettori** di soluzioni per catturare informazioni che le singole soluzioni non contengono separatamente (in origine: combinare vincoli in **vincoli surrogati**); usa euristiche per valutare e migliorare le combinazioni.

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

| Componente | Caratteristiche |
|---|---|
| **Diversification Generation** | conta la **diversità**, non la qualità; spesso specifico del problema; popolazione ≤ 100 o \(5\,|R|\); deterministico o in parte casuale |
| **Improvement** | ricerca locale (steepest descent); deve gestire anche soluzioni **non ammissibili** |
| **Reference Set Update** | \(|R|\) di solito **< 20**: \(b_1\) migliori + \(b_2\) più distanti |
| **Subset Generation** | sottoinsiemi di \(R\) da combinare: prima tutte le coppie (tipo 1), poi terne = coppia + la migliore soluzione non presente (tipo 2), poi quaterne (tipo 3)… |
| **Solution Combination** | combinazioni **strutturate e pesate**, dipendenti dalla rappresentazione; può dare più soluzioni, anche non ammissibili |

**Combinazione tipica** (soluzioni come sottoinsiemi): \(z := x\cap y\); poi si aggiungono elementi presi **alternativamente** a caso da \(x\setminus y\) e \(y\setminus x\) finché \(z\) è ammissibile (se serve, una **repair procedure**).
**B×B** → **intensifica**; **B×D** → **diversifica**.

**Tratti distintivi**: deterministica (GRASP e GA sono stocastici); unisce intensificazione (soluzioni di qualità) e diversificazione (soluzioni diverse); combinazioni **strutturate**, non casuali; si integra con TS e Path Relinking.

---

## Path Relinking

Si applica ovunque si disponga di una popolazione (spesso come **intensificazione finale**). **Idea**: tra due buone soluzioni forse ce n'è una migliore "nel mezzo" → si trasforma **gradualmente** una soluzione nell'altra.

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

I cammini collegano buone soluzioni (→ **intensificazione**) e sono in genere **diversi** da quelli già esplorati (soprattutto se gli estremi sono lontani). Strategie: *forward* (dalla peggiore alla migliore), *backward*, *mixed* (da entrambe le parti), *truncated*.

??? example "Path relinking sullo zaino 0-1"
    Capacità 13; profitti (5, 3, 9, 2), pesi (5, 5, 6, 2). Soluzioni d'élite \(x=(1,1,0,0)\) (peso 10, profitto 8) e \(y=(0,0,1,1)\) (peso 8, profitto 11). Mossa = cambiare un bit in cui \(z\) differisce da \(y\) (ogni mossa riduce la distanza di Hamming di 1); tra le mosse ammissibili si sceglie la più profittevole.

    | passo | \(z\) | peso | profitto |
    |---|---|---|---|
    | 0 | (1, 1, 0, 0) = \(x\) | 10 | 8 |
    | 1 | (1, 1, 0, 1) | 12 | 10 |
    | 2 | (1, 0, 0, 1) (aggiungere l'oggetto 3 sforerebbe: peso 18) | 7 | 7 |
    | 3 | **(1, 0, 1, 1)** | 13 | **16** |
    | 4 | (0, 0, 1, 1) = \(y\) | 8 | 11 |

    Lungo il cammino si trova **16**, migliore di entrambi gli estremi (ed è l'ottimo dell'istanza).

---

## Ant Colony Optimization (ACO)

**Ispirazione**: una colonia di formiche, senza capo e senza vedere il percorso, trova la strada più breve nido–cibo. Ogni formica lascia **feromone**; ai bivi sceglie a caso ma preferisce tracce intense; sul percorso breve si va e si torna prima → la traccia si rinforza più in fretta; il feromone **evapora** → le tracce poco usate spariscono. Comunicazione indiretta tramite l'ambiente: **stigmergia**.

**Tappe**: Dorigo, tesi di dottorato 1992 (Ant System); Dorigo, Maniezzo e Colorni 1996 (Ant System per il TSP); Dorigo e Di Caro 1999 (metaeuristica ACO). È una metaeuristica **costruttiva a popolazione** della famiglia **swarm intelligence**.

| Colonia | Algoritmo |
|---|---|
| formica | agente che costruisce una soluzione passo passo |
| percorso nido-cibo | soluzione (es. un tour) |
| tratto del percorso | componente (es. un arco) |
| feromone | valore \(\tau\) del componente: **memoria condivisa** di quanto è stato utile |
| percorso più breve | soluzione migliore |
| evaporazione | \(\tau\) diminuisce a ogni iterazione (dimenticare le scelte cattive) |

In più la formica artificiale usa un'**informazione euristica** \(\eta\) e ricorda i passi già fatti.

### Elementi da definire

1. **componenti** e feromone \(\tau\) (all'inizio \(\tau_0\) per tutti);
2. **euristica** \(\eta\): bontà "a colpo d'occhio" (TSP: \(\eta=1/d\); zaino: \(\eta=p/w\));
3. **scelte ammissibili** \(N_k\) per la formica \(k\) (TSP: città non visitate);
4. **parametri**: \(m\) formiche, \(\alpha\) peso del feromone, \(\beta\) peso dell'euristica, \(\rho\) evaporazione, \(Q\) quantità di feromone.

### Regola di scelta

\[
p_c=\frac{\tau_c^{\alpha}\,\eta_c^{\beta}}{\sum_{j\in N_k}\tau_j^{\alpha}\,\eta_j^{\beta}}
\]

- \(\beta=0\): conta solo l'esperienza della colonia; \(\alpha=0\): solo l'euristica → greedy randomizzato (come GRASP);
- la scelta resta **casuale**: anche un componente poco promettente può uscire.

??? example "Una formica in A"
    \(\tau=1\) su tutti gli archi, \(\alpha=\beta=1\); distanze da A: B 3, C 6, D 4.
    \(\eta\) = 0.333, 0.167, 0.25 (somma 0.75) → \(p_B=44\%\), \(p_C=22\%\), \(p_D=33\%\). B è la più probabile (la più vicina), ma C e D possono uscire.

### Aggiornamento del feromone

\[
\tau_c \leftarrow (1-\rho)\,\tau_c + \sum_{k}\Delta\tau_c^k,\qquad
\Delta\tau_c^k=\begin{cases} Q/L_k & \text{se la formica } k \text{ ha usato } c\\ 0 & \text{altrimenti}\end{cases}
\]

- **evaporazione**: ogni \(\tau\) perde la frazione \(\rho\) → si dimenticano le scelte non ripetute;
- **rinforzo**: tanto più forte quanto più la soluzione è buona (\(L_k\) piccolo) e quante più formiche usano il componente;
- varianti: rinforza solo la **migliore dell'iterazione** o la **migliore finora** (più intensificazione);
- \(\rho\) **grande**: si dimentica in fretta, si esplora; \(\rho\) **piccolo**: ci si fissa presto su poche scelte.

??? example "Un aggiornamento"
    \(\rho=0.5\), \(Q=10\), \(\tau=1\) ovunque; due formiche con giri di lunghezza 20 e 25.
    Arco usato da entrambe: \(0.5+10/20+10/25=1.4\); usato solo dalla prima: \(0.5+0.5=1.0\); da nessuna: \(0.5\).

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

Come in GRASP ogni iterazione costruisce soluzioni con scelte greedy randomizzate, ma qui le **probabilità imparano** dalle iterazioni precedenti tramite \(\tau\).
**ACO per il TSP**: componenti = archi, \(\eta_{ij}=1/d_{ij}\), ammissibili = città non visitate, rinforzo \(Q/L_k\) sugli archi del tour. **Zaino**: componenti = oggetti, \(\eta=p/w\), ammissibili = oggetti che entrano ancora, rinforzo proporzionale al profitto.

---

## Particle Swarm Optimization (PSO)

Kennedy e Eberhart (1995), ispirata a stormi di uccelli e banchi di pesci (modelli nati in computer graphics: **separazione**, **allineamento**, **coesione**, nessun capo). Nella PSO resta l'idea "ognuno imita gli altri", semplificata: ogni **particella** (soluzione completa che si muove nello spazio) guarda il **proprio record** e il **record dello sciame**.

La **velocità** (direzione e lunghezza del passo) è la somma di tre spinte, con piccoli disturbi casuali:

1. **inerzia**: continuare nella direzione attuale;
2. **componente cognitiva**: tornare verso il proprio miglior punto \(p_i\);
3. **componente sociale**: andare verso il miglior punto dello sciame \(g\).

\[
v_i \leftarrow w\,v_i + c_1 r_1\,(p_i-x_i) + c_2 r_2\,(g-x_i),\qquad x_i\leftarrow x_i+v_i
\]

```text
PSO
  inizializza posizioni e velocità casuali
  repeat
    valuta ogni particella; aggiorna record personale p_i e dello sciame g
    calcola la velocità (inerzia + cognitiva + sociale) e muovi ogni particella
  until arresto
```

Rispetto al SA esplora **più regioni in parallelo**; rischio: **convergenza prematura** se le particelle si concentrano troppo presto. Differenza con ACO: la formica **costruisce** pezzo per pezzo, la particella **è già** una soluzione completa che si sposta → naturale per variabili **continue**.

---

## Artificial Bee Colony (ABC)

Karaboga e Basturk (2007). Fonte di cibo = soluzione; nettare = qualità. Tre ruoli:

1. **api operaie**: ognuna legata a una fonte, provano una soluzione **vicina** e la tengono se migliore (sfruttano), poi ne condividono la qualità con la **waggle dance**;
2. **api osservatrici**: restano nell'alveare e scelgono una fonte con probabilità **proporzionale alla qualità**;
3. **api esploratrici**: una fonte che non migliora da troppo tempo (esaurita) viene **abbandonata** e sostituita da una casuale.

Operaie e osservatrici **intensificano**, le esploratrici **diversificano**.

**Bees Algorithm** (Pham et al., 2005): soluzioni iniziali casuali; si scelgono i **siti** migliori; molte api cercano attorno ai siti migliori, poche attorno agli altri, le restanti esplorano a caso; per ogni sito si tiene la migliore.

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
    Metaeuristica a popolazione deterministica: Diversification Generation (soluzioni diverse), Improvement (ricerca locale), Reference Set Update (R = B migliori ∪ D più diverse), Subset Generation (coppie, terne…), Solution Combination (combinazioni strutturate, es. intersezione + elementi alternati). Si ferma quando R non cambia. B×B intensifica, B×D diversifica.

??? exam "Che cos'è il Path Relinking?"
    Dato un insieme di soluzioni d'élite, per ogni coppia si costruisce un cammino nel vicinato che trasforma la prima nella seconda scegliendo a ogni passo la mossa che più riduce la distanza (a parità, la migliore per f); la migliore soluzione del cammino entra nell'élite se è migliore della peggiore. Serve a intensificare.

??? exam "Spiega l'ACO: regola di scelta e aggiornamento del feromone."
    Ogni formica costruisce una soluzione scegliendo il componente c con probabilità proporzionale a τ_c^α η_c^β tra quelli ammissibili. A fine iterazione il feromone evapora (τ ← (1−ρ)τ) e si rinforza sui componenti usati di Q/L_k. α, β pesano esperienza ed euristica; ρ regola l'oblio.

??? exam "Che differenza c'è tra ACO e GRASP? E tra ACO e PSO?"
    GRASP costruisce con scelte greedy randomizzate indipendenti tra iterazioni (senza memoria); ACO usa il feromone come memoria che modifica le probabilità nel tempo. ACO costruisce soluzioni componente per componente; nella PSO ogni particella è una soluzione completa che si sposta nello spazio (adatta al continuo).

??? exam "Descrivi la PSO."
    Popolazione di particelle con posizione e velocità; la velocità è la somma di inerzia, attrazione verso il miglior punto personale e verso il miglior punto dello sciame (con coefficienti casuali). Esplora più zone in parallelo ma può convergere prematuramente.

??? exam "Quali sono i ruoli delle api nell'ABC?"
    Operaie (sfruttano il vicinato della propria fonte), osservatrici (scelgono le fonti in proporzione alla qualità), esploratrici (sostituiscono le fonti esaurite con fonti casuali). Le prime due intensificano, le esploratrici diversificano.
