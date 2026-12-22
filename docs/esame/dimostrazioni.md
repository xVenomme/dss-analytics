# Dimostrazioni da sapere

!!! tip "Come studiarle"
    Leggi l'**idea** (una riga), prova a ricostruire i passaggi da solo su carta, poi apri la dimostrazione. All'esame scrivi sempre: **enunciato → idea → passaggi → conclusione**.

    Quasi tutte le garanzie seguono la stessa ricetta: trovo un **bound** facile sull'ottimo e confronto l'algoritmo con il bound, non con l'ottimo (che non conosco).

| Risultato | Idea chiave | Pagina |
|---|---|---|
| Greedy 3 per lo zaino ≥ ½ ottimo | l'oggetto critico + rilassamento continuo | [12](../teoria/euristiche/12-costruttive.md) |
| Doppio albero ≤ 2 ottimo | tour − 1 arco = albero ricoprente | [12](../teoria/euristiche/12-costruttive.md) |
| Christofides ≤ 3/2 ottimo | il tour sui nodi dispari contiene due matching | [12](../teoria/euristiche/12-costruttive.md) |
| Vertex cover ≤ 2 ottimo | gli archi scelti sono un matching | [26](../teoria/analytics/26-approssimazione-online.md) |
| List scheduling ≤ (2 − 1/m) ottimo | carico medio + lavoro più lungo | [26](../teoria/analytics/26-approssimazione-online.md) |
| Next Fit ≤ 2 ottimo − 1 | due contenitori vicini superano 1 | [26](../teoria/analytics/26-approssimazione-online.md) |
| Sci: 2 − 1/B | due casi, T < B e T ≥ B | [26](../teoria/analytics/26-approssimazione-online.md) |
| MTZ elimina i sottocicli | sommo i vincoli lungo il ciclo | [10](../teoria/complessita/10-tsp.md) |
| Costi medi ≤ K ottimo robusto | massimo ≤ somma ≤ K · massimo | [22](../teoria/analytics/22-incertezza.md) |
| Punto medio ≤ 2 ottimo | passo per il cammino ottimo | [22](../teoria/analytics/22-incertezza.md) |
| Robusto a scenari NP-hard | riduzione da Partition | [22](../teoria/analytics/22-incertezza.md) |
| EVPI = rammarico atteso minimo | linearità del valore atteso | [23](../teoria/analytics/23-rischio.md) |
| TSP generale non approssimabile | riduzione da ciclo hamiltoniano | [10](../teoria/complessita/10-tsp.md) |

---

## Zaino: la greedy con l'oggetto migliore vale almeno metà dell'ottimo

**Enunciato.** Se \(z\) è il valore della greedy per densità e \(p_{max}\) il profitto massimo, allora \(\max\{z,p_{max}\}\ge\tfrac12z^*\).

??? success "Dimostrazione"
    1. Ordino per densità. Sia \(k\) il primo oggetto che non entra (oggetto **critico**).
    2. L'ottimo del rilassamento continuo prende tutti gli oggetti prima di \(k\) e una frazione di \(k\). Il rilassamento è più permissivo, quindi \(z^*\le z_{LP}\).
    3. \(z_{LP}\le\sum_{i<k}p_i+p_k\le z+p_{max}\).
    4. La somma di due numeri è al più il doppio del maggiore: \(z+p_{max}\le2\max\{z,p_{max}\}\).

    Quindi \(z^*\le2\max\{z,p_{max}\}\). ∎

## TSP metrico: doppio albero

**Enunciato.** Con la disuguaglianza triangolare il tour \(H\) dell'algoritmo del doppio albero costa \(c(H)\le2\,OPT\).

??? success "Dimostrazione"
    1. Tolgo un arco dal tour ottimo: resta un cammino, che è un **albero ricoprente**. Quindi \(c(MST)\le OPT\).
    2. Raddoppio gli archi dell'albero: ogni nodo ha grado pari, esiste un ciclo euleriano che costa \(2c(MST)\).
    3. Salto i nodi già visti: per la **disuguaglianza triangolare** le scorciatoie non allungano.

    \(c(H)\le2c(MST)\le2\,OPT\). ∎

## TSP metrico: Christofides

**Enunciato.** \(c(H)\le\tfrac32OPT\).

??? success "Dimostrazione"
    1. Come sopra, \(c(T)\le OPT\) per l'albero minimo \(T\).
    2. Sia \(D\) l'insieme dei nodi di grado dispari in \(T\). La somma dei gradi è pari, quindi \(|D|\) è **pari** e un matching perfetto esiste.
    3. Percorro il tour ottimo saltando i nodi fuori da \(D\): ottengo un ciclo su \(D\) che costa al più \(OPT\) (triangolare).
    4. Quel ciclo ha un numero pari di archi: prendendoli alternati ottengo **due** matching perfetti. Il più economico costa al più \(OPT/2\), e il matching minimo \(M\) ancora meno: \(c(M)\le OPT/2\).
    5. \(T\cup M\) è euleriano; con le scorciatoie \(c(H)\le c(T)+c(M)\le\tfrac32OPT\). ∎

