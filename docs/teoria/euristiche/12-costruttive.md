# 12 · Euristiche costruttive

!!! abstract "In breve"
    - **Metodo costruttivo** = parto da un pezzo di soluzione (spesso vuoto) e aggiungo elementi finché la soluzione è **completa e ammissibile**. Di solito la scelta è **greedy**: prendo la cosa migliore adesso, senza mai tornare indietro.
    - **Knapsack**: greedy per profitto, per **densità** \(p_i/w_i\), e la versione che confronta con l'oggetto più prezioso (garanzia **1/2**).
    - **TSP**: inserimento (nearest neighbor, nearest/farthest/cheapest/random insertion), **savings** (Clarke-Wright), **alberi ricoprenti** (doppio albero: garanzia **2**; **Christofides**: **3/2**, solo TSP metrico), metodi **geometrici** (inviluppo, sezioni, sweep).

*Lezioni 13–14 — mar 20/10 e mer 21/10/2026*

---

## Knapsack 0-1

Il problema: \(n\) oggetti, ognuno con peso \(w_i\) e profitto \(p_i\), e uno zaino di capacità \(B\). Scelgo gli oggetti che danno più profitto senza superare la capacità.

\[
\max\sum_ip_ix_i\quad\text{s.t.}\quad \sum_iw_ix_i\le B,\quad x_i\in\{0,1\}
\]

Tre greedy possibili, dal più ingenuo al migliore.

=== "Greedy 1: per profitto"
    Ordino gli oggetti dal più "ricco" al più povero (\(p_1\ge p_2\ge\dots\ge p_n\)) e li metto nello zaino finché ci stanno.

    **Dove sbaglia**: \(B=10\); oggetti \((p,w)\): (10, 10), (9, 5), (9, 5). Prende il primo (10) e lo zaino è già pieno → **10**. L'ottimo prende gli altri due → **18**.
    In pratica: un oggetto ricco ma pesantissimo blocca tutto. Può andare male quanto voglio.

=== "Greedy 2: per densità"
    Ordino per profitto **per unità di peso** (\(p_1/w_1\ge p_2/w_2\ge\dots\)) e metto finché ci stanno.

    **Dove sbaglia**: \(B=10\); oggetti (2, 1) con densità 2 e (9, 10) con densità 0,9. Prende il primo, il secondo non entra più → **2**; l'ottimo è **9**.
    Anche qui, scalando i numeri, l'errore diventa grande quanto voglio.

=== "Greedy 3: densità + oggetto migliore"
    Faccio il greedy 2 e ottengo l'insieme \(S\) di valore \(z\). Poi confronto con \(p_{max}=\max_ip_i\):

    - se \(z\ge p_{max}\) tengo \(S\);
    - altrimenti prendo **solo l'oggetto di profitto massimo**.

    Sul controesempio di prima: \(\max\{2,9\}=9\) ✓.

    **Garanzia**: \(z_{G3}\ge \tfrac12 z^*\) → è un algoritmo **1/2-approssimato**.

    *Perché* (a parole mie): sia \(k\) il primo oggetto che non entra (oggetto **critico**). L'ottimo del **rilassamento continuo** prende gli oggetti prima di \(k\) più un pezzo di \(k\):

    \[
    z^*\le z_{LP}=\sum_{i<k}p_i+\text{frazione di }p_k\le z+p_{max}\le 2\max\{z,p_{max}\}
    \]

    quindi \(\max\{z,p_{max}\}\ge z^*/2\).

---

## TSP: metodi costruttivi

Quattro famiglie:

- **(A)** inserimento;
- **(B)** risparmi (savings);
- **(C)** alberi ricoprenti;
- **(D)** metodi per istanze geometriche.

**Istanza di riferimento** (la uso in tutti gli esempi): simmetrica e **metrica** (vale la disuguaglianza triangolare). Il tour ottimo è **A–C–B–D–F–E–A**, lunghezza **43**.

|   | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **A** | – | 12 | 10 | 19 | 8 | 15 |
| **B** | 12 | – | 3 | 7 | 6 | 11 |
| **C** | 10 | 3 | – | 9 | 7 | 13 |
| **D** | 19 | 7 | 9 | – | 11 | 6 |
| **E** | 8 | 6 | 7 | 11 | – | 9 |
| **F** | 15 | 11 | 13 | 6 | 9 | – |

### A. Euristiche di inserimento

Parto da un ciclo (o cammino) con un solo nodo e aggiungo un nodo alla volta. A ogni passo decido due cose:

