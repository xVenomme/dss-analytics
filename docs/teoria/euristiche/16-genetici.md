# 16 · Algoritmi genetici

!!! abstract "In breve"
    Gli **algoritmi genetici** (Holland, 1975) sono metaeuristiche **di popolazione** ispirate all'evoluzione: una **popolazione** di soluzioni (**cromosomi**, stringhe di **geni**) evolve per **generazioni** tramite **selezione** dei genitori (in base alla **fitness**), **crossover** (ricombinazione), **mutazione** (diversificazione) e **ricambio generazionale**. Sono *weak methods*: servono poche conoscenze sul problema (basta saper valutare una soluzione). Il punto critico è la **rappresentazione**: crossover e mutazione possono generare figli **non ammissibili**, gestiti con **penalità** nella fitness o con **filtri di riparazione**, oppure con operatori dedicati (per il TSP: PMX, OX, CX, ERX, greedy crossover…).

*Lezioni 17 e 19 — mer 28/10 e mar 3/11/2026*

---

## Metaeuristiche a confronto

- **Simulated Annealing**: esce dai minimi locali con mosse **casuali controllate**.
- **Tabu Search**: usa **strutture di memoria** per non ciclare e non tornare su soluzioni visitate.
- **Algoritmi genetici**: lavorano su una **popolazione** di soluzioni e le **ricombinano**.

Quale è migliore? **Dipende** dalle esigenze: il SA è più facile da implementare e capire; la TS è più flessibile e spesso dà risultati migliori, ma richiede più conoscenza del problema e più tuning.

---

## L'idea

Ho un insieme di soluzioni, alcune buone e altre meno; la qualità si misura con la **fitness function** (spesso coincide con la funzione obiettivo, ma non sempre). Per sperare di trovarne di migliori **accoppio** le soluzioni: i figli formano una nuova **generazione**; se è troppo numerosa la **seleziono**, e ricomincio (nipoti, pronipoti…) per un certo numero di generazioni.

| Natura | Algoritmo |
|---|---|
| individuo / cromosoma | soluzione codificata (es. stringa di bit o di interi) |
| gene | singola componente della stringa |
| fitness | qualità della soluzione |
| riproduzione (crossover) | combinazione di due soluzioni |
| mutazione | piccola modifica casuale |
| selezione naturale | sopravvivenza delle soluzioni migliori |

**Perché "weak methods"**: fanno pochissime ipotesi sul problema → **robusti e versatili**, applicabili a moltissimi problemi (anche se la sola conoscenza è la procedura di valutazione).

---

## Ingredienti

1. **Rappresentazione** delle soluzioni (cromosomi);
2. criterio per generare la **popolazione iniziale**;
3. **funzione di fitness**;
4. **operatori genetici**: crossover e mutazione;
5. valori dei **parametri** (dimensione della popolazione, \(p_c\), \(p_m\), numero di generazioni…).

### Crossover

Genitori \(X=x_1\dots x_n\), \(Y=y_1\dots y_n\):

- **a un punto** (semplice): punto di rottura casuale \(i\), si scambiano le code: \(F_1=x_1\dots x_i\,y_{i+1}\dots y_n\), \(F_2=y_1\dots y_i\,x_{i+1}\dots x_n\);
- **a due punti** ("doppio"): si scambia il tratto tra due tagli;
- **uniforme**: ogni gene del figlio viene da \(X\) con probabilità \(p\), da \(Y\) con probabilità \(1-p\) (se i genitori hanno lo stesso gene, il figlio lo eredita di sicuro).

Si applica con probabilità \(p_c\) (*probabilità di crossover*).

### Mutazione

Dopo un po' le soluzioni **smettono di migliorare** (la popolazione diventa omogenea): la mutazione **diversifica** alterando un gene a caso (es. complemento di un bit con probabilità \(p_m\)). Agisce sui **nuovi nati** e dipende molto dal problema.

### Selezione dei genitori

Probabilità di essere scelto **proporzionale alla fitness** → si trasmette il patrimonio genetico migliore.

- **Roulette wheel**: spicchio di roulette proporzionale alla fitness, \(P(x)=\tilde f(x)/\sum_y \tilde f(y)\);
- **Tournament**: si estraggono a caso alcuni individui e si prende il migliore;
- **Rank-based roulette**: lo spicchio dipende dalla **posizione in classifica**, non dal valore della fitness (evita che un super-individuo domini).

### Ricambio generazionale

Serve a mantenere costante la dimensione della popolazione:

1. **classico**: i figli sostituiscono interamente i genitori;
2. **classico con eccezione (elitismo)**: si salva il migliore in assoluto se nessun figlio è migliore;
3. **selezione naturale** tra genitori e figli: sopravvivono i migliori.

### Condizione di uscita

Soluzione con fitness giudicata soddisfacente, oppure numero prefissato di generazioni.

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

\(n\) lavori con durate \(p_j\) da assegnare a \(m\) macchine identiche minimizzando il **makespan** (carico della macchina più carica). Cromosoma = stringa di \(n\) interi in \(\{1,\dots,m\}\): il gene \(j\) dice su che macchina va il lavoro \(j\).

