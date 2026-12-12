# 12 · Euristiche costruttive

!!! abstract "In breve"
    - **Metodo costruttivo** = parto da un pezzo di soluzione (spesso vuoto) e aggiungo elementi finché la soluzione è **completa e ammissibile**. Di solito la scelta è **greedy**: prendo la cosa migliore adesso, senza mai tornare indietro.
    - **Knapsack**: greedy per profitto, per **densità** \(p_i/w_i\), e la versione che confronta con l'oggetto più prezioso (garanzia **1/2**).
    - **TSP**: inserimento (nearest neighbor, nearest/farthest/cheapest/random insertion), **savings** (Clarke-Wright), **alberi ricoprenti** (doppio albero: garanzia **2**; **Christofides**: **3/2**, solo TSP metrico), metodi **geometrici** (inviluppo, sezioni, sweep).

*Lezioni 13–14 — mar 20/10 e mer 21/10/2026*

---

## Knapsack 0-1

\(n\) oggetti con peso \(w_i\) e profitto \(p_i\), zaino di capacità \(B\): scelgo gli oggetti di profitto totale massimo senza superare la capacità.

\[
\max\sum_ip_ix_i\quad\text{s.t.}\quad \sum_iw_ix_i\le B,\quad x_i\in\{0,1\}
\]

=== "Greedy 1: per profitto"
    Ordino per \(p_1\ge p_2\ge\dots\ge p_n\) e inserisco finché c'è posto.

    **Controesempio**: \(B=10\); oggetti \((p,w)\): (10, 10), (9, 5), (9, 5). Prende il primo (10) e lo zaino è pieno → **10**; ottimo: gli altri due → **18**. Può andare arbitrariamente male.

=== "Greedy 2: per densità"
    Ordino per \(p_1/w_1\ge p_2/w_2\ge\dots\) e inserisco finché c'è posto.

    **Controesempio**: \(B=10\); oggetti (2, 1) con densità 2 e (9, 10) con densità 0,9. Prende il primo, il secondo non entra → **2**; ottimo **9**. Anche questo può andare arbitrariamente male (basta scalare i numeri).

=== "Greedy 3: densità + oggetto migliore"
    Come greedy 2, ottengo \(S\) di valore \(z\); se \(z\ge p_{max}=\max_ip_i\) tengo \(S\), altrimenti prendo **solo l'oggetto di profitto massimo**.

    Sul controesempio precedente: \(\max\{2,9\}=9\) ✓.

    **Garanzia**: \(z_{G3}\ge \tfrac12 z^*\) (algoritmo **1/2-approssimato**).
    *Idea della prova*: se \(k\) è il primo oggetto che non entra (oggetto critico), l'ottimo del rilassamento continuo è \(z_{LP}=\sum_{i<k}p_i + \text{frazione di }p_k \le z + p_{max}\). Poiché \(z^*\le z_{LP}\le z+p_{max}\le 2\max\{z,p_{max}\}\), si ha \(\max\{z,p_{max}\}\ge z^*/2\).

---

## TSP: metodi costruttivi

Quattro famiglie: **(A)** inserimento, **(B)** savings, **(C)** alberi ricoprenti, **(D)** istanze geometriche.

Useremo questa istanza **simmetrica e metrica** (rispetta la disuguaglianza triangolare); il tour ottimo è **A–C–B–D–F–E–A**, lunghezza **43**.

|   | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **A** | – | 12 | 10 | 19 | 8 | 15 |
| **B** | 12 | – | 3 | 7 | 6 | 11 |
| **C** | 10 | 3 | – | 9 | 7 | 13 |
| **D** | 19 | 7 | 9 | – | 11 | 6 |
| **E** | 8 | 6 | 7 | 11 | – | 9 |
| **F** | 15 | 11 | 13 | 6 | 9 | – |

### A. Euristiche di inserimento

Si parte da un cammino/ciclo con un solo nodo e si aggiungono nodi. Due scelte: **quale** nodo inserire e **dove** inserirlo nel ciclo corrente \(T\).

**Costo di inserimento** di \(k\) tra \(i\) e \(j\) consecutivi in \(T\): \(\Delta = c_{ik}+c_{kj}-c_{ij}\).