1. **quale** nodo inserire;
2. **dove** metterlo nel ciclo corrente \(T\).

**Costo di inserimento** di \(k\) tra due nodi consecutivi \(i\) e \(j\):

\[
\Delta = c_{ik}+c_{kj}-c_{ij}
\]

(aggiungo i due archi nuovi, tolgo quello che c'era).

| Euristica | Quale nodo | Dove |
|---|---|---|
| **Nearest Neighbor** | il più vicino all'**ultimo** nodo inserito | **in coda** al cammino |
| **Nearest Insertion** | il più vicino a **un qualsiasi** nodo di \(T\) | dove la lunghezza cresce meno |
| **Farthest Insertion** | quello **più lontano** dal ciclo (max delle distanze minime da \(T\)) | dove la lunghezza cresce meno |
| **Cheapest Insertion** | quello che costa **meno** inserire | nella posizione più economica |
| **Random Insertion** | **a caso** | dove la lunghezza cresce meno |
| **Smallest Sum Insertion** | quello con **somma** minima delle distanze dai nodi di \(T\) | in coda |

I criteri si possono **combinare**. Per andare più veloce posso guardare a ogni passo solo una parte della matrice (es. i \(k\) vicini di ogni nodo).

??? example "Nearest Neighbor da A"
    A → **E** (8, il più vicino) → **B** (6) → **C** (3) → **D** (9) → **F** (6) → ritorno ad A (15).

    Lunghezza \(8+6+3+9+6+15=\mathbf{47}\) (ottimo 43, errore ≈ 9%).
    Difetto tipico: all'inizio scelgo archi corti, ma alla fine sono **costretto** a un arco di ritorno lungo (qui F–A = 15).

??? example "Farthest Insertion da A"
    1. Il più lontano da A è **D** (19) → ciclo A–D–A (38).
    2. Distanza minima dal ciclo: B 7, C 9, E 8, F 6 → il più lontano è **C** (9). Lo metto tra A e D: \(10+9-19=0\) → A–C–D (38).
    3. Minimi: B 3, E 7, F 6 → **E** (7). Posizione migliore tra D e A: \(11+8-19=0\) → A–C–D–E (38).
    4. Minimi: B 3, F 6 → **F**. Tra D ed E: \(6+9-11=4\) → A–C–D–F–E (42).
    5. Resta **B**: tra C e D: \(3+7-9=1\) → **A–C–B–D–F–E**, lunghezza **43** = ottimo.

    In pratica: prima costruisce lo "scheletro" esterno del giro, poi lo riempie. Di solito è tra le migliori euristiche di inserimento.

??? example "Cheapest Insertion da A"
    A–E (16) → +C tra A ed E (costo \(10+7-8=9\)) → +B tra C ed E (\(3+6-7=2\)) → +D tra B ed E (\(7+11-6=12\)) → +F tra D ed E (\(6+9-11=4\)) → **A–C–B–D–F–E**, **43**.

**Risultati computazionali** (studio su istanze casuali):

- tempi: inserimenti \(O(n^2)\), cheapest \(O(n^2\log n)\), savings \(O(n^3)\) nella versione semplice;
- errori medi tra ~10% e ~25%;
- il nearest neighbor è tra i peggiori; farthest insertion e savings tra i migliori (~10%).

### B. Metodi basati sul risparmio (savings)

Idea opposta all'inserimento: parto da **tanti cicli piccoli** e li **unisco** a due a due finché ne resta uno solo. Devo decidere:

1. quali cicli iniziali;
2. quale coppia unire;
3. come unirla.

**Clarke e Wright (1964)**. Scelgo un nodo centrale \(v_1\) (il "deposito") e creo gli \(n-1\) cicli \(v_1\to v_j\to v_1\).
Se unisco il ciclo di \(i\) con quello di \(j\), collego direttamente \(i\) e \(j\) invece di passare due volte da \(v_1\). Il **risparmio** è:

\[
s_{ij}=c_{1i}+c_{1j}-c_{ij}
\]

--8<-- "fig/savings.svg"

Regola: unisco via via le coppie con **risparmio massimo**, purché

- \(i\) e \(j\) stiano in cicli **diversi**;
- \(i\) e \(j\) siano **estremi** dei loro cammini (non nodi interni).

Occhio: due cicli non orientati si possono unire in **4 modi** (ognuno dei due cammini si percorre in un verso o nell'altro) → prendo il più corto.

??? example "Savings con deposito A"
    Risparmi \(s_{ij}=c_{Ai}+c_{Aj}-c_{ij}\) in ordine: DF 28, BD 24, CD 20, BC 19, BF 16, DE 16, BE 14, EF 14, CF 12, CE 11.

    - DF (28): unisco → cammino D–F;
    - BD (24): B e D sono estremi → B–D–F;
    - CD (20): D ormai è interno → scarto;
    - BC (19): → C–B–D–F;
    - BF, DE, BE: coinvolgono nodi interni → scarto; **EF (14)**: → C–B–D–F–E.

    Tour: A–C–B–D–F–E–A, lunghezza **43** = ottimo.

Da ricordare: è anche la base dell'euristica più famosa per il **VRP** (lì le unioni devono rispettare la capacità dei veicoli).

### C. Euristiche basate sugli alberi ricoprenti

Valgono per il **TSP metrico** e hanno una **garanzia**.

=== "Algoritmo Albero (doppio albero)"
    1. calcolo l'**albero ricoprente minimo** (MST) \(T\);
    2. **raddoppio** ogni arco di \(T\) → ottengo un multigrafo **euleriano** (tutti i gradi pari);
    3. trovo un **ciclo euleriano** e lo trasformo in hamiltoniano **saltando i nodi già visitati** (*shortcutting*).

    **Garanzia**: \(\le 2\cdot\text{OPT}\). Perché:

    - togliendo un arco dal tour ottimo ottengo un albero ricoprente → \(c(MST)\le \text{OPT}\);
    - il ciclo euleriano costa \(2\,c(MST)\);
    - le scorciatoie non allungano, grazie alla **disuguaglianza triangolare**.

=== "Christofides (1976)"
    1. calcolo l'MST \(T\);
    2. prendo i nodi di **grado dispari** in \(T\) (sono sempre in numero pari) e calcolo su di essi il **matching perfetto di peso minimo** \(M\);
    3. \(T\cup M\) è **euleriano**;
    4. ciclo euleriano → hamiltoniano con le scorciatoie.

    **Garanzia**: \(\le \tfrac32\cdot\text{OPT}\). In più rispetto al doppio albero: \(c(M)\le \text{OPT}/2\), perché il tour ottimo ristretto ai nodi dispari si spezza in **due** matching perfetti, e il migliore dei due costa al più metà.

    Occhio: se calcolo il matching con un'euristica (per fare prima) **perdo la garanzia** 3/2.

--8<-- "fig/christofides.svg"

??? example "Sull'istanza di esempio"
    **MST** (Prim da A): A–E 8, E–B 6, B–C 3, B–D 7, D–F 6 → peso **30** (≤ 43 ✓).

    - **Doppio albero**: visita in profondità A, E, B, C, D, F → tour A–E–B–C–D–F–A = **47** (≤ 2·43 = 86 ✓).
    - **Christofides**: nodi di grado dispari in \(T\): A (1), B (3), C (1), F (1). Matching minimo: {A–F, B–C} = 15 + 3 = **18**. \(T\cup M\) pesa 48 (≤ 1,5·43 = 64,5 ✓). Un ciclo euleriano è A–F–D–B–C–B–E–A; salto la seconda visita a B → **A–F–D–B–C–E–A = 46**. (Cicli euleriani diversi danno tour diversi.)

### D. Algoritmi per istanze geometriche

Per TSP **nel piano** (distanze euclidee).

=== "Generazione di inviluppo"
    1. Parto dal poligono \(P_0\) = **inviluppo convesso** dei punti (si calcola in \(O(n\log n)\), Graham 1972). Il suo perimetro è già un ciclo, ma non tocca ancora tutti i punti.
    2. Per ogni lato \((v_i,v_j)\) calcolo quanto costa al minimo inserire un punto interno \(v_h\):

        \[
        w_{ij}=\min_h\{c_{ih}+c_{hj}\}
        \]

        (i punti con lo stesso "costo" \(w\) stanno su un'**ellisse** con fuochi \(v_i,v_j\): \(w_{ij}\) è la più piccola ellisse che tocca un punto).
    3. Scelgo il lato migliore, inserisco il punto → nuovo poligono \(P_1\). Ripeto finché tutti i punti sono sul perimetro.

    Si chiama metodo **frattale** (*frangere*: inserire un punto = spezzare un lato).
    Se per ogni lato guardo solo i punti dalla parte giusta (la retta del lato divide il poligono in due), il tour finale è **senza incroci**, come ogni tour ottimo euclideo.

    Occhio però: può venire molto peggio dell'ottimo. Esempio: 4 punti ai vertici di un quadrato e tantissimi punti su una circonferenza interna di raggio \(r\). L'ottimo tende a \(2\pi r+8r\approx 14{,}3\,r\), il frattale arriva a circa \(20{,}5\,r\).

=== "A sezioni (strisce)"
    Utile quando devo risolvere **tante** istanze in modo *quick and dirty*. **Algoritmo B** (cammino hamiltoniano in una regione alta \(h\)):

    1. divido la regione in \(s\) **strisce verticali** larghe \(w\);
    2. nelle strisce dispari visito i punti dal basso verso l'alto, nelle pari dall'alto verso il basso (**a serpentina**);
    3. collego l'ultimo punto di ogni striscia al primo della successiva.

    Tutto dipende da \(w\). Per un \(w\) dato si può calcolare la lunghezza **attesa** del cammino; sotto ipotesi probabilistiche (Beardwood-Halton-Hammersley, 1959) si trova la larghezza \(w^*\) migliore in media, che dipende dalla **densità** dei punti.

    Varianti:

    - rettangoli o quadrati invece di strisce;
    - partizioni di **Karp (1977)**: celle con al più \(k\) punti, ognuna risolta con la programmazione dinamica, poi i pezzi si fondono;
    - lavorare su un campione di punti e reinserire gli altri dopo.

=== "Sweep (Gillett e Miller, 1974)"
    Fisso un punto centrale e faccio **ruotare un raggio** (orario o antiorario). Inserisco i punti nell'ordine in cui il raggio li tocca, cioè li ordino per **angolo polare** \(\theta_i\) (rispetto a un riferimento con \(\theta=0\)).

    Vantaggio: le soluzioni **non hanno incroci** (come quelle ottime).
    Molto usato nel VRP: *cluster first, route second* (prima divido i clienti per settori, poi faccio il giro di ogni settore).

---

## Verifica

??? exam "Descrivi le tre versioni del greedy per il knapsack e la garanzia della terza."
    Per profitto, per densità \(p_i/w_i\), per densità confrontando alla fine con l'oggetto di profitto massimo. Le prime due possono sbagliare di quanto voglio (controesempi). La terza prende almeno metà dell'ottimo perché \(z^*\le z_{LP}\le z+p_{max}\le 2\max\{z,p_{max}\}\).

??? exam "Confronta le euristiche di inserimento per il TSP."
    Tutte aggiungono un nodo alla volta. Cambia il criterio per scegliere il nodo (più vicino all'ultimo, più vicino al ciclo, più lontano dal ciclo, inserimento più economico, a caso, somma minima) e la posizione (in coda o dove la lunghezza cresce meno). Nearest neighbor è semplice ma lascia archi lunghi alla fine. Farthest insertion costruisce prima la "forma" del giro e di solito va meglio.

??? exam "Spiega il metodo dei risparmi di Clarke e Wright."
    Parto da \(n-1\) cicli deposito–cliente–deposito. Collegare direttamente i e j fa risparmiare \(s_{ij}=c_{0i}+c_{0j}-c_{ij}\). Unisco via via le coppie con risparmio massimo, purché siano estremi di cammini diversi, fino ad avere un solo ciclo (nel VRP: finché la capacità lo permette).

??? exam "Descrivi l'algoritmo di Christofides e dimostra la garanzia 3/2."
    MST + matching perfetto minimo sui nodi dispari + ciclo euleriano + scorciatoie. \(c(MST)\le OPT\); \(c(M)\le OPT/2\) perché il tour ottimo, scorciato sui nodi dispari, si divide in due matching perfetti; le scorciatoie non allungano per la disuguaglianza triangolare. Totale \(\le 1{,}5\,OPT\). Vale solo per il TSP metrico.

??? exam "Perché l'algoritmo del doppio albero è 2-approssimato?"
    Il tour ottimo meno un arco è un albero ricoprente, quindi \(c(MST)\le OPT\). Il ciclo euleriano sull'albero raddoppiato costa \(2c(MST)\). Le scorciatoie non aumentano il costo grazie alla disuguaglianza triangolare.

??? exam "Descrivi un algoritmo costruttivo per TSP geometrici."
    Per esempio lo sweep: ordino i punti per angolo polare rispetto a un centro e li visito in quell'ordine; il tour non ha incroci. In alternativa: inviluppo convesso + inserimenti (frattale) oppure strisce a serpentina.