??? example "Crossover uniforme: due genitori mediocri, un figlio ottimo"
    Durate \(p=(3,4,5,6,7,8)\), \(m=3\). Somma 33 → lower bound \(\lceil 33/3\rceil = 11\).

    | | cromosoma | carichi M1, M2, M3 | makespan |
    |---|---|---|---|
    | \(X\) | (3, 3, 2, 1, 3, 2) | 6, 13, 14 | 14 |
    | \(Y\) | (1, 3, 3, 2, 2, 1) | 11, 13, 9 | 13 |
    | figlio \(Z\) (geni 1, 4, 6 da \(Y\); 2, 3, 5 da \(X\)) | (1, 3, 2, 2, 3, 1) | 11, 11, 11 | **11 = ottimo** |

    Qui ogni combinazione di geni è **ammissibile** (qualunque stringa è un assegnamento valido): caso fortunato. Mutazione naturale: spostare un lavoro su un'altra macchina.

---

## Esempio 2 · Partizione uniforme di grafi (Rolland e Pirkul, 1992–1994)

Partizione \((A,B)\) dei \(2n\) nodi con \(|A|=|B|=n\) e **taglio** di peso minimo. Cromosoma: \(2n\) bit, \(x_i=0\) se \(i\in A\), \(1\) se \(i\in B\).

**Problema**: il crossover semplice può dare figli **sbilanciati** (non ammissibili). Due rimedi:

1. **Fitness penalizzata** (1992): da massimizzare
   \[
   \tilde f(x) = C - \Big(\sum_{i<j} c_{ij}\,|x_i-x_j|\Big) - K\,\Big|\textstyle\sum_i x_i - n\Big|
   \]
   (taglio + penalità di sbilanciamento), con \(C, K\) grandi, es. \(C = n^2\max c_{ij}\), \(K = 2n\max c_{ij}\). Un figlio sbilanciato ha fitness bassa e tende a sparire.