## TSP generale: nessuna garanzia costante

**Enunciato.** Se P ≠ NP, per nessuna costante \(\varepsilon\) esiste un algoritmo polinomiale \(\varepsilon\)-approssimante per il TSP senza disuguaglianza triangolare.

??? success "Dimostrazione"
    Per assurdo, sia \(A\) un algoritmo così. Prendo un grafo \(G\) con \(n\) nodi e voglio sapere se ha un **ciclo hamiltoniano** (problema NP-completo).

    1. Costruisco un TSP completo sugli stessi nodi: costo 1 per gli archi di \(G\), costo \(\varepsilon n+1\) per gli altri.
    2. Se \(G\) ha un ciclo hamiltoniano, \(OPT=n\) e quindi \(A\le\varepsilon n\): il tour trovato non può usare archi costosi.
    3. Se \(G\) non ce l'ha, ogni tour usa almeno un arco costoso e costa più di \(\varepsilon n\).

    Guardando il valore di \(A\) risolverei il ciclo hamiltoniano in tempo polinomiale → P = NP, assurdo. ∎

## TSP: perché MTZ elimina i sottocicli

**Enunciato.** I vincoli \(u_i-u_j+nx_{ij}\le n-1\) per \(i,j\ne1\) vietano ogni ciclo che non passa dal nodo 1, e non tagliano nessun tour.

??? success "Dimostrazione"
    **Vietano i sottocicli.** Supponi un ciclo di \(k\) archi che non passa da 1. Su ognuno \(x_{ij}=1\), quindi \(u_i-u_j\le-1\). **Sommo** lungo il ciclo: a sinistra le \(u\) si cancellano (ognuna compare una volta con + e una con −) e ottengo \(0\le-k\): impossibile.
    Se esistessero più sottocicli, almeno uno non passerebbe da 1 → resta un ciclo solo, cioè un tour.

    **Non tagliano i tour.** Dato un tour, metto \(u_i\) = posizione di \(i\) dopo la partenza (da 1 a \(n-1\)). Se \(x_{ij}=1\): \(u_i-u_j+n=-1+n\) ✓. Se \(x_{ij}=0\): \(u_i-u_j\le(n-1)-1<n-1\) ✓. ∎

## Vertex cover: algoritmo 2-approssimante

**Enunciato.** Prendendo entrambi gli estremi di ogni arco scelto, \(|C|\le2\,OPT\).

??? success "Dimostrazione"
    1. Gli archi scelti non hanno estremi in comune: formano un **matching** \(M\).
    2. Ogni copertura deve contenere almeno un estremo di **ogni** arco di \(M\), e sono tutti nodi diversi: \(OPT\ge|M|\).
    3. L'algoritmo prende 2 nodi per arco: \(|C|=2|M|\le2\,OPT\). ∎

## List scheduling su \(m\) macchine identiche

**Enunciato.** \(C_{max}\le(2-\tfrac1m)\,OPT\).

??? success "Dimostrazione"
    Due lower bound: \(OPT\ge\frac1m\sum_hp_h\) (carico medio) e \(OPT\ge\max_hp_h\).

    1. Sia \(j\) il lavoro che finisce per ultimo. Quando parte, nessuna macchina era libera prima: tutte lavorano fino al suo inizio \(s_j\).
    2. Quindi \(m\,s_j\le\sum_hp_h-p_j\).
    3. \(C_{max}=s_j+p_j\le\frac1m\sum_hp_h+(1-\tfrac1m)p_j\le OPT+(1-\tfrac1m)OPT\). ∎

## Bin packing: Next Fit

**Enunciato.** \(NF\le2\,OPT-1\).

??? success "Dimostrazione"
    Sia \(k=NF\) e \(B_i\) il riempimento del contenitore \(i\).

    1. Il primo oggetto di \(B_{i+1}\) non entrava in \(B_i\): \(B_i+B_{i+1}>1\) per ogni \(i\).
    2. Sommo sulle coppie (1,2), (3,4), …: il volume totale supera \(\lfloor k/2\rfloor\).
    3. \(OPT\) è intero e almeno pari al volume totale: \(OPT\ge\lfloor k/2\rfloor+1\).
    4. Se \(k\) è pari, \(k\le2OPT-2\); se è dispari, \(k\le2OPT-1\). ∎

