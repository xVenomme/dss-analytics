# 18 · Altre metaeuristiche (1): metodi a traiettoria

!!! abstract "In breve"
    - Per uscire dai minimi locali posso agire su:
        - la **soluzione iniziale** → multi-start, **ILS**;
        - il **vicinato** → **VNS**;
        - la **funzione obiettivo** → **DLS**, **GLS**;
        - il **criterio di scelta** → SA, TS;
        - la **costruzione** → **GRASP**;
        - oppure uso **vicinati enormi** → **LNS/ALNS**.
    - Classificazione delle metaeuristiche (5 criteri): traiettoria vs popolazione, ispirate o no alla natura, obiettivo statico vs dinamico, uno o più vicinati, con o senza memoria.

*Lezioni 19–21 — mar 3/11, mer 4/11 e mar 17/11/2026*

---

## Riassunto: come uscire dai minimi locali

La ricerca locale si blocca nei minimi locali. Due strade:

- **ripetere** la ricerca da altre soluzioni iniziali;
- **continuare** la ricerca, usando **passi casuali** e/o **memoria**.

| Su cosa agisco | Metodi |
|---|---|
| soluzione iniziale | multi-start, Iterated Local Search |
| vicinato | Variable Neighborhood Search |
| funzione obiettivo | Dynamic / Guided Local Search |
| criterio di selezione | Simulated Annealing, Tabu Search |

### Condizioni di arresto

- **Assolute**: numero totale di iterazioni (o di esplorazioni del vicinato), tempo di calcolo, valore dell'obiettivo raggiunto, miglioramento rispetto alla soluzione iniziale.
- **Relative**: iterazioni o tempo **dall'ultimo miglioramento** del best; rapporto minimo tra miglioramento e iterazioni (o tempo).

### Soluzioni iniziali diverse

**Generazione casuale**:

- pro: semplice; posso controllare la distribuzione (favorire elementi a basso costo, oppure frequenti → intensificazione, oppure rari → diversificazione); veloce se l'ammissibilità è facile; in tempo infinito trova l'ottimo;
- contro: soluzioni iniziali scadenti → discesa lunga; lenta se trovare una soluzione ammissibile è difficile.

**Multi-start classico** (diverse euristiche costruttive, ricerca locale da ognuna):

- poco controllo (le soluzioni si somigliano), numero di ripetizioni fisso, tanto lavoro di progettazione, nessuna garanzia di convergenza.

→ Per questo si preferiscono metaeuristiche con passi casuali e/o memoria.

---

## Classificazione delle metaeuristiche

| Criterio | Una classe | L'altra |
|---|---|---|
| 1. come evolve la ricerca | **a traiettoria** (una soluzione corrente): TS, SA, ILS, VNS, GRASP, GLS | **a popolazione**: GA, Ant Colony, Scatter Search, Path Relinking, PSO |
| 2. ispirazione | **ispirate alla natura**: GA, ACO, SA | non ispirate: TS, ILS |
| 3. funzione obiettivo | **statica**: TS, ILS | **dinamica** (cambia durante la ricerca): GLS, DLS |
| 4. vicinati | **uno** (la maggior parte) | **più vicinati**: VNS |
| 5. memoria | **con memoria**: TS, ACO | **senza memoria** (proprietà di Markov): SA, GRASP |

| | Metodi a traiettoria | Metodi a popolazione |
|---|---|---|
| cosa evolve | una soluzione corrente | un insieme di soluzioni |
| punto di forza | **intensificazione**: scavano a fondo in una zona | **diversificazione**: coprono più zone insieme |
| rischio | restare in una sola "valle" | convergere lentamente, o tutti nello stesso punto |
| costo per iterazione | basso (un vicinato) | alto (tutta la popolazione) |

```text
Traiettoria                                Popolazione
s := s0                                    P := P0
repeat                                     repeat
  genera i candidati C(s) nel vicinato       genera nuove soluzioni P' da P
  s := Select(C(s))                          P := Select(P ∪ P')
until arresto                              until arresto
return la migliore trovata                 return la migliore trovata
```

