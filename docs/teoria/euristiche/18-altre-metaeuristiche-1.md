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

La ricerca locale resta intrappolata nei minimi locali. Si può **ripetere** la ricerca (da altre soluzioni iniziali) o **continuare** la ricerca, usando **passi casuali** e/o **memoria**.

| Su cosa si agisce | Metodi |
|---|---|
| soluzione iniziale | multi-start, Iterated Local Search |
| vicinato | Variable Neighborhood Search |
| funzione obiettivo | Dynamic / Guided Local Search |
| criterio di selezione | Simulated Annealing, Tabu Search |

### Condizioni di arresto

- **Assolute**: numero totale di iterazioni o di esplorazioni di vicinato, tempo di calcolo, valore della funzione obiettivo raggiunto, miglioramento rispetto alla soluzione iniziale.
- **Relative**: esplorazioni o tempo **dall'ultimo miglioramento** del best, rapporto minimo tra miglioramento e iterazioni (o tempo).

### Soluzioni iniziali diverse

Generazione **casuale**: semplice, permette di controllare la distribuzione (favorire elementi a basso costo, o frequenti → intensificazione, o rari → diversificazione), veloce se l'ammissibilità è facile, converge all'ottimo in tempo infinito. Ma: soluzioni iniziali scadenti, lunga discesa, lenta se trovare una soluzione ammissibile è difficile.

**Multi-start** classico (più euristiche costruttive diverse, ricerca locale da ognuna): poco controllo (soluzioni simili), numero di ripetizioni fisso, tanto lavoro di progettazione, nessuna garanzia di convergenza → si preferiscono metaeuristiche con passi casuali e/o memoria.

---

## Classificazione delle metaeuristiche

| Criterio | Una classe | L'altra |
|---|---|---|
| 1. come evolve la ricerca | **a traiettoria** (una soluzione corrente): TS, SA, ILS, VNS, GRASP, GLS | **a popolazione**: GA, Ant Colony, Scatter Search, Path Relinking, PSO |
| 2. ispirazione | **ispirate alla natura**: GA, ACO, SA | non ispirate: TS, ILS |
| 3. funzione obiettivo | **statica**: TS, ILS | **dinamica**: GLS, DLS |
| 4. vicinati | **uno** (la maggior parte) | **più vicinati**: VNS |
| 5. memoria | **con memoria**: TS, ACO | **senza memoria** (proprietà di Markov): SA, GRASP |

| | Metodi a traiettoria | Metodi a popolazione |
|---|---|---|
| cosa evolve | una soluzione corrente | un insieme di soluzioni |
| punto di forza | **intensificazione**: esplorano a fondo una zona | **diversificazione**: coprono più zone insieme |
| rischio | restare in una sola "valle" | convergere lentamente o tutti nello stesso punto |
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

In pratica si **combinano**: una popolazione per diversificare + ricerca locale per intensificare (es. Scatter Search, algoritmi memetici).

---

## Iterated Local Search (ILS)

