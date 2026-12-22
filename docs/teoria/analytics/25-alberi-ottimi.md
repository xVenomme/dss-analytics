# 25 · Alberi di classificazione ottimi (OCT)

!!! abstract "In breve"
    - **Bertsimas e Dunn (2017)**: costruire un albero di classificazione di profondità massima \(D\) diventa un **MIO** (ottimizzazione intera mista).
    - Decido **tutto insieme**: gli split (\(a_t\), \(b_t\), \(d_t\)), in che foglia finisce ogni punto (\(z_{it}\), \(l_t\)) e l'etichetta di ogni foglia (\(c_{kt}\)).
    - Obiettivo: **errore di training + \(\alpha\cdot\)numero di split**.
    - Vincoli di instradamento: **big-M** sugli antenati sinistri/destri di ogni foglia, con un piccolo \(\varepsilon\) per avere la disuguaglianza stretta.
    - Differenza con CART (greedy): qui trovo l'albero **globalmente** ottimo (per profondità piccole).

*Lezione 26 — mer 2/12/2026, a cura del prof. A. Pacifici (Univ. Roma "Tor Vergata")*

---

## Il setting

- **Training set**: \((x^i, y^i)\), \(i=1,\dots,n\), con \(x^i=(x^i_1,\dots,x^i_p)\in[0,1]^p\) (attributi **normalizzati** tra 0 e 1) e \(y^i\in\{1,\dots,K\}\) (la classe).
- **Albero binario completo** di profondità \(D\), con split **univariati** (ogni test guarda un solo attributo).
- In ogni nodo la decisione di base è: **split** (su quale attributo, con quale soglia?) oppure **stop** (il nodo diventa una foglia e riceve una classe).

### Come numero i nodi

- i nodi sono \(T=2^{D+1}-1\), numerati per livelli: 1 = radice; i figli di \(t\) sono \(2t\) e \(2t+1\);
- **nodi di branch** (dove si fa un test) \(\mathcal T_B=\{1,\dots,\lfloor T/2\rfloor\}\); **foglie** \(\mathcal T_L=\{\lfloor T/2\rfloor+1,\dots,T\}\);
- \(p(t)\) = genitore di \(t\); \(A(t)\) = antenati di \(t\); \(A^L(t)\) / \(A^R(t)\) = antenati in cui il cammino verso \(t\) gira a **sinistra** / a **destra**.

Esempio \(D=2\): \(T=7\), branch {1, 2, 3}, foglie {4, 5, 6, 7}. Per la foglia 5: \(A^L(5)=\{1\}\), \(A^R(5)=\{2\}\).

--8<-- "fig/oct-albero.svg"

---

## 1. Struttura dell'albero (gli split)

**Test** nel nodo di branch \(t\): se \(a_t^T x^i \ge b_t\) il punto va a **destra**, altrimenti a **sinistra**.

| Variabile | Dominio | Significato |
|---|---|---|
| \(a_t\) | \(\{0,1\}^p\), \(t\in\mathcal T_B\) | quale attributo usa lo split (univariato: uno solo) |
| \(b_t\) | \([0,1]\) | soglia |
| \(d_t\) | \(\{0,1\}\) | 1 se in \(t\) faccio davvero uno split |

\[
\sum_{j=1}^p a_{tj}=d_t,\qquad 0\le b_t\le d_t\qquad\forall t\in\mathcal T_B;\qquad\qquad d_t\le d_{p(t)}\qquad \forall t\in\mathcal T_B\setminus\{1\}
\]

A parole:

- se \(d_t=1\) scelgo esattamente un attributo; se \(d_t=0\) allora \(a_t=0\) e \(b_t=0\) → il test diventa \(0\ge0\), **sempre vero** → tutti i punti vanno a destra, cioè il nodo di fatto non divide;
- \(d_t\le d_{p(t)}\): non posso fare uno split sotto un nodo che non ne fa.

---

## 2. Assegnare i punti alle foglie

| Variabile | Significato |
|---|---|
| \(z_{it}\in\{0,1\}\), \(t\in\mathcal T_L\) | 1 se il punto \(i\) finisce nella foglia \(t\) |
| \(l_t\in\{0,1\}\) | 1 se la foglia \(t\) **non è vuota** |

\[
\sum_{t\in\mathcal T_L} z_{it}=1\ \ \forall i,\qquad z_{it}\le l_t,\qquad \sum_{i=1}^n z_{it}\ge N_{min}\, l_t\ \ \forall t\in\mathcal T_L
\]

