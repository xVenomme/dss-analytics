# 16 · Algoritmi genetici

!!! abstract "In breve"
    - **Algoritmi genetici** (Holland, 1975) = metaeuristiche **di popolazione** ispirate all'evoluzione. Una **popolazione** di soluzioni (**cromosomi**, stringhe di **geni**) evolve per **generazioni** con: **selezione** dei genitori (in base alla **fitness**), **crossover** (ricombinazione), **mutazione** (diversificazione), **ricambio generazionale**.
    - Sono *weak methods*: servono pochissime conoscenze sul problema (basta saper valutare una soluzione).
    - Il punto delicato è la **rappresentazione**: crossover e mutazione possono creare figli **non ammissibili**. Rimedi: **penalità** nella fitness, **filtri di riparazione**, oppure operatori fatti apposta (per il TSP: PMX, OX, CX, ERX, greedy crossover…).

*Lezioni 17 e 19 — mer 28/10 e mar 3/11/2026*

---

## Metaeuristiche a confronto

Obiettivo comune: non restare bloccati nei minimi locali. Ognuna ci arriva a modo suo:

- **Simulated Annealing**: mosse **casuali controllate** (dalla temperatura);
- **Tabu Search**: **memoria** per non ciclare e non tornare su soluzioni già viste;
- **Algoritmi genetici**: lavorano su una **popolazione** di soluzioni e le **ricombinano**.

Quale è meglio? **Dipende**:

- il SA è più facile da implementare e da capire;
- la TS è più flessibile e spesso dà risultati migliori, ma vuole più conoscenza del problema e più tuning (va bene per problemi difficili dove il tempo di calcolo conta).

---

## L'idea

Ho un insieme di soluzioni, alcune buone e altre meno. La qualità la misuro con la **fitness function** (spesso è la funzione obiettivo, ma non sempre).
Per sperare di trovarne di migliori **accoppio** le soluzioni → i figli formano una nuova **generazione** → se sono troppi li **seleziono** → ricomincio (nipoti, pronipoti…) per un certo numero di generazioni.

| Natura | Algoritmo |
|---|---|
| individuo / cromosoma | soluzione codificata (es. stringa di bit o di interi) |
| gene | singola componente della stringa |
| fitness | qualità della soluzione |
| riproduzione (crossover) | combinazione di due soluzioni |
| mutazione | piccola modifica a caso |
| selezione naturale | sopravvivono le soluzioni migliori |

**Perché "weak methods"**: fanno pochissime ipotesi sul problema → **robusti e versatili**. Funzionano anche se l'unica cosa che so del problema è come valutare una soluzione.

---

## Ingredienti

1. **rappresentazione** delle soluzioni (cromosomi);
2. un modo per generare la **popolazione iniziale**;
3. **funzione di fitness**;
4. **operatori genetici**: crossover e mutazione;
5. valori dei **parametri** (taglia della popolazione, \(p_c\), \(p_m\), numero di generazioni…).

### Crossover

Genitori \(X=x_1\dots x_n\) e \(Y=y_1\dots y_n\):

- **a un punto** (semplice): scelgo a caso un punto di taglio \(i\) e scambio le code:
  \(F_1=x_1\dots x_i\,y_{i+1}\dots y_n\), \(F_2=y_1\dots y_i\,x_{i+1}\dots x_n\);
- **a due punti** ("doppio"): scambio il pezzo tra due tagli;
- **uniforme**: ogni gene del figlio viene da \(X\) con probabilità \(p\), da \(Y\) con probabilità \(1-p\). Se i genitori hanno lo stesso gene, il figlio lo eredita di sicuro.

Il crossover si applica con probabilità \(p_c\) (*probabilità di crossover*).

### Mutazione

Si vede in pratica che dopo un po' le soluzioni **smettono di migliorare**: la popolazione diventa tutta uguale. La mutazione serve a **diversificare**: cambio un gene a caso (es. inverto un bit con probabilità \(p_m\)).
Agisce sui **nuovi nati** e dipende molto dal problema.

### Selezione dei genitori

Probabilità di essere scelto **proporzionale alla fitness** → passa avanti il patrimonio genetico migliore.

- **Roulette wheel**: ogni individuo ha uno spicchio di roulette grande quanto la sua fitness: \(P(x)=\tilde f(x)/\sum_y \tilde f(y)\);
- **Tournament**: estraggo a caso alcuni individui e prendo il migliore;
- **Rank-based roulette**: lo spicchio dipende dalla **posizione in classifica**, non dal valore della fitness → un super-individuo non domina tutto.

