# 13 · Ricerca locale

!!! abstract "In breve"
    - **Ricerca locale** = parto da una soluzione ammissibile \(x\), guardo le soluzioni "vicine" (l'**intorno** o vicinato \(N(x)\)) e mi sposto su una migliore finché ne trovo. Quando non ce ne sono più sono in un **ottimo locale** e mi fermo.
    - Scelte chiave: **soluzione iniziale** (anche multistart), **vicinato** (e quanto è **forte**), **esplorazione** (*first improvement* vs *steepest descent*).
    - TSP: **2-opt** (\(O(n^2)\)), **3-opt** (\(O(n^3)\), 8 riconnessioni), **k-opt**, **Or-opt**.
    - **Ricerca locale a profondità variabile** (Kernighan-Lin per la partizione di grafi, Lin-Kernighan per il TSP): accetta anche passi intermedi che peggiorano → primo tentativo di **scappare dai minimi locali** → da qui nascono le **metaeuristiche**.

*Lezioni 14–15 — mer 21/10 e ven 23/10/2026*

---

## L'idea

È l'approccio più istintivo: andare **per tentativi**. Data \(x\) (problema di minimo, valore \(f(x)\)):

1. si definisce un **intorno** \(N(x)\);
2. si cerca in \(N(x)\) una \(y\) con \(f(y)<f(x)\);
3. se c'è, ci si sposta (**mossa**) e si riparte da \(y\); altrimenti \(x\) è un **minimo locale** e ci si ferma.

```text
Ricerca locale
  x := soluzione iniziale ammissibile
  ripeti
      cerca y in N(x) con f(y) < f(x)
      se esiste: x := y          (mossa)
  finché nessun miglioramento
  restituisci x                   (ottimo locale)
```

**Ottimo locale**: \(f(\bar x)\le f(x)\ \forall x\in N(\bar x)\). Un ottimo **globale** è anche locale, **non viceversa**.

**Search graph**: nodi = soluzioni ammissibili, archi = coppie \((x,y)\) con \(y\in N(x)\). Un'esecuzione della ricerca locale è un **cammino** nel grafo; attraversare un arco = fare una mossa.

### Le scelte di fondo

1. **Soluzione iniziale**: da un'euristica costruttiva o casuale. **Multistart**: ripetere da più soluzioni iniziali e tenere la migliore.
2. **Vicinato**: va definito con precisione; è legato al concetto di **perturbazione** di una soluzione. Un vicinato è tanto più **forte** quanto più la qualità del risultato è **indipendente dalla soluzione di partenza**.
3. **Esplorazione**: serve un algoritmo **efficiente**; un vicinato potentissimo ma impossibile da esplorare in tempi ragionevoli è inutile.
    - **First improvement**: mi sposto appena trovo una soluzione migliore;
    - **Steepest descent** (best improvement): esploro tutto il vicinato e scelgo il **massimo miglioramento**.

| Pro | Contro |
|---|---|
| semplice da capire e implementare | criterio di arresto **troppo rigido** |
| spesso buoni risultati | la maggior parte dei problemi reali ha **moltissimi minimi locali** |

!!! note "Eccezione fortunata"
    Il **simplesso** è una ricerca locale (sui vertici adiacenti) che trova l'ottimo **globale**, perché la PL è **convessa**: ogni minimo locale è globale.

### Tipi di vicinato

- **Basati sulla distanza**: soluzioni come vettori 0-1; \(N(x)\) = soluzioni a **distanza di Hamming** \(\le k\) (numero di componenti diverse).
- **Definiti da operazioni**: un insieme di mosse ammesse (inserire, togliere, scambiare...).

??? example "Knapsack: vicinato di Hamming ≤ 2"
    Pesi \(w=(6,4,3,2)\), \(B=11\), soluzione corrente \(x=\{1,3\}\) = 1010 (peso 9).

    - distanza 1: 0010 \(\{3\}\) ✓, 1000 \(\{1\}\) ✓, 1110 (peso 13) ✗, 1011 \(\{1,3,4\}\) peso 11 ✓;
    - distanza 2: 0110 ✓, 0000 ✓, 0011 ✓, 1100 (peso 10) ✓, 1111 ✗, 1001 ✓.

    Con le **operazioni** si ottiene la stessa idea: *inserimento* di un oggetto (distanza 1 in su), *eliminazione* (distanza 1 in giù), *scambio* dentro/fuori (distanza 2).

??? example "Scheduling su macchine parallele identiche \(P\|C_{max}\)"
    Due vicinati naturali: **spostare** un job da una macchina a un'altra; **scambiare** due job tra due macchine diverse.

---

## Ricerca locale per il TSP: i k-scambi

Soluzione iniziale da un'euristica costruttiva; vicinato **k-opt**: tutte le soluzioni ottenute **togliendo \(k\) archi** non adiacenti e **sostituendoli** con altri \(k\) in modo da riformare un ciclo.

### 2-opt (Flood 1956, Croes 1958)

Osservazione (caso euclideo): se un tour **si incrocia**, si può accorciare. Mossa: togliere \((i,j)\) e \((h,k)\), aggiungere \((i,h)\) e \((j,k)\) (una parte del tour viene **percorsa al contrario**).

\[
\text{mossa conveniente se}\quad c_{ij}+c_{hk} > c_{ih}+c_{jk}
\]

Vicinato di dimensione \(O(n^2)\) → ricerca locale abbastanza efficiente.

??? example "2-opt sull'istanza della lezione 12"
    Partenza dal tour del nearest neighbor **A–E–B–C–D–F** (47).

    - Togliendo (E,B) e (C,D) e aggiungendo (E,C) e (B,D): \(\Delta=7+7-6-9=-1\) → **A–E–C–B–D–F = 46**.
    - Poi togliendo (E,C) e (F,A), aggiungendo (E,F) e (C,A): \(\Delta=9+10-7-15=-3\) → **A–E–F–D–B–C = 43**, che è il tour ottimo (percorso al contrario). Nessuna mossa 2-opt migliora più.

**Inserimento di un nodo** (mossa aggiuntiva): si toglie un nodo dalla sua posizione e lo si reinserisce altrove (es. 1–2–3–4–5 → 1–3–4–2–5).

### 3-opt (Lin, 1965)

Si tolgono **3 archi** (il tour si spezza in 3 cammini \(P_1,P_2,P_3\)) e se ne aggiungono altri 3.

- Modi di scegliere gli archi: \(\binom n3\); modi di **riconnettere** i 3 cammini: **8** (inclusa quella originale) → vicinato \(O(n^3)\).
- **2-opt** e **inserimento di un nodo** sono casi particolari di mosse 3-opt.
- **Vicinato forte**: sperimentalmente, con \(n\le 50\), 3-opt trova l'ottimo circa 5 volte su 100; ripetendo da \(r\) soluzioni iniziali la probabilità di trovarlo è \(1-0{,}95^r\) (≈ 0,99 con \(r=100\)); cala al crescere di \(n\).
- **Velocizzare**: per ogni nodo \(i\) si definisce un insieme di vicini \(N(i)\) e si ammettono solo mosse con archi che hanno un estremo in \(N(i)\); se \(|N(i)|\) è costante, una mossa costa \(O(n)\) (con una grande costante).

### k-opt e Or-opt

- **k-opt**: vicinato \(O(n^k)\). Da \(k=2\) a \(k=3\) il miglioramento è **sensibile**; da 3 a 4 è **piccolo**. Il punto chiave è il **compromesso** tra costo di esplorazione e qualità.
- **Or-opt** (Or, 1976): variante di 3-opt in cui uno dei cammini spostati ha esattamente \(\ell\) archi (di solito \(\ell\le 3\): si sposta un segmento di 1–3 nodi). Qualità **intermedia** tra 2-opt e 3-opt; con \(\ell>3\) peggiora.

---

## Ricerca locale a profondità variabile

I vicinati visti sono a **profondità fissa** (k-opt fa esattamente \(k\) scambi). **Idea**: il numero di scambi per passare alla soluzione successiva **non è fissato**: si applica una sequenza di \(t\) mosse (con \(t\) che dipende dalla soluzione) ottenendo \(x_1,\dots,x_t\), si sceglie la **migliore** tra queste. Si usa una **funzione di guadagno** per la sequenza e un criterio di arresto per la sua lunghezza.

### Partizione uniforme di grafi

Grafo \(G=(V,E)\) con \(|V|=2n\) e pesi \(w_{ij}\). Una partizione \((A,B)\) è **uniforme** se \(|A|=|B|\); il **costo** è il peso degli archi tagliati:

\[
w(\delta(A))=\sum_{i\in A,\ j\in B} w_{ij}
\]

Trovare la partizione uniforme di costo minimo è **NP-difficile**.

**Vicinato swap**: scambiare un \(a\in A\) con un \(b\in B\) → \(O(n^2)\) vicini. Per ogni vertice \(v\):

- \(E_v\) = somma dei pesi verso l'**altra** classe (esterni);
- \(I_v\) = somma dei pesi verso la **propria** classe (interni);
- \(D_v=E_v-I_v\) = riduzione del taglio se sposto solo \(v\).

**Guadagno** dello swap di \(a\) e \(b\):

\[
g(a,b)=D_a+D_b-2w_{ab}
\]

(il \(-2w_{ab}\) perché l'arco \(ab\), contato come esterno in entrambi, resta tagliato).

Ricerca locale semplice: si esegue lo swap di guadagno massimo finché ce n'è uno positivo. Scambiare **due coppie** alla volta costerebbe \(O(n^4)\): troppo.

### Algoritmo di Kernighan e Lin (1970)

```text
Kernighan-Lin
  ripeti
    per i = 1..n:
       scegli a_i in A, b_i in B non bloccati con guadagno g(i) = D_a + D_b - 2 w_ab massimo
       (anche se g(i) <= 0!)
       scambiali (provvisoriamente), aggiorna E, I, D, e BLOCCA a_i e b_i
    trova k che massimizza G = g(1) + ... + g(k)
    se G > 0: esegui davvero gli scambi a_1..a_k <-> b_1..b_k
  finché G <= 0
```

Dopo \(n\) scambi provvisori le classi sono invertite (\(A^{(n)}=B\)), quindi la somma totale dei guadagni è 0. Un passo costa \(O(n^3)\). Risultati sperimentali **molto brillanti**; si applica naturalmente a problemi in cui si allocano oggetti tra **due risorse** (es. scheduling).

!!! tip "Perché funziona meglio"
    Può accettare **scambi intermedi che non migliorano** (o peggiorano) se la sequenza nel complesso migliora: è il **primo tentativo** di non restare intrappolati in un minimo locale.

??? example "Esempio (8 vertici)"
    Archi e pesi: 1–2 (1), 1–3 (2), 1–4 (1), 1–5 (1), 1–7 (1), 2–4 (3), 2–6 (1), 2–7 (2), 3–5 (2), 5–7 (3), 6–7 (1); il vertice 8 è isolato.
    Partizione iniziale \(A=\{1,2,3,4\}\), \(B=\{5,6,7,8\}\): taglio **7**.

    **Passo 1** — valori \(E/I/D\): 1: 2/4/−2 · 2: 3/4/−1 · 3: 2/2/0 · 4: 0/4/−4 · 5: 3/3/0 · 6: 1/1/0 · 7: 3/4/−1 · 8: 0/0/0.
    Massimo guadagno: \(g(3,6)=0+0-0=\mathbf 0\). **Nessuno swap singolo migliora**: la ricerca locale semplice si fermerebbe qui (taglio 7).

    **KL prosegue**: scambia 3↔6 e li blocca. Nuovi \(D\): 1: +2, 8: 0, ... → \(g(1,8)=2+0-0=\mathbf 2\); poi \(g(4,7)=-3\), \(g(2,5)=+1\).

    Guadagni \(0,\ 2,\ -3,\ 1\) → cumulati \(0,\ \mathbf 2,\ -1,\ 0\): il massimo è \(G=2\) con \(k=2\). Si eseguono gli scambi 3↔6 e 1↔8: \(A=\{2,4,6,8\}\), \(B=\{1,3,5,7\}\), taglio **5** (che qui è anche l'ottimo).

### Lin-Kernighan per il TSP

Mosse semplici → si cade presto in minimi locali scadenti; mosse complicate (k-opt con \(k\) grande) → tempi enormi. **Idea**: costruire modifiche **complesse** (k variabile) **componendo mosse semplici**, limitando lo sforzo di ricerca.

Si cercano due insiemi di \(k\) coppie di nodi:

- \(C=\{(v_{p_1},v_{q_1}),\dots,(v_{p_k},v_{q_k})\}\) archi da **togliere**,
- \(C'=\{(v_{q_1},v_{p_2}),(v_{q_2},v_{p_3}),\dots,(v_{q_k},v_{p_1})\}\) archi da **aggiungere**,

tali che: \(v_{p_i},v_{q_i}\) **adiacenti** nel tour; \(v_{q_i},v_{p_{i+1}}\) e \(v_{q_k},v_{p_1}\) **non adiacenti**; \(T\setminus C\cup C'\) è un ciclo hamiltoniano **più corto**.

Esempio: \(C=\{(1,2),(5,4),(10,9)\}\) → \(C'=\{(2,5),(4,10),(9,1)\}\) (ogni \(q_i\) si collega al \(p\) successivo, l'ultimo torna a \(p_1\)).

**Versione semplificata, passo per passo**

1. \(G:=0\), \(k:=1\). Scelgo due nodi consecutivi nel tour, \(v_{p_1}, v_{q_1}\); \(C:=\{(v_{p_1},v_{q_1})\}\), \(i:=1\).
2. Cerco due nodi \(x,y\) tali che:
    - \(x,y\) sono consecutivi nel tour e \((x,y)\notin C\);
    - sostituendo gli archi di \(C\) più \((x,y)\) con \((v_{q_1},v_{p_2}),\dots,(v_{q_i},x),(y,v_{p_1})\) ottengo ancora un ciclo;
    - il guadagno resta positivo: \(G_i + c_{p_iq_i} + c_{xy} - c_{q_ix} - c_{yp_1} > 0\), con \(G_i=\sum_{j<i}(c_{p_jq_j}-c_{q_jp_{j+1}})\).
    - Se trovo \(x,y\): li aggiungo (\(v_{p_{i+1}}:=x\), \(v_{q_{i+1}}:=y\)); se il guadagno supera il miglior \(G\) visto, aggiorno \(G\) e \(k:=i+1\); \(i:=i+1\) e ripeto il passo 2. Se non li trovo, vado al passo 3.
3. Se \(k>1\) applico al tour i \(k\) scambi migliori (tolgo \(C\), metto \(C'\)) e riparto con la ricerca locale; altrimenti mi fermo e restituisco il tour.

In pratica: allungo la sequenza un arco alla volta finché il **guadagno parziale** resta positivo, mi ricordo il miglior \(k\) e alla fine applico la sequenza migliore (se migliora). È alla base delle migliori euristiche per il TSP (es. LKH di Helsgaun).

---

## Oltre la ricerca locale: le metaeuristiche

Dalla metà degli anni '80 si sviluppano approcci che **generalizzano** la ricerca locale per superarne il difetto principale (bloccarsi nei minimi locali): le **metaeuristiche**.

| Metaeuristica | Autori, anno | Pagina |
|---|---|---|
| Simulated Annealing | Kirkpatrick, Gelatt, Vecchi 1983 | [15](15-simulated-annealing.md) |
| Tabu Search | Glover 1986 | [14](14-tabu-search.md) |
| Algoritmi genetici | Holland 1975 | [16](16-genetici.md) |
| Variable Neighborhood Search | Mladenović, Hansen 1997 | [18](18-altre-metaeuristiche-1.md) |
| Iterated Local Search | Lourenço, Martin, Stützle 2003 | [18](18-altre-metaeuristiche-1.md) |
| Guided Local Search | Voudouris, Tsang 1995 | [18](18-altre-metaeuristiche-1.md) |
| Dynamic Local Search | Hoos, Stützle 2004 | [18](18-altre-metaeuristiche-1.md) |
| GRASP | Feo, Resende 1989 | [19](19-altre-metaeuristiche-2.md) |
| ALNS | Ropke, Pisinger 2006 | [19](19-altre-metaeuristiche-2.md) |
| Scatter Search, Path Relinking | Glover 1977; 1989/1993 | [19](19-altre-metaeuristiche-2.md) |
| Ant Colony Optimization | Colorni, Dorigo, Maniezzo 1992 | [19](19-altre-metaeuristiche-2.md) |
| Very Large Neighborhood Search | Ahuja et al. 2002 | |
| Memetic algorithms | Moscato 1989 | |

---

## Verifica

??? exam "Descrivi lo schema della ricerca locale e le scelte progettuali."
    Soluzione iniziale → esplorazione del vicinato → mossa se miglioramento → stop in un ottimo locale. Scelte: soluzione iniziale (costruttiva, casuale, multistart), definizione del vicinato (forza vs costo di esplorazione), strategia di esplorazione (first improvement vs steepest descent).

??? exam "Spiega 2-opt e 3-opt per il TSP, con dimensione del vicinato."
    2-opt: rimuove 2 archi e riconnette nell'unico altro modo possibile (inverte un segmento); conviene se \(c_{ij}+c_{hk}>c_{ih}+c_{jk}\); vicinato \(O(n^2)\). 3-opt: rimuove 3 archi, 8 riconnessioni, vicinato \(O(n^3)\), contiene 2-opt e l'inserimento di un nodo. k-opt: \(O(n^k)\), beneficio marginale piccolo oltre k = 3. Or-opt: sposta segmenti di al più 3 nodi.

??? exam "Che cosa si intende per forza di un vicinato?"
    Un vicinato è tanto più forte quanto più la qualità della soluzione finale è indipendente dalla soluzione di partenza (cioè quanto meno ottimi locali "cattivi" ha).

??? exam "Descrivi l'algoritmo di Kernighan-Lin per la partizione uniforme di grafi."
    Definizioni di \(E_v,I_v,D_v\) e guadagno \(g=D_a+D_b-2w_{ab}\). A ogni passo si sceglie lo swap di guadagno massimo tra vertici non bloccati (anche se negativo), lo si esegue provvisoriamente e si bloccano i vertici; dopo n swap si sceglie k che massimizza la somma cumulata dei guadagni; se positiva si applicano i primi k swap e si ripete, altrimenti stop. Complessità \(O(n^3)\) per passo. Permette di uscire da ottimi locali rispetto allo swap singolo.

??? exam "Che cos'è la ricerca locale a profondità variabile? Fai un esempio."
    Una ricerca locale in cui la mossa è una sequenza di mosse elementari di lunghezza non fissata, scelta in base a una funzione di guadagno cumulato: Kernighan-Lin (partizione di grafi), Lin-Kernighan (TSP).

??? exam "Perché il simplesso è una ricerca locale che trova l'ottimo globale?"
    Perché si muove tra vertici adiacenti migliorando l'obiettivo e la PL è un problema convesso: ogni ottimo locale è globale.
