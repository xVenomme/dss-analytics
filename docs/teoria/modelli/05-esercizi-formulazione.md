# 5 · Esercizi di formulazione e formulazioni alternative

!!! abstract "Come usare questa pagina"
    All'esame la modellazione è centrale. Per ogni esercizio: **prova da solo** (variabili → obiettivo → vincoli) e poi apri la soluzione. Gli esercizi sono versioni "classiche" dei problemi visti a lezione (copertura, bin packing, scheduling, localizzazione, matching, knapsack, bilanciamento...). In fondo: **formulazioni alternative** dello stesso problema (max cut e scheduling).

*Lezioni 5–7 — 30/9, 2/10, 6/10/2026*

!!! tip "Metodo in 4 domande"
    1. **Cosa deve sapere il decisore alla fine?** → variabili (e loro dominio: continue, intere, binarie).
    2. **Cosa vuole ottimizzare?** → funzione obiettivo (attenzione a min-max, valori assoluti...).
    3. **Quali regole non può violare?** → vincoli, uno per famiglia, con i quantificatori (\(\forall i\)).
    4. **Il modello collega bene le variabili tra loro?** → vincoli di collegamento (es. \(x_{ij}\le y_i\)).

---

## Esercizio 1 — Copertura con telecamere (set covering)

Un edificio ha una rete di corridoi; agli incroci \(i=1,\dots,n\) si può installare una telecamera con costo \(w_i\), che sorveglia **tutti i tratti di corridoio** che passano da quell'incrocio. Sia \(K\) l'insieme dei tratti di corridoio e \(I_k\) l'insieme degli incroci da cui il tratto \(k\) è visibile. Sorvegliare tutto a costo minimo.

??? success "Soluzione"
    \(x_i\in\{0,1\}\) = 1 se installo una telecamera nell'incrocio \(i\).

    \[
    \min \sum_{i} w_i x_i \quad\text{s.t.}\quad \sum_{i\in I_k} x_i \ge 1 \ \ \forall k\in K, \qquad x_i\in\{0,1\}
    \]

    È un **set covering**. Se ogni tratto è visto solo dai suoi due estremi \(i,j\), il vincolo diventa \(x_i+x_j\ge 1\): **vertex cover pesato**.

## Esercizio 2 — Macchine virtuali sui server (bin packing)

Un cloud provider deve assegnare \(n\) VM (carico \(w_i\)) a server identici di capacità \(C\), minimizzando il numero di server accesi.

??? success "Soluzione"
    Al più \(n\) server servono. \(y_j\in\{0,1\}\) = 1 se il server \(j\) è usato; \(x_{ij}\in\{0,1\}\) = 1 se la VM \(i\) va sul server \(j\).

    \[
    \begin{aligned}
    \min\ & \sum_{j=1}^{n} y_j\\
    \text{s.t. } & \sum_{j} x_{ij} = 1 && \forall i \quad\text{(ogni VM su un server)}\\
    & \sum_{i} w_i x_{ij} \le C\, y_j && \forall j \quad\text{(capacità, solo se acceso)}\\
    & x_{ij}, y_j\in\{0,1\}
    \end{aligned}
    \]

    Il vincolo di capacità fa anche da **collegamento**: se \(y_j=0\) nessuna VM può andare su \(j\). Vincolo opzionale per rompere le simmetrie: \(y_j\ge y_{j+1}\).

## Esercizio 3 — Campagna di interviste telefoniche

Bisogna intervistare almeno \(r_g\) persone per ciascuna categoria \(g\) (es. donne sposate, donne non sposate, uomini sposati, uomini non sposati). Una telefonata costa \(c_M\) al mattino e \(c_P\) al pomeriggio; almeno metà delle telefonate va fatta al mattino. Da dati storici, una telefonata al mattino raggiunge una persona della categoria \(g\) con frazione \(a_{Mg}\) (al pomeriggio \(a_{Pg}\)); il resto non risponde.

??? success "Soluzione"
    \(x_M, x_P\ge 0\) intere = numero di telefonate al mattino e al pomeriggio.

    \[
    \min\ c_M x_M + c_P x_P\quad\text{s.t.}\quad a_{Mg}x_M + a_{Pg}x_P \ge r_g\ \ \forall g,\qquad x_M \ge x_P,\qquad x_M,x_P\in\mathbb{Z}_+
    \]

    "Almeno metà al mattino": \(x_M\ge \tfrac12(x_M+x_P)\iff x_M\ge x_P\).