### Ricambio generazionale

Serve a tenere costante la taglia della popolazione:

1. **classico**: i figli sostituiscono tutti i genitori;
2. **classico con eccezione (elitismo)**: salvo il migliore in assoluto se nessun figlio è migliore di lui;
3. **selezione naturale** tra genitori e figli: sopravvivono i migliori.

### Condizione di uscita

Mi fermo quando trovo una soluzione con fitness giudicata buona, oppure dopo un numero fissato di generazioni.

---

## Schema

```text
Algoritmo genetico
  genera una popolazione P di soluzioni iniziali; valuta f(x) per ogni x in P
  repeat
    selezione:  scegli un insieme G di coppie di genitori da P (in base alla fitness)
    crossover:  combina le coppie di G → insieme di figli P'
    mutazione:  modifica a caso alcune soluzioni di P'
    (opzionale) ricerca locale su ogni figlio      ← algoritmi "memetici"/ibridi
    valuta la fitness di P'
    ricambio:   nuova popolazione P sostituendo tutti o alcuni individui con quelli di P'
  until condizione di uscita
  restituisci il miglior individuo trovato
```

```mermaid
flowchart LR
  P[Popolazione] -->|selezione| G[Genitori]
  G -->|crossover| F[Figli]
  F -->|mutazione| FM[Figli modificati]
  FM -->|valutazione| V[Figli valutati]
  V -->|ricambio / scarto dei peggiori| P
```

---

## Esempio 1 · Multiprocessor scheduling (\(P\,||\,C_{max}\))

\(n\) lavori con durate \(p_j\) da assegnare a \(m\) macchine identiche, minimizzando il **makespan** (carico della macchina più carica).
Cromosoma = stringa di \(n\) interi in \(\{1,\dots,m\}\): il gene \(j\) dice su quale macchina va il lavoro \(j\).

??? example "Crossover uniforme: due genitori mediocri, un figlio ottimo (esempio mio)"
    Durate \(p=(3,4,5,6,7,8)\), \(m=3\). Somma 33 → lower bound \(\lceil 33/3\rceil = 11\).

    | | cromosoma | carichi M1, M2, M3 | makespan |
    |---|---|---|---|
    | \(X\) | (3, 3, 2, 1, 3, 2) | 6, 13, 14 | 14 |
    | \(Y\) | (1, 3, 3, 2, 2, 1) | 11, 13, 9 | 13 |
    | figlio \(Z\) (geni 1, 4, 6 da \(Y\); 2, 3, 5 da \(X\)) | (1, 3, 2, 2, 3, 1) | 11, 11, 11 | **11 = ottimo** |

    Qui qualunque stringa è un assegnamento valido → ogni figlio è **ammissibile**: caso fortunato.
    Mutazione naturale: spostare un lavoro su un'altra macchina.

---

## Esempio 2 · Partizione uniforme di grafi (Rolland e Pirkul, 1992–1994)

Divido i \(2n\) nodi in \((A,B)\) con \(|A|=|B|=n\), minimizzando il **peso del taglio**.
Cromosoma: \(2n\) bit, \(x_i=0\) se \(i\in A\), \(x_i=1\) se \(i\in B\).

**Problema**: il crossover semplice (e anche quello doppio) può dare figli **sbilanciati**, cioè non ammissibili. Due rimedi:

1. **Fitness penalizzata** (1992), da massimizzare:

    \[
    \tilde f(x) = C - \Big(\sum_{i<j} c_{ij}\,|x_i-x_j|\Big) - K\,\Big|\textstyle\sum_i x_i - n\Big|
    \]

    = costante − taglio − penalità di sbilanciamento. \(C\) e \(K\) sono grandi, di solito \(C = n^2\max c_{ij}\) e \(K = 2n\max c_{ij}\). Un figlio sbilanciato ha fitness bassa e tende a sparire.