**Idea**: ricerca locale fino a un minimo locale \(s^*\); poi si **perturba** \(s^*\) e si riparte con la ricerca locale; si decide se **accettare** il nuovo minimo.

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
| soluzione iniziale | casuale o costruttiva (per esecuzioni lunghe conta poco) |
| ricerca locale | anche una "scatola nera" già disponibile (anche un'altra metaeuristica); più è buona, meglio è |
| perturbazione | mossa casuale in un vicinato **di ordine superiore** a quello della ricerca locale |
| accettazione | solo se migliora (intensificazione) … sempre (diversificazione) … vie di mezzo |

!!! tip "La forza della perturbazione"
    Si misura con il **numero di componenti modificate**. **Troppo debole**: la ricerca locale la annulla e torna al minimo di prima. **Troppo forte**: diventa un multi-start casuale. Meglio se tiene conto del problema ed è coordinata con la ricerca locale; può variare nel tempo (es. aumentarla se si torna sempre a \(s^*\)). Cruciale l'interazione **perturbazione ↔ criterio di accettazione**.

**ILS per il TSP**: soluzione iniziale greedy; ricerca locale **2-opt** (steepest descent); perturbazione **double-bridge** (una 4-opt particolare: il giro diviso in quattro tratti \(A\,B\,C\,D\) diventa \(A\,C\,B\,D\), mossa difficile da annullare con il 2-opt); accettazione se \(f(s^{*\prime})\le f(s^*)\).

---

## Variable Neighborhood Search (VNS)

Mladenović e Hansen (1997). **Idea**: usare **più strutture di vicinato** \(N_1,\dots,N_{k_{max}}\) (spesso annidate, es. \(N_k(x)\) = soluzioni che differiscono da \(x\) in \(k\) componenti; per il TSP \(N_1\)=2-opt, \(N_2\)=3-opt) e cambiarle **sistematicamente**.

Osservazioni alla base:

1. un ottimo locale rispetto a \(N_k\) **non è necessariamente** ottimo locale rispetto a \(N_j\);
2. un ottimo **globale** è ottimo locale rispetto a **tutti** i vicinati (non vale il viceversa);
3. spesso gli ottimi locali rispetto a vicinati diversi sono **vicini** tra loro.

### Le varianti

=== "VND (discesa)"
    **Variable Neighborhood Descent**: deterministica, senza casualità. Se il miglior vicino in \(N_k\) migliora → ci si sposta e si riparte da \(N_1\); altrimenti si passa a \(N_{k+1}\). Si ferma quando nessun vicinato migliora: la soluzione è un ottimo locale rispetto a **tutti** i vicinati. Si possono usare procedure di ricerca locale come "scatole nere" in un ordine fisso.

=== "RVNS (ridotta)"
    **Reduced VNS**: solo **shaking** (estrazione casuale di \(s\in N_k(x)\)), **senza** ricerca locale: se \(f(s)<f(x)\) ci si sposta e \(k:=1\), altrimenti \(k:=k+1\). Iterazioni economiche → istanze **molto grandi**.

=== "Basic VNS"
    Shaking in \(N_k\) + **ricerca locale** da \(s\) → \(s^*\). Se \(f(s^*)<f(x)\): \(x:=s^*\), \(k:=1\); altrimenti \(k:=k+1\) (dopo \(k_{max}\) si torna a 1). Simile alla ILS, ma la forza della perturbazione **cresce sistematicamente** con \(k\).

=== "General VNS"
    Basic VNS che usa la **VND** come ricerca locale: due famiglie di vicinati, \(N_k\) per lo shaking (diversificazione) e \(N'_l\) per la discesa (intensificazione). La variante **più usata**.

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

    La ricerca locale da sola si ferma a 17; lo shaking con \(k=2\) porta a **11**, l'ottimo globale (si verifica enumerando i 12 cicli distinti).

### Varianti ed estensioni

- **Forward** (\(k\) cresce) / **Backward** (\(k\) parte da \(k_{max}\) e cala) VNS; parametri \(k_{min}\), \(k_{step}\); accettare peggioramenti con una certa probabilità.
- **Skewed VNS**: quando si trova una buona soluzione la VNS tende a saltare lontano e a degenerare in un multi-start; si accetta \(s^*\) se \(f(s^*)-\alpha\, d(x,s^*)<f(x)\), dove \(d\) misura la **distanza** (es. Hamming per variabili binarie): si accettano soluzioni un po' peggiori ma **lontane**. \(\alpha=0\) → Basic VNS. Il best si conserva a parte.
- **VNDS** (Decomposition Search): dopo lo shaking le \(k\) componenti cambiate restano **libere**, le altre si **fissano** e si risolve il sottoproblema piccolo → istanze molto grandi.
- **Parallel VNS**; **Primal-dual VNS** (euristiche sul duale per avere bound); **Variable Neighborhood Branching** (VNS dentro un solutore MIP, vicinati da vincoli di *local branching*); **Formulation Space Search** (quando si blocca, si cambia **formulazione** del problema).
- Cronologia: Basic VNS 1997 (idea 1995); varianti VND, RVNS, GVNS, SVNS, VNDS: Hansen e Mladenović 2001.

---

## Dynamic Local Search (DLS)

Complementare alla VND: **non cambia il vicinato, cambia la funzione obiettivo**. Utile quando \(f\) ha ampi **altipiani** (zone dove non varia).

- a ogni elemento \(i\) si associa una **penalità** \(p_i(t)\) che cambia nel tempo; \(I_i(s)=1\) se \(s\) contiene \(i\);
- si ottimizza una funzione ausiliaria, tipicamente **additiva**: \(h_t(s)=f(s)+\lambda\sum_i p_i(t)\,I_i(s)\) (oppure moltiplicativa: \(h_t(s)=\sum_{i\in s}p_i(t)\,c_i\) se \(f(s)=\sum_{i\in s}c_i\));
- la ricerca locale minimizza \(h_t\) e restituisce sia l'ottimo locale \(s\) per \(h_t\) sia la migliore soluzione \(s_f\) **rispetto a \(f\)** incontrata;
- si **aggiornano le penalità** (a caso o con memoria; a ogni passo, negli ottimi locali o ogni \(n\) iterazioni) e si riparte.

**Intuizione**: nel minimo locale si penalizzano i suoi elementi → per \(h_t\) quel minimo "si alza" → la ricerca ne esce e scende altrove. \(f\) non cambia: cambia solo la funzione che **guida** la ricerca.

!!! warning "Insidie"
    Gli elementi dell'ottimo compaiono in **molti** minimi locali → sono penalizzati più spesso e la ricerca impara a **evitarli**. Inoltre penalità sempre crescenti allontanano \(h_t\) da \(f\). Rimedi: **diminuire/smussare** periodicamente le penalità (la ricerca "dimentica"); penalizzare solo gli elementi **meno probabili** nell'ottimo (es. i più costosi).

### Guided Local Search (GLS)

Voudouris e Tsang (1995): un caso particolare della DLS che **fissa** le scelte lasciate aperte.

- **Cosa si penalizza**: le **features**, caratteristiche che distinguono le soluzioni (TSP: l'arco \((i,j)\) è nel ciclo; zaino: l'oggetto 6 è nello zaino), con un **costo** \(c_i\) (TSP: la lunghezza dell'arco).
- **Funzione estesa**: \(f^*(s)=f(s)+\lambda\sum_{i} p_i\,I_i(s)\), con \(p_i\) = quante volte la feature \(i\) è stata penalizzata. Taratura tipica: \(\lambda = a\cdot f(s)/(\text{n. features in } s)\), \(s\) primo ottimo locale, \(0<a\le1\) (TSP: \(f(s)/N\) = arco medio di un buon giro; es. \(f=10\,000\), \(N=100\), \(a=0.3\) → \(\lambda=30\)).
- **Quando e come si aggiorna**: **solo negli ottimi locali**, si incrementa di 1 la penalità della feature (presente nella soluzione) con massima **utilità**
  \[
  u_i(s)=I_i(s)\,\frac{c_i}{1+p_i}
  \]
  → si colpiscono le feature **costose** e **poco penalizzate finora** (risponde alle insidie viste sopra).

??? example "Una penalizzazione GLS sul TSP con 5 città"
    Stessa istanza dell'esempio VNS, stesso vicinato, \(\lambda=4\), tutte le \(p_i=0\). La ricerca locale si ferma in \(s\) = A–B–D–C–E, \(f=17\).

    Utilità degli archi di \(s\) (\(p=0\) → \(u=c\)): AB 4, BD 3, DC 2, CE 1, **EA 7** → si penalizza EA: \(p_{EA}=1\). Ora \(f^*(s)=17+4=21\).
    Il vicino A–B–D–E–C non contiene EA: \(f=f^*=20<21\) → la ricerca **esce** dal minimo (anche se \(f\) peggiora) e prosegue fino ad A–D–B–E–C con \(f=13\), migliore di 17. Il best rispetto a \(f\) si conserva sempre a parte.

---

## GRASP

**G**reedy **R**andomized **A**daptive **S**earch **P**rocedure (Feo e Resende, 1989): *greedy* = euristica costruttiva di base; *randomized* = passi casuali; *adaptive* = dopo ogni inserimento i valori greedy dei candidati si **ricalcolano**; *search* = ogni soluzione costruita viene migliorata con una ricerca locale.

```text
GRASP
  best := +∞
  repeat Max_Iterations volte
    x := costruzione semi-greedy randomizzata
    x := LocalSearch(x)
    if f(x) < best then x* := x; best := f(x)
  return x*
```

**Costruzione semi-greedy**: a ogni passo si valutano i candidati con la funzione greedy, si forma la **lista ristretta dei candidati (RCL)** e se ne sceglie uno **a caso**.

- **RCL per cardinalità** (ranking): i migliori \(k\) (o la frazione \(\alpha\) della graduatoria);
- **RCL per valore**: (minimizzazione) gli elementi con \(c\le c_{min}+\alpha\,(c_{max}-c_{min})\), \(\alpha\in[0,1]\): \(\alpha=0\) → **greedy puro**, \(\alpha=1\) → **costruzione casuale**.

\(\alpha\) è cruciale e dipende dal problema: si tara sperimentalmente o si fa variare (a caso o in base ai risultati: **Reactive GRASP**, la distribuzione di \(\alpha\) si adatta alle prestazioni).

??? example "Fase costruttiva: zaino 0-1"
    Capacità 10; oggetti 1..4 con profitti (3, 6, 8, 10), pesi (1, 4, 6, 9), rapporti (3, 1.5, 1.33, 1.11). Criterio greedy: rapporto profitto/peso; \(|RCL|=2\); candidati = solo oggetti che entrano nella capacità residua (*adaptive*).

    - **Greedy puro**: prende 1 (residuo 9), poi 2 (residuo 5); 3 e 4 non entrano → profitto **9**.
    - **Un'esecuzione GRASP**: RCL = {1, 2}, il sorteggio sceglie 2 (residuo 6); entrano 1 e 3 (non 4) → RCL = {1, 3}, sorteggio 3 (residuo 0) → profitto **14 = ottimo**.

    Il sorteggio ha scartato la scelta greedy al primo passo e ha trovato una soluzione migliore.

??? example "Fase costruttiva: TSP con RCL per valore"
    Istanza a 5 città della VNS, \(\alpha=0.3\), costruzione "nearest neighbour randomizzata" da A.

    1. da A: costi B 4, C 5, D 2, E 7 → soglia \(2+0.3\cdot5=3.5\) → RCL = {D} → D.
    2. da D: B 3, C 2, E 7 → soglia \(2+0.3\cdot5=3.5\) → RCL = {B, C}.
        - se si estrae **B**: poi E (unico in RCL), poi C → A–D–B–E–C = **13**;
        - se si estrae **C**: poi E, poi B → A–D–C–E–B = **11** (ottimo).

    Esecuzioni diverse danno soluzioni diverse, poi migliorate dalla ricerca locale.

**Pro**: veloce, buone soluzioni, **pochi parametri**. **Estensioni**: Reactive GRASP, soluzioni **elite**, memoria a lungo termine, **path relinking**.

---

## Very Large-Scale Neighborhood Search

**Osservazione**: cercare in un vicinato **ampio** porta a ottimi locali di qualità più alta, ma costa tempo → si limita il vicinato a un sottoinsieme esplorabile **efficientemente** (filtri, euristiche, a volte algoritmi esatti).

### Large Neighborhood Search (LNS)

Il vicinato è definito **implicitamente** da due metodi:

- **destroy** \(d(x)\): restituisce una copia di \(x\) **parzialmente distrutta** (es. VRP: rimuovere alcuni clienti dalle rotte, a caso o i più "costosi" o tra loro correlati);
- **repair** \(r(\cdot)\): la **ripara** costruendo una soluzione ammissibile (es. reinserire i clienti con *cheapest insertion*).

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

Più metodi di distruzione \(\Omega^-\) e riparazione \(\Omega^+\) nella stessa ricerca, ciascuno con un **peso** (\(\rho^-\), \(\rho^+\)) che determina la probabilità di sceglierlo (roulette). I pesi si **aggiornano dinamicamente** in base al successo (nuovo best, miglioramento, accettazione) → l'euristica si **adatta** all'istanza e alla fase della ricerca.

---

## Verifica

??? exam "Classifica le metaeuristiche secondo i cinque criteri visti."
    Traiettoria (TS, SA, ILS, VNS, GRASP) vs popolazione (GA, ACO, Scatter Search, PSO); ispirate alla natura (GA, ACO, SA) o no (TS, ILS); funzione obiettivo statica (TS, ILS) o dinamica (GLS, DLS); un vicinato o più (VNS); con memoria (TS, ACO) o senza (SA, GRASP).

??? exam "Descrivi la Iterated Local Search e il ruolo della perturbazione."
    Ricerca locale fino a un minimo, perturbazione, nuova ricerca locale, criterio di accettazione. La perturbazione deve essere in un vicinato di ordine superiore: troppo debole viene annullata dalla ricerca locale, troppo forte rende il metodo un multi-start casuale. Nel TSP: 2-opt + double-bridge.

??? exam "Descrivi la VNS e le sue varianti (VND, RVNS, Basic, General)."
    Più vicinati N1…Nkmax usati sistematicamente. VND: discesa deterministica che cambia vicinato quando uno non migliora, termina in un ottimo locale rispetto a tutti. RVNS: solo shaking casuale, senza ricerca locale. Basic VNS: shaking in Nk + ricerca locale; se migliora si torna a k=1, altrimenti k+1. General VNS: Basic VNS con VND come ricerca locale.

??? exam "Differenza tra DLS e GLS. Come funziona la penalizzazione nella GLS?"
    Entrambe modificano dinamicamente la funzione obiettivo con penalità. La DLS è lo schema generale (penalità additive o moltiplicative, aggiornamenti random o con memoria, in vari momenti). La GLS penalizza features con costo, usa f* = f + λΣp_i I_i, aggiorna solo negli ottimi locali incrementando la penalità della feature con massima utilità c_i/(1+p_i).

??? exam "Descrivi GRASP e il ruolo di α nella RCL."
    Multi-start in cui ogni soluzione è costruita con un'euristica greedy randomizzata e adattiva (scelta casuale nella lista ristretta di candidati) e poi migliorata con ricerca locale. α regola la dimensione della RCL: 0 = greedy puro, 1 = casuale; si tara sperimentalmente o si adatta (Reactive GRASP).

??? exam "Che cosa sono LNS e ALNS?"
    Metodi a vicinato molto ampio definito implicitamente da un'operazione di distruzione e una di riparazione della soluzione. L'ALNS usa più metodi di destroy/repair scelti con probabilità proporzionale a pesi aggiornati in base al loro successo.
