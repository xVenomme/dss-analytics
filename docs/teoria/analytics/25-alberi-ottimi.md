# 25 · Alberi di classificazione ottimi (OCT)

!!! abstract "In breve"
    **Bertsimas e Dunn (2017)** formulano la costruzione di un albero di classificazione di profondità massima \(D\) come un **MIO** (ottimizzazione intera mista): si decidono **insieme** tutti gli split (variabili \(a_t\), \(b_t\), \(d_t\)), l'assegnazione dei punti alle foglie (\(z_{it}\), \(l_t\)) e l'etichetta delle foglie (\(c_{kt}\)), minimizzando **errore di training + \(\alpha\cdot\)numero di split**. I vincoli di instradamento sono **big-M** sugli antenati sinistri/destri di ogni foglia, con un piccolo \(\varepsilon\) per rendere stretta la disuguaglianza. A differenza di CART (greedy), il modello trova l'albero **globalmente** ottimo (per profondità limitate).

*Lezione 26 — mer 2/12/2026, a cura del prof. A. Pacifici (Univ. Roma "Tor Vergata")*

---

## Il setting

- **Training set**: \((x^i, y^i)\), \(i=1,\dots,n\), con \(x^i=(x^i_1,\dots,x^i_p)\in[0,1]^p\) (attributi **normalizzati**) e \(y^i\in\{1,\dots,K\}\).
- **Albero binario completo** di profondità \(D\), split **univariati** (ogni test guarda un solo attributo).
- In ogni nodo la decisione "base": **split** (quale attributo, quale soglia?) oppure **stop** (il nodo diventa foglia e riceve una classe).

### Indici dei nodi

- numero di nodi \(T=2^{D+1}-1\), numerati per livelli (1 = radice; i figli di \(t\) sono \(2t\) e \(2t+1\));
- **nodi di branch** \(\mathcal T_B=\{1,\dots,\lfloor T/2\rfloor\}\), **foglie** \(\mathcal T_L=\{\lfloor T/2\rfloor+1,\dots,T\}\);
- \(p(t)\) = genitore di \(t\); \(A(t)\) = antenati di \(t\); \(A^L(t)\) / \(A^R(t)\) = antenati in cui il cammino verso \(t\) va a **sinistra** / **destra**.

Esempio \(D=2\): \(T=7\), branch {1, 2, 3}, foglie {4, 5, 6, 7}; per la foglia 5: \(A^L(5)=\{1\}\), \(A^R(5)=\{2\}\).

---

## 1. Struttura dell'albero (gli split)

**Test** nel nodo di branch \(t\): \(a_t^T x^i \ge b_t\) → il punto va a **destra**, altrimenti a **sinistra**.

| Variabile | Dominio | Significato |
|---|---|---|
| \(a_t\) | \(\{0,1\}^p\), \(t\in\mathcal T_B\) | quale attributo usa lo split (univariato: uno solo) |
| \(b_t\) | \([0,1]\) | soglia |
| \(d_t\) | \(\{0,1\}\) | 1 se in \(t\) si fa davvero uno split |

\[
\sum_{j=1}^p a_{tj}=d_t,\qquad 0\le b_t\le d_t\qquad\forall t\in\mathcal T_B;\qquad\qquad d_t\le d_{p(t)}\qquad \forall t\in\mathcal T_B\setminus\{1\}
\]

- se \(d_t=0\): \(a_t=0\), \(b_t=0\) → il test diventa \(0\ge0\), **sempre soddisfatto**: tutti i punti vanno a destra (il nodo di fatto non divide);
- \(d_t\le d_{p(t)}\): non si può fare uno split sotto un nodo che non ne fa.

---

## 2. Assegnare i punti alle foglie

| Variabile | Significato |
|---|---|
| \(z_{it}\in\{0,1\}\), \(t\in\mathcal T_L\) | 1 se il punto \(i\) finisce nella foglia \(t\) |
| \(l_t\in\{0,1\}\) | 1 se la foglia \(t\) **non è vuota** |

\[
\sum_{t\in\mathcal T_L} z_{it}=1\ \ \forall i,\qquad z_{it}\le l_t,\qquad \sum_{i=1}^n z_{it}\ge N_{min}\, l_t\ \ \forall t\in\mathcal T_L
\]