Per immaginarlo:

- **traiettoria**: la sequenza \(s_0, s_1, s_2,\dots\) è un cammino; ogni passo resta nel vicinato della soluzione corrente. Se l'ottimo globale sta in un'altra valle, lontano dai vicinati visitati, non lo vedo.
- **popolazione**: parto con soluzioni sparse ovunque; le nuove nascono vicino e in mezzo a quelle esistenti; la selezione sposta la popolazione nelle valli → esploro **più valli nello stesso momento**.

In pratica si **combinano**: una popolazione per diversificare + ricerca locale per intensificare (es. Scatter Search, algoritmi memetici).

---

## Iterated Local Search (ILS)

**Idea**:

1. ricerca locale fino a un minimo locale \(s^*\);
2. **perturbo** \(s^*\) (lo "scuoto") e riparto con la ricerca locale;
3. decido se **accettare** il nuovo minimo;
4. ripeto.

```text
ILS
  s0 := soluzione iniziale; s* := LocalSearch(s0)
  repeat
    s' := Perturbazione(s*, storia)
    s*' := LocalSearch(s')
    s* := CriterioAccettazione(s*, s*', storia)
  until arresto
```

| Ingrediente | Scelte |
|---|---|
| soluzione iniziale | casuale o costruttiva (se lascio girare a lungo conta poco) |
| ricerca locale | anche una "scatola nera" già pronta (perfino un'altra metaeuristica); più è buona, meglio è |
| perturbazione | mossa casuale in un vicinato **più grande** di quello della ricerca locale |
| accettazione | solo se migliora (intensificazione) … sempre (diversificazione) … vie di mezzo |

!!! tip "La forza della perturbazione"
    Si misura con il **numero di componenti che cambio**.

    - **Troppo debole**: la ricerca locale la annulla e torno al minimo di prima.
    - **Troppo forte**: diventa un multi-start casuale.

    Meglio se tiene conto del problema ed è coordinata con la ricerca locale. Può cambiare nel tempo (es. la aumento se torno sempre a \(s^*\)). Conta molto il gioco **perturbazione ↔ criterio di accettazione**.

**ILS per il TSP**:

- soluzione iniziale greedy;
- ricerca locale **2-opt** (steepest descent);
- perturbazione **double-bridge**: una 4-opt particolare, il giro diviso in quattro pezzi \(A\,B\,C\,D\) diventa \(A\,C\,B\,D\). Il 2-opt non riesce ad annullarla facilmente;
- accetto se \(f(s^{*\prime})\le f(s^*)\).

--8<-- "fig/double-bridge.svg"

---

## Variable Neighborhood Search (VNS)

Mladenović e Hansen (1997). **Idea**: uso **più strutture di vicinato** \(N_1,\dots,N_{k_{max}}\) e passo dall'una all'altra in modo **sistematico**.
Spesso sono annidate: \(N_k(x)\) = soluzioni che differiscono da \(x\) in \(k\) componenti; per il TSP, \(N_1\) = 2-opt, \(N_2\) = 3-opt.

Tre osservazioni alla base:

1. un ottimo locale per \(N_k\) **non è per forza** ottimo locale per \(N_j\);
2. un ottimo **globale** è ottimo locale per **tutti** i vicinati (non vale il contrario);
3. spesso gli ottimi locali di vicinati diversi sono **vicini** tra loro.

### Le varianti

=== "VND (discesa)"
    **Variable Neighborhood Descent**: deterministica, niente caso.

    - Se il miglior vicino in \(N_k\) migliora → mi sposto e riparto da \(N_1\).
    - Se no → passo a \(N_{k+1}\).
    - Mi fermo quando nessun vicinato migliora: la soluzione è ottima localmente per **tutti** i vicinati.

    Posso usare procedure di ricerca locale come "scatole nere" in un ordine fisso.

=== "RVNS (ridotta)"
    **Reduced VNS**: solo **shaking** (estraggo a caso \(s\in N_k(x)\)), **senza** ricerca locale.

    - Se \(f(s)<f(x)\) → mi sposto e \(k:=1\);
    - altrimenti \(k:=k+1\).

    Iterazioni economiche → adatta a istanze **molto grandi**.

=== "Basic VNS"
    Shaking in \(N_k\) + **ricerca locale** da \(s\) → \(s^*\).

    - Se \(f(s^*)<f(x)\): \(x:=s^*\), \(k:=1\);
    - altrimenti \(k:=k+1\) (dopo \(k_{max}\) si torna a 1).

    Somiglia alla ILS, ma qui la forza della perturbazione **cresce in modo sistematico** con \(k\).

=== "General VNS"
    Basic VNS che usa la **VND** come ricerca locale. Due famiglie di vicinati: \(N_k\) per lo shaking (diversificazione) e \(N'_l\) per la discesa (intensificazione). È la variante **più usata**.

```text
Basic VNS
  scegli x; k := 1
  repeat
    s  := shaking: soluzione casuale in N_k(x)
    s* := LocalSearch(s)
    if f(s*) < f(x) then x := s*; k := 1
    else k := k + 1 (se k > kmax allora k := 1)
  until arresto (tempo CPU, iterazioni)
```

--8<-- "fig/vns.svg"

??? example "Basic VNS su un TSP con 5 città"
    Distanze: AB 4, AC 5, AD 2, AE 7, BC 8, BD 3, BE 2, CD 2, CE 1, DE 7. Il ciclo parte e torna in A.
    Ricerca locale: **scambio di due città consecutive**, best improvement. Shaking in \(N_k\): **\(k\) scambi casuali** di due città qualsiasi, \(k_{max}=2\).

    | k | operazione | ciclo | f | esito |
    |---|---|---|---|---|
    | – | ricerca locale da A–B–C–D–E (28) | A–B–D–C–E | 17 | ottimo locale → \(x\) |
    | 1 | shaking: scambio B↔C | A–C–D–B–E | 19 | |
    | 1 | ricerca locale | A–C–D–B–E | 19 | non migliora → \(k=2\) |
    | 2 | shaking: scambi C↔D e C↔E | A–B–E–D–C | 20 | |
    | 2 | ricerca locale | A–B–E–C–D | **11** | migliora → \(x\), \(k=1\) |
    | 1, 2 | shaking + ricerca locale | … | ≥ 11 | nessun miglioramento |

    La ricerca locale da sola si ferma a 17; lo shaking con \(k=2\) porta a **11**, l'ottimo globale (lo verifico enumerando i 12 cicli distinti).

### Varianti ed estensioni

- **Forward** (\(k\) cresce) / **Backward** (\(k\) parte da \(k_{max}\) e scende) VNS; parametri \(k_{min}\), \(k_{step}\); posso anche accettare peggioramenti con una certa probabilità.
- **Skewed VNS**. Problema: quando trovo una buona soluzione, la VNS tende a saltare lontano e diventa un multi-start. Rimedio: accetto \(s^*\) se

    \[
    f(s^*)-\alpha\, d(x,s^*)<f(x)
    \]

    con \(d\) = **distanza** (es. Hamming per variabili binarie). Così accetto soluzioni un po' peggiori ma **lontane**. Con \(\alpha=0\) torno alla Basic VNS. Il best lo tengo da parte.
- **VNDS** (Decomposition Search): dopo lo shaking le \(k\) componenti cambiate restano **libere**, le altre le **fisso**, e risolvo il sottoproblema piccolo → buona per istanze molto grandi (ogni sottoproblema si risolve in fretta).
- Altre: **Parallel VNS**; **Primal-dual VNS** (euristiche sul duale per avere dei bound); **Variable Neighborhood Branching** (VNS dentro un solutore MIP, vicinati definiti da vincoli di *local branching*); **Formulation Space Search** (quando si blocca, cambio **formulazione** del problema).
- Cronologia: Basic VNS 1997 (idea del 1995); VND, RVNS, GVNS, SVNS, VNDS: Hansen e Mladenović 2001.

---

## Dynamic Local Search (DLS)

È il complemento della VND: **non cambio il vicinato, cambio la funzione obiettivo**. Utile quando \(f\) ha ampi **altipiani** (zone dove non cambia).

Come funziona:

- a ogni elemento \(i\) associo una **penalità** \(p_i(t)\) che cambia nel tempo; \(I_i(s)=1\) se la soluzione \(s\) contiene \(i\);
- ottimizzo una funzione ausiliaria, di solito **additiva**:

    \[
    h_t(s)=f(s)+\lambda\sum_i p_i(t)\,I_i(s)
    \]

    (oppure moltiplicativa: \(h_t(s)=\sum_{i\in s}p_i(t)\,c_i\) se \(f(s)=\sum_{i\in s}c_i\));
- la ricerca locale minimizza \(h_t\) e mi restituisce **due** soluzioni: l'ottimo locale \(s\) per \(h_t\) e la migliore \(s_f\) **rispetto a \(f\)** incontrata;
- **aggiorno le penalità** (a caso o con memoria; a ogni passo, negli ottimi locali o ogni \(n\) iterazioni) e riparto.

**Intuizione**: nel minimo locale penalizzo i suoi elementi → per \(h_t\) quel minimo "si alza" → la ricerca ne esce e scende altrove. \(f\) non cambia: cambia solo la funzione che **guida** la ricerca.

!!! warning "Insidie"
    - Gli elementi della soluzione ottima compaiono in **molti** minimi locali → vengono penalizzati spesso e la ricerca impara a **evitarli**.
    - Penalità che crescono sempre allontanano \(h_t\) da \(f\).

    Rimedi: **ridurre/smussare** ogni tanto le penalità (la ricerca "dimentica"); penalizzare solo gli elementi **meno probabili** nell'ottimo (es. i più costosi).

### Guided Local Search (GLS)

Voudouris e Tsang (1995). È un caso particolare della DLS che **fissa** le scelte lasciate aperte:

- **Cosa penalizzo**: le **features** = caratteristiche che distinguono le soluzioni (TSP: "l'arco \((i,j)\) è nel giro"; zaino: "l'oggetto 6 è nello zaino"). Ogni feature ha un **costo** \(c_i\) (TSP: la lunghezza dell'arco, \(c_i=d_{ij}\)).
- **Funzione estesa**:

    \[
    f^*(s)=f(s)+\lambda\sum_{i} p_i\,I_i(s)
    \]

    con \(p_i\) = quante volte ho penalizzato la feature \(i\) (all'inizio tutte 0).
    Taratura tipica: \(\lambda = a\cdot f(s)/(\text{n. features in } s)\), con \(s\) primo ottimo locale e \(0<a\le1\). Nel TSP \(f(s)/N\) è l'arco medio di un buon giro; es. \(f=10\,000\), \(N=100\), \(a=0.3\) → \(\lambda=30\).
- **Quando e come aggiorno**: **solo negli ottimi locali**. Aumento di 1 la penalità della feature (presente nella soluzione) con **utilità** massima:

    \[
    u_i(s)=I_i(s)\,\frac{c_i}{1+p_i}
    \]

    → colpisco le feature **costose** e **poco penalizzate finora** (è la risposta alle insidie viste sopra).

??? example "Una penalizzazione GLS sul TSP con 5 città"
    Stessa istanza dell'esempio VNS, stesso vicinato, \(\lambda=4\), tutte le \(p_i=0\). La ricerca locale si ferma in \(s\) = A–B–D–C–E, \(f=17\).

    Utilità degli archi di \(s\) (con \(p=0\), \(u=c\)): AB 4, BD 3, DC 2, CE 1, **EA 7** → penalizzo EA: \(p_{EA}=1\). Ora \(f^*(s)=17+4=21\).
    Il vicino A–B–D–E–C non usa EA: \(f=f^*=20<21\) → la ricerca **esce** dal minimo (anche se \(f\) peggiora) e prosegue fino ad A–D–B–E–C con \(f=13\), meglio di 17. Il best rispetto a \(f\) lo tengo sempre da parte.

---

## GRASP

**G**reedy **R**andomized **A**daptive **S**earch **P**rocedure (Feo e Resende, 1989). Ogni parola del nome ha un senso:

- *greedy*: c'è un'euristica costruttiva greedy di base;
- *randomized*: con passi casuali;
- *adaptive*: dopo ogni inserimento **ricalcolo** il valore greedy dei candidati;
- *search*: ogni soluzione costruita la miglioro con una ricerca locale.

Due fasi per ogni iterazione: **costruzione** + **ricerca locale**.

```text
GRASP
  best := +∞
  repeat Max_Iterations volte
    x := costruzione semi-greedy randomizzata
    x := LocalSearch(x)
    if f(x) < best then x* := x; best := f(x)
  return x*
```

**Costruzione semi-greedy**: a ogni passo valuto i candidati con la funzione greedy, formo la **lista ristretta dei candidati (RCL)** e ne prendo uno **a caso**.

- **RCL per cardinalità** (classifica): i migliori \(k\) (o la frazione \(\alpha\) della classifica);
- **RCL per valore** (minimizzazione): gli elementi con

    \[
    c\le c_{min}+\alpha\,(c_{max}-c_{min}),\qquad \alpha\in[0,1]
    \]

    \(\alpha=0\) → **greedy puro**; \(\alpha=1\) → **costruzione casuale**.

\(\alpha\) è decisivo e dipende dal problema: lo taro con prove, oppure lo faccio variare (a caso, o in base ai risultati: **Reactive GRASP**, dove la distribuzione di \(\alpha\) si adatta a quanto rende ogni valore).

??? example "Fase costruttiva: zaino 0-1 (esempio mio)"
    Capacità 10; oggetti 1..4 con profitti (3, 6, 8, 10), pesi (1, 4, 6, 9), rapporti (3, 1.5, 1.33, 1.11). Criterio greedy: rapporto profitto/peso; \(|RCL|=2\); candidati = solo gli oggetti che entrano ancora (*adaptive*).

    - **Greedy puro**: prende 1 (residuo 9), poi 2 (residuo 5); 3 e 4 non entrano → profitto **9**.
    - **Un'esecuzione GRASP**: RCL = {1, 2}, il sorteggio sceglie 2 (residuo 6); entrano ancora 1 e 3 (non 4) → RCL = {1, 3}, sorteggio 3 (residuo 0) → profitto **14 = ottimo**.

    Il sorteggio ha scartato la scelta greedy al primo passo e ha portato a una soluzione migliore.

??? example "Fase costruttiva: TSP con RCL per valore"
    Istanza a 5 città della VNS, \(\alpha=0.3\), costruzione "nearest neighbour randomizzata" da A.

    1. Da A: costi B 4, C 5, D 2, E 7 → soglia \(2+0.3\cdot5=3.5\) → RCL = {D} → D.
    2. Da D: B 3, C 2, E 7 → soglia \(2+0.3\cdot5=3.5\) → RCL = {B, C}.
        - se esce **B**: poi E (unico in RCL), poi C → A–D–B–E–C = **13**;
        - se esce **C**: poi E, poi B → A–D–C–E–B = **11** (ottimo).

    Esecuzioni diverse danno soluzioni diverse, che poi la ricerca locale migliora.

**Pro**: veloce, buone soluzioni, **pochi parametri**.
**Estensioni**: Reactive GRASP, soluzioni **elite**, memoria a lungo termine, **path relinking**.

---

## Very Large-Scale Neighborhood Search

**Osservazione**: cercare in un vicinato **grande** porta a ottimi locali migliori, ma costa tempo → restringo il vicinato a una parte che riesco a esplorare **in modo efficiente** (filtri, euristiche, a volte algoritmi esatti).

### Large Neighborhood Search (LNS)

Il vicinato lo definisco **implicitamente** con due metodi:

- **destroy** \(d(x)\): restituisce una copia di \(x\) **in parte distrutta** (VRP: tolgo alcuni clienti dalle rotte, a caso, oppure i più "costosi", oppure clienti legati tra loro);
- **repair** \(r(\cdot)\): la **ripara** costruendo di nuovo una soluzione ammissibile (VRP: rimetto i clienti con *cheapest insertion*).

```text
LNS
  x := soluzione iniziale; xb := x
  repeat
    xt := r(d(x))
    if accetta(xt, x) then x := xt
    if f(xt) < f(xb) then xb := xt
  until arresto
  return xb
```

### Adaptive LNS (ALNS)

- Uso **più metodi** di distruzione \(\Omega^-\) e di riparazione \(\Omega^+\) nella stessa ricerca.
- Ognuno ha un **peso** (\(\rho^-\), \(\rho^+\)) che decide la probabilità di sceglierlo (roulette).
- I pesi si **aggiornano** durante la ricerca in base al successo (nuovo best, miglioramento, accettazione).

→ L'euristica si **adatta** da sola all'istanza e alla fase della ricerca.

---

## Verifica

??? exam "Classifica le metaeuristiche secondo i cinque criteri visti."
    Traiettoria (TS, SA, ILS, VNS, GRASP) vs popolazione (GA, ACO, Scatter Search, PSO); ispirate alla natura (GA, ACO, SA) o no (TS, ILS); funzione obiettivo statica (TS, ILS) o dinamica (GLS, DLS); un vicinato o più (VNS); con memoria (TS, ACO) o senza (SA, GRASP).

??? exam "Descrivi la Iterated Local Search e il ruolo della perturbazione."
    Ricerca locale fino a un minimo, perturbazione, nuova ricerca locale, criterio di accettazione, e si ripete. La perturbazione deve stare in un vicinato più grande di quello della ricerca locale: se è troppo debole la ricerca locale la annulla, se è troppo forte il metodo diventa un multi-start casuale. Nel TSP: 2-opt + double-bridge.

??? exam "Descrivi la VNS e le sue varianti (VND, RVNS, Basic, General)."
    Uso più vicinati N1…Nkmax in modo sistematico. VND: discesa deterministica che cambia vicinato quando uno non migliora; finisce in un ottimo locale per tutti i vicinati. RVNS: solo shaking casuale, senza ricerca locale. Basic VNS: shaking in Nk + ricerca locale; se migliora torno a k = 1, altrimenti k + 1. General VNS: Basic VNS con la VND come ricerca locale.

??? exam "Differenza tra DLS e GLS. Come funziona la penalizzazione nella GLS?"
    Entrambe cambiano la funzione obiettivo durante la ricerca con delle penalità. La DLS è lo schema generale (penalità additive o moltiplicative, aggiornate a caso o con memoria, in momenti diversi). La GLS penalizza features con un costo, usa f* = f + λΣp_i I_i, e aggiorna solo negli ottimi locali, aumentando di 1 la penalità della feature con utilità c_i/(1+p_i) massima.

??? exam "Descrivi GRASP e il ruolo di α nella RCL."
    È un multi-start: ogni soluzione la costruisco con un'euristica greedy randomizzata e adattiva (scelta casuale nella lista ristretta dei candidati) e poi la miglioro con la ricerca locale. α regola quanto è larga la RCL: 0 = greedy puro, 1 = casuale. Lo taro con prove o lo adatto (Reactive GRASP).

??? exam "Che cosa sono LNS e ALNS?"
    Metodi con un vicinato molto grande, definito implicitamente da un'operazione che distrugge in parte la soluzione e una che la ripara. L'ALNS usa più metodi di destroy/repair, scelti con probabilità proporzionale a pesi che si aggiornano in base al loro successo.