| Euristica | Quale nodo | Dove |
|---|---|---|
| **Nearest Neighbor** | il più vicino all'**ultimo** nodo inserito | **in coda** al cammino |
| **Nearest Insertion** | quello con distanza minima da **un qualsiasi** nodo di \(T\) | dove l'aumento di lunghezza è minimo |
| **Farthest Insertion** | quello la cui distanza dal nodo più vicino di \(T\) è **massima** (max dei min) | dove l'aumento è minimo |
| **Cheapest Insertion** | quello il cui inserimento costa **meno** | nella posizione di costo minimo |
| **Random Insertion** | **casuale** | dove l'aumento è minimo |
| **Smallest Sum Insertion** | quello con **somma** minima delle distanze dai nodi di \(T\) | in coda |

Si possono **combinare** i criteri, e per velocizzare si può considerare a ogni iterazione solo una parte della matrice delle distanze (es. i \(k\) vicini).

??? example "Nearest Neighbor da A"
    A → **E** (8, il più vicino) → **B** (6) → **C** (3) → **D** (9) → **F** (6) → ritorno ad A (15).
    Lunghezza \(8+6+3+9+6+15=\mathbf{47}\) (ottimo 43, errore ≈ 9%). Tipico difetto del NN: alla fine si è "costretti" a un arco di ritorno lungo.

??? example "Farthest Insertion da A"
    1. Più lontano da A: **D** (19) → ciclo A–D–A (38).
    2. Distanze minime dal ciclo: B 7, C 9, E 8, F 6 → il max è **C** (9). Inserimento tra A e D: \(10+9-19=0\) → A–C–D (38).
    3. Minimi: B 3, E 7, F 6 → **E** (7). Migliore posizione tra D e A: \(11+8-19=0\) → A–C–D–E (38).
    4. Minimi: B 3, F 6 → **F**. Tra D ed E: \(6+9-11=4\) → A–C–D–F–E (42).
    5. **B**: tra C e D: \(3+7-9=1\) → **A–C–B–D–F–E**, lunghezza **43** = ottimo.

    Il farthest insertion costruisce prima lo "scheletro" esterno del tour, poi riempie: di solito è tra le migliori euristiche di inserimento.

??? example "Cheapest Insertion da A"
    A–E (16) → +C tra A ed E (costo \(10+7-8=9\)) → +B tra C ed E (\(3+6-7=2\)) → +D tra B ed E (\(7+11-6=12\)) → +F tra D ed E (\(6+9-11=4\)) → **A–C–B–D–F–E**, **43**.

**Risultati computazionali tipici** (studio su istanze casuali): le euristiche di inserimento hanno tempi \(O(n^2)\) (cheapest \(O(n^2\log n)\)) ed errori medi dal ~10% al ~25%; il nearest neighbor è tra i peggiori, farthest insertion e savings tra i migliori (~10%); i savings costano \(O(n^3)\) nella versione semplice.

### B. Metodi basati sul risparmio (savings)

Si parte da **più cicli parziali** e li si **unisce** iterativamente fino a un unico ciclo. Bisogna decidere: (1) i cicli iniziali; (2) quale coppia unire; (3) come unirli.

**Clarke e Wright (1964)**: si sceglie un nodo centrale \(v_1\) (il "deposito") e si creano gli \(n-1\) cicli \(v_1\to v_j\to v_1\). Unendo i cicli che contengono \(i\) e \(j\) (collegando direttamente \(i\) e \(j\) invece di passare due volte da \(v_1\)) si **risparmia**

\[
s_{ij}=c_{1i}+c_{1j}-c_{ij}
\]