## Esercizio 4 — Mediana, centro e baricentro (PNL)

Dati i punti \((a_i,b_i)\), \(i=1,\dots,n\), trovare il punto \((x,y)\) che minimizza: (a) la somma delle distanze; (b) la massima distanza; (c) la somma dei quadrati delle distanze.

??? success "Soluzione"
    Sia \(d_i(x,y)=\sqrt{(x-a_i)^2+(y-b_i)^2}\).

    - **Mediana** (problema di Weber): \(\min \sum_i d_i(x,y)\).
    - **Centro**: \(\min z\) s.t. \(d_i(x,y)\le z\ \forall i\) (min-max linearizzato nell'obiettivo; i vincoli restano non lineari ma convessi).
    - **Baricentro**: \(\min\sum_i \big[(x-a_i)^2+(y-b_i)^2\big]\). Ponendo a zero il gradiente si ottiene la soluzione in forma chiusa \(x=\bar a\), \(y=\bar b\) (le medie).

## Esercizio 5 — Scelta degli indicatori in una regressione (best subset)

Si vogliono prevedere le vendite \(y_i\) (\(i=1,\dots,n\) settimane) con una formula lineare \(\hat y_i=\sum_j \beta_j x_{ij}\) di \(p\) indicatori, usandone **al più \(k\)**, minimizzando la somma dei quadrati dei residui (SSE).

??? success "Soluzione"
    \(\beta_j\in\mathbb{R}\) pesi; \(z_j\in\{0,1\}\) = 1 se uso l'indicatore \(j\); \(M\) limite sul valore assoluto dei pesi.

    \[
    \min \sum_{i=1}^{n}\Big(y_i-\sum_{j}\beta_j x_{ij}\Big)^2\quad\text{s.t.}\quad -Mz_j\le \beta_j\le Mz_j\ \ \forall j,\qquad \sum_j z_j\le k,\qquad z_j\in\{0,1\}
    \]

    È un problema **quadratico misto intero** (MIQP): obiettivo quadratico (minimi quadrati), vincoli lineari con big-M. Il residuo \(e_i=y_i-\hat y_i\) si eleva al quadrato perché errori di segno opposto non si compensino. Collegamento con il ML: [lezione 24](../analytics/24-predictive.md).

## Esercizio 6 — Scheduling su macchina singola, tardiness totale

\(n\) lavori non interrompibili, durata \(p_i\), data di consegna \(d_i\), una macchina che fa un lavoro alla volta. Minimizzare \(\sum_i T_i\), con \(T_i=\max\{0, C_i-d_i\}\).

??? success "Soluzione (formulazione a precedenze con big-M)"
    \(s_i\ge 0\) inizio, \(C_i=s_i+p_i\) completamento, \(T_i\ge 0\) ritardo, \(y_{ij}\in\{0,1\}\) = 1 se \(i\) precede \(j\) (per \(i<j\)), \(M=\sum_i p_i\).

    \[
    \begin{aligned}
    \min\ & \sum_i T_i\\
    \text{s.t. } & T_i \ge s_i + p_i - d_i && \forall i\\
    & s_j \ge s_i + p_i - M(1-y_{ij}) && \forall i<j\\
    & s_i \ge s_j + p_j - M\,y_{ij} && \forall i<j\\
    & T_i, s_i\ge 0,\ y_{ij}\in\{0,1\}
    \end{aligned}
    \]

    \(T_i\ge 0\) e \(T_i\ge C_i-d_i\) linearizzano il \(\max\): siccome minimizziamo, all'ottimo \(T_i=\max\{0,C_i-d_i\}\). Altre formulazioni in fondo alla pagina.

## Esercizio 7 — Due ditte, due sottoreti bilanciate

Un insieme \(N\) di nodi va diviso tra due ditte; ognuna costruisce una **sottorete completa** sui suoi nodi (tutti i link tra i suoi nodi, costo/lunghezza \(c_{ij}\)). Minimizzare la differenza tra le lunghezze totali delle due sottoreti.

??? success "Soluzione"
    \(x_i\in\{0,1\}\) = 1 se il nodo \(i\) va alla ditta A (0 → ditta B). Per ogni coppia \(i<j\): \(a_{ij}=1\) se entrambi in A, \(b_{ij}=1\) se entrambi in B.

    \[
    \begin{aligned}
    & a_{ij}\le x_i,\quad a_{ij}\le x_j,\quad a_{ij}\ge x_i+x_j-1\\
    & b_{ij}\le 1-x_i,\quad b_{ij}\le 1-x_j,\quad b_{ij}\ge 1-x_i-x_j\\
    & L_A=\sum_{i<j}c_{ij}a_{ij},\qquad L_B=\sum_{i<j}c_{ij}b_{ij}\\
    & \min\ t \quad\text{s.t.}\quad t\ge L_A-L_B,\quad t\ge L_B-L_A
    \end{aligned}
    \]

    Tecniche usate: **AND logico** tra binarie e **valore assoluto** linearizzato.

## Esercizio 8 — Localizzazione p-centro

\(n\) località candidate per i magazzini, \(m\) supermercati, distanze \(d_{ij}\). Aprire esattamente \(p\) magazzini; ogni supermercato si rifornisce dal magazzino aperto assegnato. Minimizzare la **massima** distanza supermercato–magazzino.

??? success "Soluzione"
    \(y_i\in\{0,1\}\) apro in \(i\); \(x_{ij}\in\{0,1\}\) supermercato \(j\) servito da \(i\); \(z\) distanza massima.

    \[
    \min z\quad\text{s.t.}\quad \sum_i y_i=p,\quad \sum_i x_{ij}=1\ \forall j,\quad x_{ij}\le y_i\ \forall i,j,\quad z\ge \sum_i d_{ij}x_{ij}\ \forall j
    \]

    È il **p-center** (obiettivo min-max). Con \(\min\sum_{i,j} d_{ij}x_{ij}\) sarebbe il **p-median**. Vedi anche [localizzazione](08-localizzazione.md).

## Esercizio 9 — Abbinamenti (matching pesato)

Due insiemi di persone \(M\) e \(F\), compatibilità \(w_{ij}\) (anche negativa), guadagno \(Kw_{ij}\) per ogni coppia formata; si possono abbinare solo persone della stessa regione. Massimizzare il guadagno.

??? success "Soluzione"
    Sia \(A=\{(i,j)\in M\times F : \text{stessa regione}\}\). \(x_{ij}\in\{0,1\}\) per \((i,j)\in A\).

    \[
    \max \sum_{(i,j)\in A} K w_{ij} x_{ij}\quad\text{s.t.}\quad \sum_{j:(i,j)\in A}x_{ij}\le 1\ \forall i\in M,\quad \sum_{i:(i,j)\in A}x_{ij}\le 1\ \forall j\in F
    \]

    I vincoli sono \(\le 1\) (non \(=1\)): non è obbligatorio abbinare tutti, e le coppie con \(w_{ij}<0\) non verranno scelte. Il vincolo di regione si impone **restringendo l'insieme delle variabili**.

## Esercizio 10 — Formazione delle classi

Quartieri \(I\), scuole \(J\), classi \(G_j\) di ogni scuola; \(s_{ig}\) studenti del quartiere \(i\) di livello \(g\); distanza \(d_{ij}\); capacità \(C_{jg}\). Minimizzare la distanza totale percorsa.

??? success "Soluzione"
    \(x_{ijg}\in\mathbb{Z}_+\) studenti del quartiere \(i\) assegnati alla classe \(g\) della scuola \(j\).

    \[
    \min\sum_{i,j,g} d_{ij}x_{ijg}\quad\text{s.t.}\quad \sum_i x_{ijg}\le C_{jg}\ \forall j,g\in G_j,\qquad \sum_{j: g\in G_j} x_{ijg}= s_{ig}\ \forall i,g
    \]

    È un **problema di trasporto**: la matrice dei vincoli è totalmente unimodulare, quindi il rilassamento continuo ha soluzioni intere.

## Esercizio 11 — Facchini con l'Ape (bin packing a due dimensioni)

\(n\) facchini, ognuno porta al più peso \(P\) e volume \(V\); \(m\) sacchi con peso \(p_j\) e volume \(v_j\). Minimizzare il numero di facchini usati. **Varianti**: bilanciare il peso tra il più carico e il più scarico considerando (a) tutti i facchini; (b) solo quelli usati.

??? success "Soluzione"
    \(y_i\) facchino usato, \(x_{ij}\) sacco \(j\) al facchino \(i\).

    \[
    \min\sum_i y_i\quad\text{s.t.}\quad \sum_i x_{ij}=1\ \forall j,\quad \sum_j p_jx_{ij}\le Py_i,\quad \sum_j v_jx_{ij}\le Vy_i\ \ \forall i
    \]

    **Variante (a) "tutti"**: \(L_i=\sum_j p_jx_{ij}\); \(\min\ L_{max}-L_{min}\) con \(L_{max}\ge L_i\), \(L_{min}\le L_i\ \forall i\).

    **Variante (b) "solo i facchini usati"**: il limite inferiore deve valere solo se \(y_i=1\): \(L_{min}\le L_i + P(1-y_i)\ \forall i\) (big-M con \(M=P\)); \(L_{max}\ge L_i\) resta invariato (per i non usati \(L_i=0\)). Ora l'obiettivo può essere il bilanciamento (eventualmente con un vincolo sul numero di facchini).

## Esercizio 12 — Zaino (knapsack 0-1), con numeri

Zaino di capacità 10 kg. Oggetti (valore, peso): A (10, 6), B (6, 4), C (5, 3), D (4, 2), E (3, 2), F (1, 1). Massimizzare il valore.

??? success "Soluzione"
    \(\max 10x_A+6x_B+5x_C+4x_D+3x_E+x_F\) s.t. \(6x_A+4x_B+3x_C+2x_D+2x_E+x_F\le 10\), \(x\in\{0,1\}^6\).

    **Ottimo: {A, D, E}**: peso 6 + 2 + 2 = 10, valore 10 + 4 + 3 = **17** (verificato enumerando tutti i sottoinsiemi).

    Le soluzioni immediatamente sotto valgono **16**, tutte a pieno carico: {B, C, D, F}, {A, B}, {A, C, F}. È facile fermarsi a una di queste e credere che sia l'ottimo.

    **Greedy per rapporto valore/peso** (D 2, A 1,67, C 1,67, E 1,5, B 1,5, F 1):

    - se tra A e C, a pari rapporto, viene prima A: prende D, A (8 kg); C non entra (11 kg); prende E (10 kg) → {A, D, E} = 17, cioè l'ottimo;
    - se viene prima C: prende D, C (5 kg); A non entra (11 kg); prende E (7 kg); B non entra; prende F (8 kg) → {C, D, E, F} = **13**.

    Morale: la greedy non dà garanzie e il suo esito dipende persino da come si risolvono i pareggi. Serve un metodo esatto, o la versione con garanzia 1/2: vedi [euristiche greedy](../euristiche/12-costruttive.md).

## Esercizio 13 — Bilanciare il carico su m camion

\(n\) oggetti con ingombro \(a_i\), \(m\) camion (capacità sufficiente). Bilanciare il più possibile gli ingombri totali.

??? success "Soluzione"
    \(x_{ik}=1\) se l'oggetto \(i\) va sul camion \(k\); \(L_k=\sum_i a_ix_{ik}\).

    \[
    \min\ z \quad\text{s.t.}\quad \sum_k x_{ik}=1\ \forall i,\qquad z\ge L_k\ \forall k
    \]

    (min-max: minimizzo il carico del camion più carico). In alternativa \(\min L_{max}-L_{min}\) come nell'esercizio 11. È il problema di **scheduling su macchine parallele identiche** con obiettivo **makespan** (\(P\|C_{max}\)).

---

## Formulazioni alternative

Lo stesso problema può avere **formulazioni diverse** con le stesse soluzioni ottime ma diverso **numero di variabili e vincoli**, diverso **tipo** (lineare/quadratico) e diversa **difficoltà per il solutore**.

### Max cut

Grafo \(G=(V,E)\), pesi \(w_{ij}\ge 0\). Scegliere \(S\subseteq V\) che massimizzi il peso degli archi con un estremo in \(S\) e uno fuori. **NP-difficile**.

=== "Quadratica binaria"
    \(x_i=1\) se \(i\in S\).

    \[
    \max\sum_{(i,j)\in E} w_{ij}\,(x_i+x_j-2x_ix_j),\qquad x_i\in\{0,1\}
    \]

    Il termine vale 1 se \(x_i\ne x_j\) (arco tagliato), 0 altrimenti. Non lineare per il prodotto \(x_ix_j\). Poche variabili (\(|V|\)), nessun vincolo.

=== "Lineare intera"
    Nuova variabile \(y_{ij}=1\) se l'arco è tagliato.

    \[
    \max\sum_{(i,j)\in E} w_{ij}y_{ij}\quad\text{s.t.}\quad y_{ij}\le x_i+x_j,\quad y_{ij}\le 2-x_i-x_j
    \]

    Il primo vincolo: almeno un estremo in \(S\); il secondo: almeno uno fuori. Con pesi **negativi** servirebbero anche \(y_{ij}\ge x_i-x_j\) e \(y_{ij}\ge x_j-x_i\) (perché la massimizzazione non spingerebbe più \(y_{ij}\) verso l'alto).

### Scheduling su macchina singola: tre modi di descrivere l'ordine

Esempio: 3 lavori, \(p=(2,3,1)\), \(d=(2,4,3)\), ordine 1→2→3: \(C=(2,5,6)\), \(T=(0,1,3)\), tardiness totale 4 (l'ordine 1→3→2 dà \(C=(2,3,6)\), \(T=(0,0,2)\), totale 2: meglio).

=== "Posizioni (assegnamento)"
    \(x_{jk}=1\) se il lavoro \(j\) è in posizione \(k\); \(c_k,T_k\) riferiti alla posizione \(k\).

    \[
    \sum_k x_{jk}=1\ \forall j,\quad \sum_j x_{jk}=1\ \forall k,\quad c_k=c_{k-1}+\sum_j p_jx_{jk},\quad T_k\ge c_k-\sum_j d_jx_{jk},\quad T_k\ge 0
    \]

    \(n^2\) binarie, **niente big-M**.

=== "Precedenze (big-M)"
    \(y_{ij}=1\) se \(i\) precede \(j\), \(s_j\) inizio (vedi esercizio 6). \(n(n-1)/2\) binarie, \(n(n-1)\) vincoli **con big-M** → rilassamento continuo **debole**.

=== "Time-indexed"
    \(z_{jt}=1\) se il lavoro \(j\) **inizia** all'istante \(t\) (\(t=0,\dots,H-p_j\), \(H=\sum_jp_j\)); costo \(c_{jt}=\max\{0,t+p_j-d_j\}\).

    \[
    \min\sum_{j,t}c_{jt}z_{jt}\quad\text{s.t.}\quad \sum_t z_{jt}=1\ \forall j,\qquad \sum_j\ \sum_{t=\tau-p_j+1}^{\tau} z_{jt}\le 1\ \ \forall\tau
    \]

    Il secondo vincolo: in ogni istante \(\tau\) al più un lavoro è in corso. Circa \(n\cdot H\) binarie, **nessun big-M**, rilassamento forte, ma la dimensione **cresce con le durate**.

| | Posizioni | Precedenze | Time-indexed |
|---|---|---|---|
| Binarie | \(n^2\) | \(n(n-1)/2\) | \(\approx nH\) |
| Vincoli principali | \(O(n)\) | \(n(n-1)\) | \(n+H\) |
| Big-M | no | **sì** | no |
| Nota | tempi in cascata lungo la sequenza | rilassamento debole | cresce con le durate |

!!! note "Morale"
    **Nessuna formulazione vince sempre**: dipende da \(n\), dalle durate e dal solutore. Saper proporre e confrontare formulazioni alternative è una competenza d'esame.

---

## Verifica

??? exam "Che cosa significa che due formulazioni sono 'alternative'? Fai un esempio."
    Descrivono lo stesso problema con le stesse soluzioni ottime ma con variabili/vincoli diversi. Esempio: max cut quadratico (\(x_i\) binarie, obiettivo con \(x_ix_j\)) vs lineare (aggiunta di \(y_{ij}\) e due vincoli per arco); scheduling per posizioni, precedenze con big-M, time-indexed.

??? exam "Perché una formulazione con big-M può essere peggiore di una senza?"
    Perché il rilassamento continuo è debole: con \(y\) frazionaria i vincoli big-M diventano quasi inattivi, il bound è lontano dall'ottimo intero e il branch-and-bound esplora molti più nodi. Inoltre M grandi creano problemi numerici.