(\(N_{min}\) = numero minimo di punti in una foglia: un dato, utile contro l'overfitting.)

### Vincoli di instradamento (big-M)

Se \(z_{it}=1\), il punto \(i\) deve rispettare i test di **tutti** gli antenati di \(t\):

\[
\begin{aligned}
a_m^T x^i &\ge b_m - M_R\,(1-z_{it}) && \forall i,\ t\in\mathcal T_L,\ m\in A^R(t)\quad(\text{a destra})\\
a_m^T x^i + \varepsilon &\le b_m + M_L\,(1-z_{it}) && \forall i,\ t\in\mathcal T_L,\ m\in A^L(t)\quad(\text{a sinistra})
\end{aligned}
\]

- **sinistra** richiede la disuguaglianza **stretta** \(a_m^Tx^i<b_m\): si aggiunge un \(\varepsilon\) piccolo (nell'articolo, per ogni attributo, la minima distanza tra due valori distinti consecutivi);
- **big-M**: poiché \(x\in[0,1]^p\), \(a\) binario univariato e \(b\in[0,1]\), basta \(M_R=1\) e \(M_L=1+\varepsilon\);
- se \(z_{it}=0\) i vincoli sono **disattivati**.

??? example "Un albero di profondità 1"
    \(D=1\): radice 1 (branch), foglie 2 (sinistra) e 3 (destra). Un solo attributo; punti \(x=0.1, 0.3\) (classe +) e \(0.6, 0.8\) (classe o).
    Con \(a_1=(1)\), \(b_1=0.45\), \(d_1=1\):

    - \(x=0.3\) nella foglia 2 (\(z=1\)): \(0.3+\varepsilon\le0.45\) ✓; il vincolo della foglia 3 (\(z=0\)) diventa \(0.3\ge 0.45-1\) ✓ (disattivato);
    - \(x=0.6\) nella foglia 3: \(0.6\ge0.45\) ✓.

    Foglia 2 → classe +, foglia 3 → classe o: 0 errori, 1 split.

---

## 3. Etichette, errori e obiettivo

**Dati**: \(Y_{ik}=+1\) se il punto \(i\) ha etichetta \(k\), \(-1\) altrimenti.

**Variabili dipendenti** (conteggi):

\[
N_t=\sum_{i} z_{it}\quad(\text{punti nella foglia }t),\qquad
N_{kt}=\tfrac12\sum_i (1+Y_{ik})\,z_{it}\quad(\text{punti di etichetta }k\text{ nella foglia }t)
\]

**Etichetta della foglia**: \(c_{kt}\in\{0,1\}\) = 1 se la foglia \(t\) predice la classe \(k\); \(\sum_k c_{kt}=l_t\) (una sola classe per foglia non vuota).

**Errori**: \(L_t\ge0\) = punti classificati male nella foglia \(t\):

\[
L_t\ge N_t-N_{kt}-M(1-c_{kt}),\qquad L_t\le N_t-N_{kt}+M\,c_{kt}\qquad\forall t\in\mathcal T_L,\ k
\]

Se \(c_{kt}=1\): \(L_t=N_t-N_{kt}\) (tutti i punti che non sono di classe \(k\)); altrimenti i vincoli sono disattivati (\(M=n\) basta). Esempio: una foglia con 2 punti "+" e 6 "o" etichettata "o" ha \(L_t\ge 8-6=2\).

**Funzione obiettivo**:

\[
\min\ \lambda\sum_{t\in\mathcal T_L}L_t\;+\;\alpha\sum_{t\in\mathcal T_B}d_t
\]

**errore di training** + **complessità** (numero di split). Nell'articolo l'errore è normalizzato dividendo per l'errore della "baseline" (predire sempre la classe più frequente), così \(\alpha\) non dipende dalla dimensione del dataset.

---

## Perché è interessante

| CART | OCT (MIO) |
|---|---|
| greedy, top-down, uno split alla volta | **tutti gli split insieme** |
| veloce, scala a dataset enormi | dimensioni \(O(n\,2^D)\) variabili \(z_{it}\): profondità **limitata** |
| potatura a posteriori | complessità **nell'obiettivo** (\(\alpha\)) |
| albero localmente buono | albero **ottimo** per la profondità data (o buono entro il tempo limite) |

- I progressi dei **solutori MIO** rendono il modello risolvibile per profondità moderate; una soluzione di CART si può usare come **warm start**.
- Estensione: split **multivariati** (iperpiani, \(a_t\) reale): alberi OCT-H.
- È un esempio di **prescriptive/optimization meets machine learning**: un problema di apprendimento scritto e risolto come programmazione matematica (lo stesso spirito di [prescriptive analytics](26-approssimazione-online.md#prescriptive-analytics-e-ottimizzazione)).

---

## Verifica

??? exam "Quali sono le variabili del modello OCT e il loro significato?"
    a_t (attributo dello split, binario), b_t (soglia in [0,1]), d_t (split attivo) per i nodi di branch; z_it (punto i nella foglia t), l_t (foglia non vuota) per l'assegnazione; c_kt (foglia t ha etichetta k), N_t, N_kt (conteggi) e L_t (errori) per l'obiettivo.

??? exam "Scrivi i vincoli di struttura dell'albero e spiega cosa succede se d_t = 0."
    Σ_j a_tj = d_t, 0 ≤ b_t ≤ d_t, d_t ≤ d_p(t). Se d_t = 0 allora a_t = 0 e b_t = 0, il test 0 ≥ 0 è sempre vero e tutti i punti vanno a destra: il nodo non divide.

??? exam "Come si impone che un punto assegnato a una foglia rispetti i test dei suoi antenati?"
    Con vincoli big-M: per gli antenati in cui si va a destra a_m^T x_i ≥ b_m − M(1 − z_it); per quelli in cui si va a sinistra a_m^T x_i + ε ≤ b_m + (1+ε)(1 − z_it), dove ε rende stretta la disuguaglianza. Con dati normalizzati in [0,1] basta M = 1 (e 1+ε).

??? exam "Come si calcolano gli errori di classificazione nel modello?"
    N_t conta i punti nella foglia, N_kt quelli di classe k; con c_kt = 1 la foglia predice k e L_t ≥ N_t − N_kt (i punti di altre classi sono errori); i vincoli con M(1 − c_kt) si disattivano per le altre classi.

??? exam "Confronta OCT e CART."
    CART è greedy e top-down, veloce ma non ottimo; OCT ottimizza simultaneamente tutti gli split con un MIO minimizzando errore + α·complessità, trovando alberi migliori a parità di profondità ma con costo computazionale che cresce rapidamente con n e D.
