# 13 · Ricerca locale

!!! abstract "In breve"
    - **Ricerca locale** = parto da una soluzione ammissibile \(x\), guardo le soluzioni "vicine" (l'**intorno** o vicinato \(N(x)\)) e mi sposto su una migliore finché ne trovo. Quando non ce ne sono più sono in un **ottimo locale** e mi fermo.
    - Scelte chiave: **soluzione iniziale** (anche multistart), **vicinato** (e quanto è **forte**), **esplorazione** (*first improvement* vs *steepest descent*).
    - TSP: **2-opt** (\(O(n^2)\)), **3-opt** (\(O(n^3)\), 8 riconnessioni), **k-opt**, **Or-opt**.
    - **Ricerca locale a profondità variabile** (Kernighan-Lin per la partizione di grafi, Lin-Kernighan per il TSP): accetta anche passi intermedi che peggiorano → primo tentativo di **scappare dai minimi locali** → da qui nascono le **metaeuristiche**.

*Lezioni 14–15 — mer 21/10 e ven 23/10/2026*

---

## L'idea

È l'approccio più istintivo: andare **per tentativi**. Ho una soluzione \(x\) (problema di minimo, valore \(f(x)\)):

1. definisco un **intorno** \(N(x)\) = le soluzioni che ottengo modificando poco \(x\);
2. cerco in \(N(x)\) una \(y\) con \(f(y)<f(x)\);
3. se c'è, mi sposto su \(y\) (**mossa**) e riparto da lì; se non c'è, \(x\) è un **minimo locale** e mi fermo.

```text
Ricerca locale
  x := soluzione iniziale ammissibile
  ripeti
      cerca y in N(x) con f(y) < f(x)
      se esiste: x := y          (mossa)
  finché nessun miglioramento
  restituisci x                   (ottimo locale)
```

**Ottimo locale** = nessun vicino è migliore: \(f(\bar x)\le f(x)\ \forall x\in N(\bar x)\).
Occhio: un ottimo **globale** è anche locale, ma **non viceversa**.

--8<-- "fig/minimi-locali.svg"

**Search graph** (modo utile per immaginarla):

- nodi = soluzioni ammissibili;
- archi = coppie \((x,y)\) con \(y\in N(x)\).

Un'esecuzione della ricerca locale è un **cammino** in questo grafo; ogni arco percorso è una mossa.

### Le scelte di fondo

1. **Soluzione iniziale**: da un'euristica costruttiva oppure a caso. **Multistart** = ripeto da più soluzioni iniziali e tengo la migliore.
2. **Vicinato**: va definito con precisione; è legato all'idea di **perturbare** una soluzione.
    - Un vicinato è tanto più **forte** quanto più il risultato finale **non dipende** dalla soluzione di partenza.
3. **Esplorazione**: serve un modo **efficiente** di esplorare il vicinato. Un vicinato potentissimo che non riesco a esplorare in tempi ragionevoli non serve a niente.
    - **First improvement**: mi sposto appena trovo una soluzione migliore;
    - **Steepest descent** (best improvement): guardo tutto il vicinato e prendo il **miglioramento più grande**.

| Pro | Contro |
|---|---|
| semplice da capire e da implementare | il criterio di arresto è **troppo rigido** (mi fermo al primo minimo locale) |
| spesso dà buoni risultati | i problemi reali hanno **moltissimi minimi locali** |

!!! note "Eccezione fortunata"
    Il **simplesso** è una ricerca locale (si sposta tra vertici adiacenti) che trova l'ottimo **globale**. Motivo: la PL è **convessa**, quindi ogni minimo locale è globale.

### Tipi di vicinato

- **Basati sulla distanza**: vedo le soluzioni come vettori 0-1; \(N(x)\) = soluzioni a **distanza di Hamming** \(\le k\) (numero di componenti diverse).
- **Definiti da operazioni**: un elenco di mosse ammesse (inserire, togliere, scambiare...).

??? example "Knapsack: vicinato di Hamming ≤ 2"
    Pesi \(w=(6,4,3,2)\), \(B=11\), soluzione corrente \(x=\{1,3\}\) = 1010 (peso 9).

    - distanza 1: 0010 \(\{3\}\) ✓, 1000 \(\{1\}\) ✓, 1110 (peso 13) ✗, 1011 \(\{1,3,4\}\) peso 11 ✓;
    - distanza 2: 0110 ✓, 0000 ✓, 0011 ✓, 1100 (peso 10) ✓, 1111 ✗, 1001 ✓.

    Con le **operazioni** ottengo la stessa cosa: *inserimento* di un oggetto (distanza 1 in su), *eliminazione* (distanza 1 in giù), *scambio* dentro/fuori (distanza 2).

??? example "Scheduling su macchine parallele identiche \(P\|C_{max}\)"
    Due vicinati naturali:

    - **spostare** un job da una macchina a un'altra;
    - **scambiare** due job che stanno su macchine diverse.

---

## Ricerca locale per il TSP: i k-scambi

Soluzione iniziale: da un'euristica costruttiva. Vicinato **k-opt** = tutti i tour che ottengo **togliendo \(k\) archi** (non adiacenti) e **rimettendone** altri \(k\) in modo da richiudere il ciclo.

### 2-opt (Flood 1956, Croes 1958)

Osservazione (caso euclideo): se il tour **si incrocia**, posso accorciarlo.

Mossa: tolgo \((i,j)\) e \((h,k)\), aggiungo \((i,h)\) e \((j,k)\). In pratica un pezzo del giro viene **percorso al contrario**.

--8<-- "fig/due-opt.svg"

\[
\text{la mossa conviene se}\quad c_{ij}+c_{hk} > c_{ih}+c_{jk}
\]

Il vicinato ha \(O(n^2)\) elementi → ricerca locale abbastanza veloce.

??? example "2-opt sull'istanza della lezione 12"
    Parto dal tour del nearest neighbor **A–E–B–C–D–F** (47).

    - Tolgo (E,B) e (C,D), metto (E,C) e (B,D): \(\Delta=7+7-6-9=-1\) → **A–E–C–B–D–F = 46**.
    - Tolgo (E,C) e (F,A), metto (E,F) e (C,A): \(\Delta=9+10-7-15=-3\) → **A–E–F–D–B–C = 43**, che è il tour ottimo (percorso al contrario). Nessuna mossa 2-opt migliora più.

**Inserimento di un nodo** (altra mossa utile): tolgo un nodo dalla sua posizione e lo rimetto altrove (es. 1–2–3–4–5 → 1–3–4–2–5).

### 3-opt (Lin, 1965)

Tolgo **3 archi**: il tour si spezza in 3 cammini \(P_1,P_2,P_3\). Poi rimetto altri 3 archi.

- Modi di scegliere i 3 archi: \(\binom n3\). Modi di **riconnettere** i 3 cammini: **8** (compresa quella di partenza) → vicinato \(O(n^3)\).
- **2-opt** e **inserimento di un nodo** sono casi particolari di mosse 3-opt.
- È un **vicinato forte**: sperimentalmente, con \(n\le 50\), 3-opt trova l'ottimo circa 5 volte su 100. Ripartendo da \(r\) soluzioni iniziali, la probabilità di trovarlo almeno una volta è \(1-0{,}95^r\) (≈ 0,99 con \(r=100\)). Al crescere di \(n\) questa probabilità cala.
- **Come velocizzarlo**: per ogni nodo \(i\) fisso un insieme di vicini \(N(i)\) e ammetto solo mosse con archi che hanno un estremo in \(N(i)\). Se \(|N(i)|\) è costante, una mossa costa \(O(n)\) (con una costante grande).

### k-opt e Or-opt

- **k-opt**: vicinato \(O(n^k)\). Passando da \(k=2\) a \(k=3\) il miglioramento si vede; da 3 a 4 è **piccolo**. Il punto è il **compromesso** tra costo dell'esplorazione e qualità.
- **Or-opt** (Or, 1976): variante di 3-opt in cui uno dei cammini spostati ha esattamente \(\ell\) archi, di solito \(\ell\le 3\). In pratica: sposto un **segmento di 1–3 nodi** in un altro punto del giro. Qualità **a metà** tra 2-opt e 3-opt; con \(\ell>3\) peggiora.

---

## Ricerca locale a profondità variabile

I vicinati visti finora sono a **profondità fissa**: k-opt fa sempre esattamente \(k\) scambi.

**Idea**: il numero di scambi per passare alla soluzione successiva **non è fissato**.

- Applico una sequenza di \(t\) mosse (con \(t\) che dipende dalla soluzione) e ottengo \(x_1,\dots,x_t\).
- Scelgo la **migliore** tra queste.
- Mi servono una **funzione di guadagno** per valutare la sequenza e un criterio per decidere quando smettere di allungarla.

### Partizione uniforme di grafi

Grafo \(G=(V,E)\) con \(|V|=2n\) nodi e pesi \(w_{ij}\) sugli archi.

- Partizione \((A,B)\) **uniforme** = le due parti hanno la stessa taglia, \(|A|=|B|\).
- **Costo** = peso degli archi tagliati (che vanno da \(A\) a \(B\)):

\[
w(\delta(A))=\sum_{i\in A,\ j\in B} w_{ij}
\]

Trovare la partizione uniforme di costo minimo è **NP-difficile**.

**Vicinato swap**: scambio un \(a\in A\) con un \(b\in B\) → \(O(n^2)\) vicini. Per ogni vertice \(v\) definisco:

- \(E_v\) = peso degli archi verso l'**altra** parte (esterni);
- \(I_v\) = peso degli archi verso la **propria** parte (interni);
- \(D_v=E_v-I_v\) = di quanto scende il taglio se sposto solo \(v\).

**Guadagno** dello scambio \(a\leftrightarrow b\):

\[
g(a,b)=D_a+D_b-2w_{ab}
\]

Perché il \(-2w_{ab}\): l'arco \(ab\) l'ho contato come esterno sia in \(D_a\) sia in \(D_b\), ma dopo lo scambio resta tagliato.

Ricerca locale semplice: eseguo lo swap di guadagno massimo finché ce n'è uno positivo.
Allargare il vicinato a **due coppie** alla volta costerebbe \(O(n^4)\): troppo.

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

A parole:

- faccio \(n\) scambi **provvisori**, ognuno il migliore possibile tra i nodi non ancora bloccati, **anche se peggiora**;
- dopo \(n\) scambi le due parti si sono invertite (\(A^{(n)}=B\)), quindi la somma di tutti i guadagni è 0;
- guardo i guadagni **cumulati** e tengo solo i primi \(k\) scambi, quelli che danno il guadagno totale massimo.

Un passo costa \(O(n^3)\). Risultati sperimentali **molto buoni**. Si usa bene in tutti i problemi dove divido oggetti tra **due risorse** (es. scheduling su due macchine).

!!! tip "Perché funziona meglio"
    Accetta **scambi intermedi che non migliorano** (o peggiorano) se la sequenza **nel complesso** migliora. È il **primo tentativo** di non restare bloccati in un minimo locale.

??? example "Esempio (8 vertici)"
    Archi e pesi: 1–2 (1), 1–3 (2), 1–4 (1), 1–5 (1), 1–7 (1), 2–4 (3), 2–6 (1), 2–7 (2), 3–5 (2), 5–7 (3), 6–7 (1); il vertice 8 è isolato.
    Partizione iniziale \(A=\{1,2,3,4\}\), \(B=\{5,6,7,8\}\): taglio **7**.

    **Passo 1** — valori \(E/I/D\): 1: 2/4/−2 · 2: 3/4/−1 · 3: 2/2/0 · 4: 0/4/−4 · 5: 3/3/0 · 6: 1/1/0 · 7: 3/4/−1 · 8: 0/0/0.
    Guadagno massimo: \(g(3,6)=0+0-0=\mathbf 0\). **Nessuno swap singolo migliora**: la ricerca locale semplice si fermerebbe qui (taglio 7).

    **KL invece va avanti**: scambia 3↔6 e li blocca. Nuovi \(D\): 1: +2, 8: 0, ... → \(g(1,8)=2+0-0=\mathbf 2\); poi \(g(4,7)=-3\), \(g(2,5)=+1\).

    Guadagni \(0,\ 2,\ -3,\ 1\) → cumulati \(0,\ \mathbf 2,\ -1,\ 0\): il massimo è \(G=2\) con \(k=2\). Eseguo davvero 3↔6 e 1↔8: \(A=\{2,4,6,8\}\), \(B=\{1,3,5,7\}\), taglio **5** (qui è anche l'ottimo).

### Lin-Kernighan per il TSP

Il dilemma:

- mosse semplici → cado presto in minimi locali scadenti;
- mosse complicate (k-opt con \(k\) grande) → tempi enormi.

**Idea**: costruisco modifiche **complesse** (con \(k\) variabile) **mettendo in fila mosse semplici**, e limito lo sforzo di ricerca.

Cerco due insiemi di \(k\) coppie di nodi:

- \(C=\{(v_{p_1},v_{q_1}),\dots,(v_{p_k},v_{q_k})\}\) = archi da **togliere**;
- \(C'=\{(v_{q_1},v_{p_2}),(v_{q_2},v_{p_3}),\dots,(v_{q_k},v_{p_1})\}\) = archi da **aggiungere**;

con queste regole:

- \(v_{p_i},v_{q_i}\) sono **adiacenti** nel tour (sono archi del tour);
- \(v_{q_i},v_{p_{i+1}}\) e \(v_{q_k},v_{p_1}\) **non** sono adiacenti;
- \(T\setminus C\cup C'\) è ancora un ciclo hamiltoniano, ed è **più corto**.

Esempio: \(C=\{(1,2),(5,4),(10,9)\}\) → \(C'=\{(2,5),(4,10),(9,1)\}\) (ogni \(q_i\) si collega al \(p\) successivo, l'ultimo torna a \(p_1\)).

**Versione semplificata, passo per passo**

1. \(G:=0\), \(k:=1\). Scelgo due nodi consecutivi nel tour, \(v_{p_1}, v_{q_1}\); \(C:=\{(v_{p_1},v_{q_1})\}\), \(i:=1\).
2. Cerco due nodi \(x,y\) tali che:
    - \(x,y\) sono consecutivi nel tour e \((x,y)\notin C\);
    - sostituendo gli archi di \(C\) più \((x,y)\) con \((v_{q_1},v_{p_2}),\dots,(v_{q_i},x),(y,v_{p_1})\) ottengo ancora un ciclo;
    - il guadagno resta positivo: \(G_i + c_{p_iq_i} + c_{xy} - c_{q_ix} - c_{yp_1} > 0\), con \(G_i=\sum_{j<i}(c_{p_jq_j}-c_{q_jp_{j+1}})\).
    - Se trovo \(x,y\): li aggiungo (\(v_{p_{i+1}}:=x\), \(v_{q_{i+1}}:=y\)); se il guadagno supera il miglior \(G\) visto, aggiorno \(G\) e \(k:=i+1\); \(i:=i+1\) e ripeto il passo 2. Se non li trovo, vado al passo 3.
3. Se \(k>1\) applico al tour i \(k\) scambi migliori (tolgo \(C\), metto \(C'\)) e riparto con la ricerca locale; altrimenti mi fermo e restituisco il tour.

In pratica: allungo la sequenza un arco alla volta finché il **guadagno parziale** resta positivo, mi ricordo il miglior \(k\) e alla fine applico la sequenza migliore (se migliora).
Da ricordare: è alla base delle migliori euristiche per il TSP (es. LKH di Helsgaun).

---

## Oltre la ricerca locale: le metaeuristiche

Dalla metà degli anni '80 nascono metodi che **generalizzano** la ricerca locale per risolvere il suo difetto principale (bloccarsi nei minimi locali): le **metaeuristiche**.

| Metaeuristica | Autori, anno | Pagina |
|---|---|---|
| Simulated Annealing | Kirkpatrick, Gelatt, Vecchi 1983 | [15](15-simulated-annealing.md) |
| Tabu Search | Glover 1986 | [14](14-tabu-search.md) |
| Algoritmi genetici | Holland 1975 | [16](16-genetici.md) |
| Variable Neighborhood Search | Mladenović, Hansen 1997 | [18](18-altre-metaeuristiche-1.md) |
| Iterated Local Search | Lourenço, Martin, Stützle 2003 | [18](18-altre-metaeuristiche-1.md) |
| Guided Local Search | Voudouris, Tsang 1995 | [18](18-altre-metaeuristiche-1.md) |
| Dynamic Local Search | Hoos, Stützle 2004 | [18](18-altre-metaeuristiche-1.md) |
| GRASP | Feo, Resende 1989 | [18](18-altre-metaeuristiche-1.md#grasp) |
| ALNS | Ropke, Pisinger 2006 | [18](18-altre-metaeuristiche-1.md#adaptive-lns-alns) |
| Scatter Search, Path Relinking | Glover 1977; 1989/1993 | [19](19-altre-metaeuristiche-2.md) |
| Ant Colony Optimization | Colorni, Dorigo, Maniezzo 1992 | [19](19-altre-metaeuristiche-2.md) |
| Very Large Neighborhood Search | Ahuja et al. 2002 | |
| Memetic algorithms | Moscato 1989 | |

---

## Verifica

??? exam "Descrivi lo schema della ricerca locale e le scelte progettuali."
    Soluzione iniziale → guardo il vicinato → mi sposto se trovo un miglioramento → mi fermo in un ottimo locale. Scelte: soluzione iniziale (costruttiva, casuale, multistart), vicinato (forza contro costo dell'esplorazione), modo di esplorare (first improvement o steepest descent).

??? exam "Spiega 2-opt e 3-opt per il TSP, con dimensione del vicinato."
    2-opt: tolgo 2 archi e riconnetto nell'unico altro modo possibile (inverto un pezzo di giro); conviene se \(c_{ij}+c_{hk}>c_{ih}+c_{jk}\); vicinato \(O(n^2)\). 3-opt: tolgo 3 archi, 8 modi di riconnettere, vicinato \(O(n^3)\), contiene 2-opt e l'inserimento di un nodo. k-opt: \(O(n^k)\), oltre k = 3 il guadagno è piccolo. Or-opt: sposto segmenti di al più 3 nodi.

??? exam "Che cosa si intende per forza di un vicinato?"
    Un vicinato è tanto più forte quanto meno il risultato finale dipende dalla soluzione di partenza (cioè quanti meno ottimi locali "cattivi" ha).

??? exam "Descrivi l'algoritmo di Kernighan-Lin per la partizione uniforme di grafi."
    Definisco \(E_v,I_v,D_v\) e il guadagno \(g=D_a+D_b-2w_{ab}\). A ogni passo faccio lo swap di guadagno massimo tra i vertici non bloccati (anche se negativo), provvisoriamente, e blocco i due vertici. Dopo n swap scelgo il k che massimizza la somma cumulata dei guadagni; se è positiva applico i primi k swap e ricomincio, altrimenti mi fermo. Costo \(O(n^3)\) per passo. Così esco dagli ottimi locali dello swap singolo.

??? exam "Che cos'è la ricerca locale a profondità variabile? Fai un esempio."
    Una ricerca locale in cui la mossa è una sequenza di mosse elementari di lunghezza non fissata, scelta guardando il guadagno cumulato: Kernighan-Lin (partizione di grafi), Lin-Kernighan (TSP).

??? exam "Perché il simplesso è una ricerca locale che trova l'ottimo globale?"
    Perché si muove tra vertici adiacenti migliorando l'obiettivo e la PL è un problema convesso: ogni ottimo locale è anche globale.