2. **Filtro di riparazione** (*repair method*, 1994) = una mutazione speciale che rende ammissibile un figlio. **Greedy balancing**: finché la partizione è sbilanciata, nel lato più numeroso prendo il nodo \(a\) con \(D_a=E_a-I_a\) massimo (costo esterno − interno, come in [Kernighan-Lin](13-ricerca-locale.md#algoritmo-di-kernighan-e-lin-1970)) e lo sposto dall'altra parte.

I genitori si scelgono con probabilità proporzionale a \(\tilde f\).

??? example "La penalità al lavoro"
    \(n=4\) (8 nodi), \(\max c_{ij}=3\) → \(C=16\cdot3=48\), \(K=8\cdot3=24\).

    - Genitori bilanciati: \(X=(0,0,0,1,1,1,1,0)\) con taglio 7 → \(\tilde f=48-7=41\); \(Y=(1,0,0,0,1,1,1,0)\) con taglio 10 → \(\tilde f=38\).
    - Crossover a un punto dopo la 3ª posizione: \(F_1=(0,0,0,0,1,1,1,0)\) ha solo 3 nodi in \(B\) (taglio 7, penalità 24) → \(\tilde f=17\); \(F_2=(1,0,0,1,1,1,1,0)\) ne ha 5 (taglio 8, penalità 24) → \(\tilde f=16\).

    I figli sbilanciati hanno fitness molto più bassa dei genitori (41 e 38) → verranno scelti raramente.

---

## Esempio 3 · TSP

### Rappresentazioni

| Rappresentazione | Cosa contiene | Pro / contro |
|---|---|---|
| **adiacente** | \(x_i\) = città che **segue** \(i\) nel ciclo | ogni ciclo ha **una sola** stringa; ma tante stringhe non sono cicli (sottocicli) e il crossover semplice crea doppioni |
| **sentiero** (path) | la **permutazione** delle città nell'ordine di visita | \(2n\) stringhe per lo stesso ciclo; crossover semplice e mutazione di un gene creano **doppioni** |
| **ordinale** | \(i\)-esimo elemento = posizione della prossima città in una **lista di riferimento**, da cui cancello le città già usate | il **crossover semplice dà sempre un ciclo valido**, ma rompe i buoni blocchi a destra del taglio (Grefenstette 1985: risultati scarsi) |

??? example "Esempi di rappresentazione"
    - **Adiacente**: il ciclo 1–3–6–2–5–4–1 diventa (3, 5, 6, 1, 4, 2) (1→3, 2→5, 3→6, 4→1, 5→4, 6→2). La stringa (2, 1, 4, 5, 6, 3) **non** è un ciclo hamiltoniano: 1→2→1 è un sottociclo.
    - **Sentiero**: mutazione semplice (2, 3, 5, 6, 1, 4) → (2, 3, 2, 6, 1, 4): la città 2 compare due volte → non ammissibile.
    - **Ordinale** con lista di riferimento \(C=(1,2,3,4,5,6)\): il ciclo 3–1–6–2–5–4 diventa \(L=(3,1,4,1,2,1)\) (3 è il 3° di C → lo tolgo; 1 è il 1° di (1,2,4,5,6); 6 è il 4° di (2,4,5,6); …).
      Il ciclo 2–5–1–4–6–3 diventa \(L'=(2,4,1,2,2,1)\). Crossover a un punto dopo il 3° gene: \((3,1,4\,|\,2,2,1)\) → **3–1–6–4–5–2** e \((2,4,1\,|\,1,2,1)\) → **2–5–1–3–6–4**: entrambi cicli validi.

### Operatori per la rappresentazione adiacente

- **Alternating edges** (bordi alternati): prendo il successore un po' dal primo genitore e un po' dal secondo, alternando; se chiudo un sottociclo scelgo a caso una città non ancora inserita.
- **Subtour chunks**: alterno **blocchi** consecutivi di lunghezza casuale presi dai due genitori (così conservo la struttura locale); se un blocco rende il giro non valido aggiungo un arco casuale che non chiude cicli.
- **Greedy crossover**:
    1. scelgo il primo nodo a caso;
    2. dal nodo corrente guardo i due archi uscenti dei genitori e prendo il **più corto**;
    3. se chiude un ciclo prendo l'altro; se lo chiudono entrambi scelgo un arco (a caso) che non chiude cicli;
    4. ripeto finché il ciclo è completo.

??? example "Greedy crossover (istanza della Tabu Search)"
    Genitori \(X\) = A–B–C–D–E–F (30) e \(Y\) = A–C–E–F–D–B (30). Parto da A.

    | nodo | successore in \(X\) | successore in \(Y\) | scelta |
    |---|---|---|---|
    | A | B (9) | C (6) | A→C |
    | C | D (3) | E (4) | C→D |
    | D | E (7) | B (1) | D→B |
    | B | C (già usato) | A (chiude il ciclo) | arco libero: B→E (7) |
    | E | F (2) | F (2) | E→F, poi chiudo F→A |

    Figlio: **A–C–D–B–E–F = 25**, migliore di entrambi i genitori.

### Operatori per la rappresentazione sentiero

**Mutazione** che resta ammissibile: invece di cambiare un gene (doppioni) scelgo due tagli e **inverto** il pezzo in mezzo (= mossa 2-opt), oppure **scambio** due città.

**Crossover** fatti apposta: **PMX** (Goldberg e Lingle 1985), **OX** (Davis 1985), **CX** (Oliver 1987), OBX, **ERX** (edge recombination).

??? example "PMX e OX passo passo"
    \(x=(1,2,3,4,5,6,7,8)\), \(y=(3,7,5,1,6,8,2,4)\), tagli prima della posizione 4 e dopo la 6.

    **PMX** (Partially-Mapped):

    1. il figlio prende il pezzo centrale di \(y\): \((\ast,\ast,\ast,1,6,8,\ast,\ast)\);
    2. il pezzo definisce delle corrispondenze: \(1\leftrightarrow4\), \(6\leftrightarrow5\), \(8\leftrightarrow6\);
    3. le altre posizioni le copio da \(x\); se la città c'è già seguo la corrispondenza: posizione 1: \(1\to4\); posizione 8: \(8\to6\to5\).

    Figlio: **(4, 2, 3, 1, 6, 8, 7, 5)**; allo stesso modo l'altro figlio è (3, 7, 8, 4, 5, 6, 2, 1).

    **OX** (Order):

    1. il figlio tiene il pezzo centrale di \(x\): \((\ast,\ast,\ast,4,5,6,\ast,\ast)\);
    2. le posizioni vuote, partendo dopo il secondo taglio, le riempio con le città mancanti **nell'ordine in cui stanno in \(y\)** (letto anche lui dopo il secondo taglio: 2, 4, 3, 7, 5, 1, 6, 8 → senza 4, 5, 6: 2, 3, 7, 1, 8).

    Figlio: **(7, 1, 8, 4, 5, 6, 2, 3)**. OX conserva l'**ordine relativo** delle città.

--8<-- "fig/pmx-ox.svg"

### Un ciclo completo (rappresentazione sentiero, città 1 fissa)

Tutti i cicli partono e finiscono in 1, quindi codifico solo l'ordine delle altre città.

1. **popolazione** di permutazioni casuali;
2. **selezione**: scelgo i genitori preferendo i giri più corti;
3. **figli**: per esempio le prime due città da un genitore, le altre nell'ordine in cui compaiono nell'altro;
4. **mutazione**: su un individuo a caso scambio due città;
5. **eliminazione** dei peggiori e **integrazione** dei figli al loro posto;
6. **ripeto** con la nuova popolazione.

---

## Verifica

??? exam "Descrivi lo schema di un algoritmo genetico e i suoi ingredienti."
    Popolazione iniziale; poi ciclo: selezione dei genitori in base alla fitness (roulette, torneo, rank), crossover con probabilità pc, mutazione con probabilità pm, eventuale ricerca locale, valutazione e ricambio generazionale (classico, elitista, selezione naturale), fino alla condizione di uscita. Ingredienti: rappresentazione, popolazione iniziale, fitness, operatori, parametri.

??? exam "A cosa servono crossover e mutazione?"
    Crossover: mescola le caratteristiche di soluzioni buone sperando in figli migliori (sfruttamento, intensificazione). Mutazione: rimette variabilità quando la popolazione diventa tutta uguale e smette di migliorare (diversificazione).

??? exam "Come si gestiscono i figli non ammissibili?"
    (1) Penalità nella fitness (es. termine K·sbilanciamento nella partizione di grafi); (2) filtri di riparazione che trasformano il figlio in una soluzione ammissibile (es. greedy balancing); (3) rappresentazioni e operatori che garantiscono l'ammissibilità (rappresentazione ordinale, PMX/OX per il TSP).

??? exam "Quali rappresentazioni esistono per il TSP? Pro e contro."
    Adiacente (successori: una sola stringa per ciclo, ma molte stringhe non valide e crossover problematico), sentiero (permutazione: naturale, ma crossover e mutazione semplici creano doppioni → PMX, OX, CX, ERX, mutazione per inversione), ordinale (il crossover semplice dà sempre cicli validi ma rompe i blocchi buoni).

??? exam "Differenza tra roulette wheel, torneo e rank-based."
    Roulette: probabilità proporzionale al valore della fitness. Torneo: estraggo k individui e vince il migliore. Rank-based: probabilità legata alla posizione in classifica; così un individuo molto più forte degli altri non domina e si evita la convergenza prematura.

??? exam "Perché gli AG sono detti weak methods?"
    Perché fanno pochissime ipotesi sulla struttura del problema: basta saper rappresentare e valutare una soluzione. Per questo sono robusti e versatili, ma di solito meno efficienti di metodi specializzati.