- ogni punto sta in **una sola** foglia;
- un punto può stare solo in una foglia "accesa";
- una foglia accesa contiene almeno \(N_{min}\) punti (\(N_{min}\) è un dato; aiuta contro l'overfitting).

### Vincoli di instradamento (big-M)

Se \(z_{it}=1\), il punto \(i\) deve superare (o non superare) i test di **tutti** gli antenati di \(t\), nel verso giusto:

\[
\begin{aligned}
a_m^T x^i &\ge b_m - M_R\,(1-z_{it}) && \forall i,\ t\in\mathcal T_L,\ m\in A^R(t)\quad(\text{a destra})\\
a_m^T x^i + \varepsilon &\le b_m + M_L\,(1-z_{it}) && \forall i,\ t\in\mathcal T_L,\ m\in A^L(t)\quad(\text{a sinistra})
\end{aligned}
\]

- andare a **sinistra** vuol dire \(a_m^Tx^i<b_m\), **stretta** → aggiungo un \(\varepsilon\) piccolo (nell'articolo: per ogni attributo, la minima distanza tra due valori diversi consecutivi);
- **big-M**: visto che \(x\in[0,1]^p\), \(a\) è binario univariato e \(b\in[0,1]\), bastano \(M_R=1\) e \(M_L=1+\varepsilon\);
- se \(z_{it}=0\) i vincoli sono **spenti**.

??? example "Un albero di profondità 1 (esempio mio)"
    \(D=1\): radice 1 (branch), foglie 2 (sinistra) e 3 (destra). Un solo attributo; punti \(x=0.1, 0.3\) (classe +) e \(0.6, 0.8\) (classe o).
    Con \(a_1=(1)\), \(b_1=0.45\), \(d_1=1\):

    - \(x=0.3\) nella foglia 2 (\(z=1\)): \(0.3+\varepsilon\le0.45\) ✓; il vincolo della foglia 3 (\(z=0\)) diventa \(0.3\ge 0.45-1\) ✓ (spento);
    - \(x=0.6\) nella foglia 3: \(0.6\ge0.45\) ✓.

    Foglia 2 → classe +, foglia 3 → classe o: 0 errori, 1 split.

---

## 3. Etichette, errori e obiettivo

**Dati**: \(Y_{ik}=+1\) se il punto \(i\) ha etichetta \(k\), \(-1\) altrimenti.

**Conteggi** (variabili che dipendono dalle altre):

\[
N_t=\sum_{i} z_{it}\quad(\text{punti nella foglia }t),\qquad
N_{kt}=\tfrac12\sum_i (1+Y_{ik})\,z_{it}\quad(\text{punti di classe }k\text{ nella foglia }t)
\]

(il trucco \(\tfrac12(1+Y_{ik})\) vale 1 se il punto è di classe \(k\), 0 altrimenti).

**Etichetta della foglia**: \(c_{kt}\in\{0,1\}\) = 1 se la foglia \(t\) predice la classe \(k\); \(\sum_k c_{kt}=l_t\) → una sola classe per ogni foglia non vuota.

**Errori**: \(L_t\ge0\) = punti classificati male nella foglia \(t\):

\[
L_t\ge N_t-N_{kt}-M(1-c_{kt}),\qquad L_t\le N_t-N_{kt}+M\,c_{kt}\qquad\forall t\in\mathcal T_L,\ k
\]

- se \(c_{kt}=1\): \(L_t=N_t-N_{kt}\) = tutti i punti che non sono di classe \(k\);
- se \(c_{kt}=0\) i vincoli si spengono (basta \(M=n\)).

Esempio: una foglia con 2 punti "+" e 6 "o", etichettata "o", ha \(L_t\ge 8-6=2\).

**Funzione obiettivo**:

\[
\min\ \lambda\sum_{t\in\mathcal T_L}L_t\;+\;\alpha\sum_{t\in\mathcal T_B}d_t
\]

= **errore di training** + **complessità** (numero di split).
Nell'articolo l'errore è normalizzato, diviso per l'errore della "baseline" (predire sempre la classe più frequente) → così \(\alpha\) non dipende da quanto è grande il dataset.

---

## Perché è interessante

| CART | OCT (MIO) |
|---|---|
| greedy, dall'alto, uno split alla volta | **tutti gli split insieme** |
| veloce, va bene per dataset enormi | \(O(n\,2^D)\) variabili \(z_{it}\) → profondità **limitata** |
| potatura dopo | complessità già **nell'obiettivo** (\(\alpha\)) |
| albero buono localmente | albero **ottimo** per la profondità data (o buono entro il tempo limite) |

- I progressi dei **solutori MIO** rendono il modello risolvibile per profondità moderate. Una soluzione di CART si può usare come **warm start** (punto di partenza).
- Estensione: split **multivariati** (iperpiani, \(a_t\) reale) → alberi OCT-H.
- È un esempio di **ottimizzazione che incontra il machine learning**: un problema di apprendimento scritto e risolto come programmazione matematica (lo stesso spirito della [prescriptive analytics](28-conclusioni.md#prescriptive-analytics)).

---

## Verifica

??? exam "Quali sono le variabili del modello OCT e il loro significato?"
    Per i nodi di branch: a_t (attributo dello split, binario), b_t (soglia in [0,1]), d_t (split attivo). Per l'assegnazione: z_it (punto i nella foglia t), l_t (foglia non vuota). Per l'obiettivo: c_kt (la foglia t ha etichetta k), N_t e N_kt (conteggi), L_t (errori).

??? exam "Scrivi i vincoli di struttura dell'albero e spiega cosa succede se d_t = 0."
    Σ_j a_tj = d_t, 0 ≤ b_t ≤ d_t, d_t ≤ d_p(t). Se d_t = 0 allora a_t = 0 e b_t = 0: il test 0 ≥ 0 è sempre vero e tutti i punti vanno a destra, quindi il nodo non divide.

??? exam "Come si impone che un punto assegnato a una foglia rispetti i test dei suoi antenati?"
    Con vincoli big-M. Per gli antenati in cui si va a destra: a_m^T x_i ≥ b_m − M(1 − z_it). Per quelli in cui si va a sinistra: a_m^T x_i + ε ≤ b_m + (1+ε)(1 − z_it), dove ε rende la disuguaglianza stretta. Con dati normalizzati in [0,1] basta M = 1 (e 1+ε).

??? exam "Come si calcolano gli errori di classificazione nel modello?"
    N_t conta i punti nella foglia, N_kt quelli di classe k. Se c_kt = 1 la foglia predice k e L_t ≥ N_t − N_kt (i punti delle altre classi sono errori). Per le altre classi i vincoli con M(1 − c_kt) si spengono.

??? exam "Confronta OCT e CART."
    CART è greedy e dall'alto, veloce ma non ottimo. OCT ottimizza tutti gli split insieme con un MIO che minimizza errore + α·complessità: trova alberi migliori a parità di profondità, ma il costo di calcolo cresce in fretta con n e D.