2. **Filtro di riparazione** (*repair method*, 1994) — **greedy balancing**: finché la partizione è sbilanciata, nel lato più numeroso si prende il nodo \(a\) con massimo \(D_a=E_a-I_a\) (costo esterno − interno, come in [Kernighan-Lin](13-ricerca-locale.md#algoritmo-di-kernighan-e-lin-1970)) e lo si sposta nell'altro lato.

Selezione dei genitori proporzionale a \(\tilde f\).

---

## Esempio 3 · TSP

### Rappresentazioni

| Rappresentazione | Cosa contiene | Pro / contro |
|---|---|---|
| **adiacente** | \(x_i\) = città che **segue** \(i\) nel ciclo | ogni ciclo ha **una** sola stringa; ma molte stringhe non sono cicli (sottocicli) e il crossover semplice crea duplicati |
| **sentiero** (path) | la **permutazione** di visita | \(2n\) stringhe per lo stesso ciclo; crossover semplice e mutazione di un gene danno **duplicati** |
| **ordinale** | \(i\)-esimo elemento = posizione della prossima città in una **lista di riferimento** da cui si cancellano le città usate | il **crossover semplice dà sempre un ciclo valido**, ma distrugge i buoni blocchi a destra del taglio (Grefenstette 1985: risultati scarsi) |

??? example "Esempi di rappresentazione"
    - **Adiacente**: il ciclo 1–3–6–2–5–4–1 è (3, 5, 6, 1, 4, 2) (1→3, 2→5, 3→6, 4→1, 5→4, 6→2). La stringa (2, 1, 4, 5, 6, 3) **non** è un ciclo hamiltoniano: 1→2→1 è un sottociclo.
    - **Ordinale** con lista di riferimento \(C=(1,2,3,4,5,6)\): il ciclo 3–1–6–2–5–4 diventa \(L=(3,1,4,1,2,1)\) (3 è il 3° di C → tolgo 3; 1 è il 1° di (1,2,4,5,6); 6 è il 4° di (2,4,5,6); …).
      Il ciclo 2–5–1–4–6–3 diventa \(L'=(2,4,1,2,2,1)\). Crossover a un punto dopo il 3° gene: \((3,1,4\,|\,2,2,1)\) → **3–1–6–4–5–2** e \((2,4,1\,|\,1,2,1)\) → **2–5–1–3–6–4**: entrambi cicli validi.

### Operatori per la rappresentazione adiacente

- **Alternating edges**: si prende alternativamente il successore dal primo e dal secondo genitore; se si chiude un sottociclo si sceglie a caso una città non ancora inserita.
- **Subtour chunks**: si alternano **blocchi** consecutivi di lunghezza casuale presi dai due genitori (si preserva la struttura locale); se un blocco rende il giro non valido si aggiunge un arco casuale che non chiude cicli.
- **Greedy (euristico) crossover**: dal nodo corrente si confrontano i due archi uscenti dei genitori e si prende il **più corto**; se chiude un ciclo si prende l'altro; se lo chiudono entrambi si sceglie un arco (casuale) che non chiude cicli.

??? example "Greedy crossover (istanza della Tabu Search)"
    Genitori \(X\) = A–B–C–D–E–F (30) e \(Y\) = A–C–E–F–D–B (30). Partenza da A.

    | nodo | successore in \(X\) | successore in \(Y\) | scelta |
    |---|---|---|---|
    | A | B (9) | C (6) | A→C |
    | C | D (3) | E (4) | C→D |
    | D | E (7) | B (1) | D→B |
    | B | C (già usato) | A (chiude il ciclo) | arco libero: B→E (7) |
    | E | F (2) | F (2) | E→F, poi si chiude F→A |

    Figlio: **A–C–D–B–E–F = 25**, migliore di entrambi i genitori.

### Operatori per la rappresentazione sentiero

**Mutazione** ammissibile: invece di cambiare un gene (duplicati), si scelgono due tagli e si **inverte** la sottosequenza (= mossa 2-opt), oppure si **scambiano** due città.

**Crossover** dedicati: **PMX** (Goldberg e Lingle 1985), **OX** (Davis 1985), **CX** (Oliver 1987), OBX, **ERX** (edge recombination).

??? example "PMX e OX passo passo"
    \(x=(1,2,3,4,5,6,7,8)\), \(y=(3,7,5,1,6,8,2,4)\), tagli prima della posizione 4 e dopo la 6.

    **PMX** (Partially-Mapped): il figlio riceve il tratto centrale di \(y\): \((\ast,\ast,\ast,1,6,8,\ast,\ast)\). Le corrispondenze del tratto sono \(1\leftrightarrow4\), \(6\leftrightarrow5\), \(8\leftrightarrow6\). Le altre posizioni si prendono da \(x\); se la città è già presente si segue la corrispondenza: posizione 1: \(1\to4\); posizione 8: \(8\to6\to5\).
    Figlio: **(4, 2, 3, 1, 6, 8, 7, 5)**; simmetricamente l'altro figlio è (3, 7, 8, 4, 5, 6, 2, 1).

    **OX** (Order): il figlio conserva il tratto centrale di \(x\): \((\ast,\ast,\ast,4,5,6,\ast,\ast)\); le posizioni vuote, partendo dopo il secondo taglio, si riempiono con le città mancanti **nell'ordine in cui compaiono in \(y\)** (letto anch'esso dopo il secondo taglio: 2, 4, 3, 7, 5, 1, 6, 8 → senza 4, 5, 6: 2, 3, 7, 1, 8).
    Figlio: **(7, 1, 8, 4, 5, 6, 2, 3)**. OX conserva l'**ordine relativo** delle città.

### Un ciclo completo (rappresentazione sentiero, città 1 fissa)

1. **popolazione** di permutazioni casuali;
2. **selezione**: si scelgono i genitori preferendo i giri più corti;
3. **figli**: es. le prime due città da un genitore, le altre nell'ordine in cui compaiono nell'altro;
4. **mutazione**: su un individuo a caso si scambiano due città;
5. **eliminazione** dei peggiori e **integrazione** dei figli al loro posto;
6. si **ripete** con la nuova popolazione.

---

## Verifica

??? exam "Descrivi lo schema di un algoritmo genetico e i suoi ingredienti."
    Popolazione iniziale; ciclo di selezione dei genitori in base alla fitness (roulette, torneo, rank), crossover con probabilità pc, mutazione con probabilità pm, eventuale ricerca locale, valutazione e ricambio generazionale (classico, elitista, selezione naturale) fino alla condizione di uscita. Ingredienti: rappresentazione, popolazione iniziale, fitness, operatori, parametri.

??? exam "A cosa servono crossover e mutazione?"
    Crossover: combina caratteristiche di soluzioni buone sperando di ottenere figli migliori (intensificazione/sfruttamento). Mutazione: introduce variabilità quando la popolazione diventa omogenea e smette di migliorare (diversificazione).

??? exam "Come si gestiscono i figli non ammissibili?"
    (1) Penalità nella fitness (es. termine K·sbilanciamento nella partizione di grafi); (2) filtri di riparazione che trasformano il figlio in una soluzione ammissibile (es. greedy balancing); (3) rappresentazioni e operatori che garantiscono l'ammissibilità (rappresentazione ordinale, PMX/OX per il TSP).

??? exam "Quali rappresentazioni esistono per il TSP? Pro e contro."
    Adiacente (successori: unica per ciclo, ma stringhe non valide e crossover problematico), sentiero (permutazione: naturale, ma crossover e mutazione semplici danno duplicati → PMX, OX, CX, ERX, mutazione per inversione), ordinale (crossover semplice sempre ammissibile ma distrugge i blocchi buoni).

??? exam "Differenza tra roulette wheel, torneo e rank-based."
    Roulette: probabilità proporzionale al valore della fitness. Torneo: si estraggono k individui e vince il migliore. Rank-based: probabilità proporzionale alla posizione in classifica, riduce il dominio di individui molto migliori degli altri e la convergenza prematura.

??? exam "Perché gli AG sono detti weak methods?"
    Perché fanno pochissime assunzioni sulla struttura del problema: basta saper rappresentare e valutare una soluzione. Ciò li rende robusti e versatili, ma in genere meno efficienti di metodi specializzati.