## Il problema degli sci

**Enunciato.** "Affitta \(B-1\) giorni, poi compra" è \((2-\tfrac1B)\)-competitivo, e nessun algoritmo deterministico fa meglio.

??? success "Dimostrazione"
    **Garanzia.** Se \(T\le B-1\) spendo \(T=OPT\). Se \(T\ge B\) spendo \((B-1)+B=2B-1\), mentre \(OPT=B\): rapporto \(2-\tfrac1B\).

    **Non si può fare meglio.** Un algoritmo deterministico è descritto dal numero \(i\) di giorni in affitto prima di comprare. L'avversario fa finire la stagione subito dopo l'acquisto, \(T=i+1\): pago \(i+B\), l'ottimo paga \(\min\{i+1,B\}\).

    - Se \(i\le B-1\): rapporto \(\frac{i+B}{i+1}=1+\frac{B-1}{i+1}\), che decresce con \(i\) → minimo in \(i=B-1\), cioè \(2-\tfrac1B\).
    - Se \(i\ge B\): rapporto \(\frac{i+B}B\ge2\). ∎

## Cammino minimo robusto: algoritmo dei costi medi

**Enunciato.** Con \(K\) scenari, \(\max_\omega f(x_A,\omega)\le K\max_\omega f(x^*,\omega)\).

??? success "Dimostrazione"

    \[
    \max_kf_k(x_A)\ \le\ \sum_kf_k(x_A)\ \le\ \sum_kf_k(x^*)\ \le\ K\max_kf_k(x^*)
    \]

    1. il massimo di numeri non negativi non supera la somma;
    2. \(x_A\) minimizza la media, quindi anche la somma;
    3. ogni addendo è al più il massimo, e gli addendi sono \(K\). ∎

## Deviazione robusta a intervalli: algoritmo del punto medio

**Enunciato.** \(R(x_M)\le2R(x^*)\).

??? success "Dimostrazione"
    \(A=x_M\setminus x^*\), \(B=x^*\setminus x_M\); \(\varphi(\cdot)\) e \(l(\cdot)\) sono le somme dei costi massimi e minimi.

    1. \(x_M\) è minimo con i costi \((l+\varphi)/2\): \(\varphi(A)+l(A)\le\varphi(B)+l(B)\), cioè \(\varphi(A)-l(B)\le\varphi(B)-l(A)\).
    2. \(\varphi(B)-l(A)=f(x^*)-f(x_M)\) nello scenario peggiore per \(x^*\) → è al più \(R(x^*)\).
    3. Nello scenario peggiore per \(x_M\), per ogni \(y\): \(f(x_M)-f(y)=[f(x_M)-f(x^*)]+[f(x^*)-f(y)]\le R(x^*)+R(x^*)\). ∎

## Robustezza a scenari: NP-hard con 2 scenari

**Enunciato** (Yu e Yang, 1998). Trovare il cammino che minimizza il caso peggiore su 2 scenari è NP-hard.

??? success "Dimostrazione (riduzione da Partition)"
    **Partition**: dati \(a_1,\dots,a_n\) con somma \(S\), si possono dividere in due gruppi di somma \(S/2\)?

    1. Costruisco una catena \(v_0,\dots,v_n\) con **due archi paralleli** tra \(v_{i-1}\) e \(v_i\): uno costa \((a_i,0)\) nei due scenari, l'altro \((0,a_i)\).
    2. Un cammino sceglie un arco per ogni \(i\). Se gli archi del primo tipo sommano \(A\), costa \(A\) in \(\omega_1\) e \(S-A\) in \(\omega_2\).
    3. Il caso peggiore è \(\max\{A,S-A\}\ge S/2\), con l'uguale **se e solo se** \(A=S/2\), cioè se Partition ha risposta sì. ∎

## EVPI = rammarico atteso minimo

**Enunciato.** Con profitti \(f(x,\omega)\) e probabilità \(\pi_\omega\): \(\text{EVPI}=\min_x\sum_\omega\pi_\omega\,\rho(x,\omega)\).

??? success "Dimostrazione"
    Sia \(f^*(\omega)=\max_xf(x,\omega)\), quindi \(\rho(x,\omega)=f^*(\omega)-f(x,\omega)\).

    \[
    \min_xE[\rho(x,\omega)]=\min_x\big(E[f^*(\omega)]-E[f(x,\omega)]\big)=E[f^*(\omega)]-\max_xE[f(x,\omega)]=\text{EVPI}
    \]

    \(E[f^*]\) non dipende da \(x\), quindi minimizzare il rammarico atteso equivale a massimizzare il valore atteso: i due criteri scelgono **la stessa alternativa**. ∎