Si uniscono via via le coppie con **risparmio massimo** (purché \(i\) e \(j\) siano estremi dei rispettivi cammini e stiano in cicli diversi). Per unire due cicli non orientati ci sono **4 modi** (ognuno dei due cammini può essere percorso in un verso o nell'altro): si sceglie il più corto.

??? example "Savings con deposito A"
    Risparmi \(s_{ij}=c_{Ai}+c_{Aj}-c_{ij}\) in ordine: DF 28, BD 24, CD 20, BC 19, BF 16, DE 16, BE 14, EF 14, CF 12, CE 11.

    - DF (28): unisco → cammino D–F;
    - BD (24): B è estremo, D è estremo → B–D–F;
    - CD (20): D non è più un estremo → scarto;
    - BC (19): → C–B–D–F;
    - BF, DE: non validi (B interno / D interno); BE: B interno; **EF (14)**: → C–B–D–F–E.

    Tour: A–C–B–D–F–E–A, lunghezza **43** = ottimo.

È anche la base dell'euristica più famosa per il **VRP** (con vincoli di capacità sulle unioni).

### C. Euristiche basate sugli alberi ricoprenti

=== "Algoritmo Albero (doppio albero)"
    1. calcola l'**albero ricoprente minimo** (MST) \(T\);
    2. **raddoppia** gli archi di \(T\) → multigrafo **euleriano** (tutti i gradi pari);
    3. trova un **ciclo euleriano** e lo trasforma in hamiltoniano **saltando i nodi già visitati** (*shortcutting*).

    **Garanzia (TSP metrico)**: \(\le 2\cdot\text{OPT}\). Perché: \(c(MST)\le \text{OPT}\) (togliendo un arco dal tour ottimo ho un albero ricoprente), il ciclo euleriano costa \(2c(MST)\), e le scorciatoie non aumentano la lunghezza grazie alla **disuguaglianza triangolare**.

=== "Christofides (1976)"
    1. calcola l'MST \(T\);
    2. calcola il **matching perfetto di peso minimo** \(M\) sui nodi di **grado dispari** in \(T\) (sono sempre in numero pari);
    3. \(T\cup M\) è **euleriano**;
    4. ciclo euleriano → hamiltoniano con le scorciatoie.

    **Garanzia (TSP metrico)**: \(\le \tfrac32\cdot\text{OPT}\), perché \(c(M)\le \text{OPT}/2\) (il tour ottimo ristretto ai nodi dispari si divide in due matching perfetti; il migliore costa al più metà).
    Per velocizzare si può calcolare il matching con un'euristica, ma **si perde la garanzia** 3/2.

??? example "Sull'istanza di esempio"
    **MST** (Prim da A): A–E 8, E–B 6, B–C 3, B–D 7, D–F 6 → peso **30** (≤ 43 ✓).

    - **Doppio albero**: visita in profondità A, E, B, C, D, F → tour A–E–B–C–D–F–A = **47** (≤ 2·43 = 86 ✓).
    - **Christofides**: nodi di grado dispari in \(T\): A (1), B (3), C (1), F (1). Matching minimo: {A–F, B–C} = 15 + 3 = **18**. \(T\cup M\) pesa 48 (≤ 1,5·43 = 64,5 ✓). Un ciclo euleriano è A–F–D–B–C–B–E–A; saltando la seconda visita a B: **A–F–D–B–C–E–A = 46**. (Cicli euleriani diversi danno tour diversi.)

### D. Algoritmi per istanze geometriche

Per TSP nel **piano** (euclidei).

=== "Generazione di inviluppo"
    1. Si parte dal poligono \(P_0\) = **inviluppo convesso** dei punti (\(O(n\log n)\), Graham 1972): il suo perimetro è un ciclo che non tocca ancora tutti i punti.
    2. Per ogni lato \((v_i,v_j)\) si calcola il costo minimo \(w_{ij}\) per inserire un punto interno \(v_h\): \(w_{ij}=\min\{c_{ih}+c_{hj}\}\) (i punti a "costo" \(w\) stanno su un'**ellisse** di fuochi \(v_i,v_j\)).
    3. Si sceglie il lato migliore, si inserisce il punto → nuovo poligono \(P_1\); si ripete finché tutti i punti sono sul perimetro.

    Metodo detto **frattale** (*frangere*: inserire un punto = spezzare un lato). Se per ogni lato considero solo i punti dalla parte giusta (la retta del lato divide il poligono in due), la soluzione è **senza incroci** (proprietà di ogni tour ottimo euclideo).

    Occhio però: può venire molto peggio dell'ottimo. Esempio: 4 punti ai vertici di un quadrato e tantissimi punti su una circonferenza interna di raggio \(r\). L'ottimo tende a \(2\pi r+8r\approx 14{,}3\,r\), il metodo frattale arriva a circa \(20{,}5\,r\).

=== "A sezioni (strisce)"
    Adatto a soluzioni *quick and dirty* di tante istanze. **Algoritmo B** (cammino hamiltoniano in una regione di altezza \(h\)):

    1. dividi la regione in \(s\) **strisce verticali** di larghezza \(w\);
    2. nelle strisce dispari visita i punti per ordinata **crescente**, nelle pari **decrescente** (a serpentina);
    3. collega l'ultimo punto di ogni striscia al primo della successiva.

    La qualità dipende da \(w\): sotto ipotesi probabilistiche (Beardwood-Halton-Hammersley, 1959) si calcola la larghezza \(w^*\) ottima in media (dipende dalla **densità** dei punti). Varianti: rettangoli/quadrati; partizioni di **Karp (1977)** con al più \(k\) punti per cella risolte con la programmazione dinamica e poi fuse; ridurre i punti a un campione rappresentativo e reinserire gli altri.

=== "Sweep (Gillett e Miller, 1974)"
    Si fissa un punto centrale e si fa ruotare un **raggio** (orario o antiorario): i punti vengono inseriti nel tour nell'ordine in cui il raggio li tocca, cioè ordinandoli per **angolo polare** \(\theta_i\) (dato un punto di riferimento con \(\theta=0\)).

    Vantaggio: le soluzioni **non hanno incroci** tra archi (come quelle ottime). Molto usato nel VRP (*cluster first, route second*).

---

## Verifica

??? exam "Descrivi le tre versioni del greedy per il knapsack e la garanzia della terza."
    Per profitto, per densità, per densità con confronto con l'oggetto di profitto massimo. Le prime due possono andare arbitrariamente male (controesempi); la terza garantisce almeno metà dell'ottimo perché \(z^*\le z_{LP}\le z+p_{max}\).

??? exam "Confronta le euristiche di inserimento per il TSP."
    Tutte costruiscono il ciclo aggiungendo un nodo alla volta. Differiscono nel criterio di scelta del nodo (più vicino all'ultimo, più vicino al ciclo, più lontano dal ciclo, inserimento più economico, casuale, somma minima) e nella posizione (in coda o dove l'incremento è minimo). Nearest neighbor è semplice ma lascia archi lunghi alla fine; farthest insertion costruisce prima la "forma" del tour e di solito dà risultati migliori.

??? exam "Spiega il metodo dei risparmi di Clarke e Wright."
    Si parte da \(n-1\) cicli deposito–cliente–deposito; il risparmio di collegare direttamente i e j è \(s_{ij}=c_{0i}+c_{0j}-c_{ij}\); si uniscono iterativamente le coppie con risparmio massimo purché siano estremi di cammini diversi, fino a un unico ciclo (o, nel VRP, finché la capacità lo permette).

??? exam "Descrivi l'algoritmo di Christofides e dimostra la garanzia 3/2."
    MST + matching perfetto minimo sui nodi dispari + ciclo euleriano + scorciatoie. \(c(MST)\le OPT\); \(c(M)\le OPT/2\) perché il tour ottimo, scorciato sui nodi dispari, si divide in due matching perfetti; le scorciatoie non allungano per la disuguaglianza triangolare. Totale \(\le 1{,}5\,OPT\). Vale solo per il TSP metrico.

??? exam "Perché l'algoritmo del doppio albero è 2-approssimato?"
    Il tour ottimo meno un arco è un albero ricoprente, quindi \(c(MST)\le OPT\); il ciclo euleriano sull'albero raddoppiato costa \(2c(MST)\); lo shortcutting non aumenta il costo grazie alla disuguaglianza triangolare.

??? exam "Descrivi un algoritmo costruttivo per TSP geometrici."
    Ad esempio lo sweep: ordino i punti per angolo polare rispetto a un centro e li visito in quell'ordine; produce tour senza incroci. Oppure inviluppo convesso + inserimenti (frattale) o strisce a serpentina.
