# Formulario

Tutte le formule e gli schemi del corso in una pagina. Per le dimostrazioni e gli esempi segui i link.

---

## Formalizzazione

\[
P=(X,\Omega,F,f,D,\Pi),\qquad f:X\times\Omega\to F
\]

| Fattore complicante | Famiglia di modelli |
|---|---|
| preferenze complesse | multiobiettivo |
| \(\lvert\Omega\rvert>1\) | incertezza (senza probabilità) / rischio (con probabilità) |
| \(\lvert D\rvert >1\) | teoria dei giochi, decisioni di gruppo |

## Modellazione con variabili binarie

| Situazione | Vincoli |
|---|---|
| costo fisso | \(x\le M y\), obiettivo \(+f y\) |
| semicontinua (\(x=0\) oppure \(N_{min}\le x\le N_{max}\)) | \(N_{min}\,y\le x\le N_{max}\,y\) |
| valore assoluto \(\min\lvert f(x)\rvert\) | \(\min t\), \(t\ge f(x)\), \(t\ge -f(x)\) |
| o l'uno o l'altro | \(g_1(x)\le b_1+My,\ g_2(x)\le b_2+M(1-y)\) |
| almeno \(k\) di \(n\) | \(g_i(x)\le b_i+M(1-z_i),\ \sum_i z_i\ge k\) |
| se \(y_1\) allora \(y_2\) | \(y_1\le y_2\) |
| al più uno | \(\sum_i y_i\le 1\) |

## Localizzazione

| Modello | Obiettivo | Vincoli chiave |
|---|---|---|
| p-mediana | \(\min\sum_i\sum_j d_i c_{ij}x_{ij}\) | \(\sum_j y_j=p\), \(\sum_j x_{ij}=1\), \(x_{ij}\le y_j\) |
| p-centro | \(\min z\) | \(z\ge\sum_j c_{ij}x_{ij}\ \forall i\), più i vincoli della p-mediana |
| UFL | \(\min\sum_j f_jy_j+\sum_{ij}c_{ij}x_{ij}\) | \(\sum_j x_{ij}=1\), \(x_{ij}\le y_j\) |
| CFL | come UFL | \(+\ \sum_i d_ix_{ij}\le Q_jy_j\) |
| LSCP | \(\min\sum_j y_j\) | \(\sum_{j\in N_i}y_j\ge1\) |
| MCLP | \(\max\sum_i d_iz_i\) | \(z_i\le\sum_{j\in N_i}y_j\), \(\sum_j y_j=p\) |

## TSP

\[
\sum_{j\ne i}x_{ij}=1\ \forall i,\qquad \sum_{i\ne j}x_{ij}=1\ \forall j
\]

- **DFJ**: \(\sum_{i\in S}\sum_{j\notin S}x_{ij}\ge1\ \ \forall S\subset V,\ S\ne\emptyset\) (oppure \(\sum_{i,j\in S}x_{ij}\le|S|-1\))
- **MTZ**: \(u_i-u_j+n\,x_{ij}\le n-1\ \ \forall i,j\ne1,\ i\ne j\), \(\ 1\le u_i\le n-1\)
- **Flow shop a 2 macchine senza buffer** come TSP: \(c_{ij}=\max\{0,\ b_i-a_j\}\)

## Garanzie di approssimazione

\[
R_A(I)=\max\left\{\frac{OPT(I)}{A(I)},\frac{A(I)}{OPT(I)}\right\}\ge1,\qquad A\ \varepsilon\text{-approssimante}\iff R_A(I)\le\varepsilon\ \ \forall I
\]

\(PO\subseteq FPTAS\subseteq PTAS\subseteq APX\subseteq NPO\) (strette se P ≠ NP)

| Problema | Algoritmo | Garanzia |
|---|---|---|
| zaino 0-1 | greedy per densità + oggetto di profitto max | 1/2 |
| zaino 0-1 | FPTAS | \(1+\varepsilon\) |
| TSP metrico | doppio albero | 2 |
| TSP metrico | Christofides | 3/2 |
| TSP generale | — | nessuna costante (se P ≠ NP) |
| vertex cover | prendi entrambi gli estremi di un arco (matching) | 2 |
| k-center | farthest-first | 2 |
| set cover | greedy | \(\ln n\) |
| bin packing offline | FFD | \(\frac{11}{9}OPT+\frac69\) |
| \(P\,\Vert\,C_{max}\) | list scheduling | \(2-1/m\) |
| \(P\,\Vert\,C_{max}\) | LPT | \(4/3-1/(3m)\) |

## Algoritmi online

\[
A\ c\text{-competitivo}\iff A(\sigma)\le c\cdot OPT(\sigma)+\alpha\quad\forall\sigma\qquad(OPT=\text{ottimo offline})
\]

| Problema | Algoritmo | Rapporto competitivo |
|---|---|---|
| sci (affitto 1/giorno, acquisto \(B\)) | affitta \(B-1\) giorni poi compra | \(2-1/B\) (\(OPT=\min\{B,T\}\)) |
| bin packing | Next Fit | \(NF\le2\,OPT-1\) |
| bin packing | First Fit / Best Fit | \(FF\le1{,}7\,OPT\) |
| bin packing | qualsiasi algoritmo online | \(\ge\) circa 1,54 |
| paging (cache di \(k\) pagine) | LRU, FIFO | \(k\) |
| \(P\,\Vert\,C_{max}\) online | list scheduling | \(2-1/m\) |

## Caso trapianti e kidney exchange

- durata con rami paralleli: \(E[\max_k D_k]\ge\max_k E[D_k]\) → serve Monte Carlo
- sequenza di test senza precedenze: prima chi ha \(c_i/(1-\pi_i)\) minore; costo atteso \(\sum_i c_i\prod_{k\text{ prima di }i}\pi_k\)
- PSUF: \(\min\sum_{i,t}c_iQ_{it}\), \(Q_{it}\ge P_{t-1}-(1-x_{it})\)
- kidney exchange: \(\max\sum_{c\in\mathcal C_L}|c|\,x_c\), \(\sum_{c\ni i}x_c\le1\); \(L=2\) matching, \(L\ge3\) NP-difficile

## Euristiche e ricerca locale

- **Savings**: \(s_{ij}=c_{0i}+c_{0j}-c_{ij}\)
- **Knapsack greedy**: ordino per \(p_i/w_i\) decrescente; prendendo il migliore tra greedy e oggetto di profitto massimo ho garanzia **1/2**
- **Garanzie TSP metrico**: doppio albero \(\le 2\), Christofides \(\le 3/2\)
- **2-opt**: si tolgono \((a,b)\) e \((c,d)\), si aggiungono \((a,c)\) e \((b,d)\): \(\Delta=c_{ac}+c_{bd}-c_{ab}-c_{cd}\). Si migliora se \(\Delta<0\).
- **Gap**: \(100\cdot(z_H-z^*)/z^*\)

## Metaeuristiche: formule

| Metodo | Formula |
|---|---|
| SA (Metropolis) | \(P(\text{accetta})=\min\{1,\ e^{-\Delta/\theta}\}\); raffreddamento \(\theta\leftarrow\alpha\theta\) |
| GRASP (RCL per valore, min) | \(\{e:\ c(e)\le c_{min}+\alpha(c_{max}-c_{min})\}\) |
| GLS | \(f^*(s)=f(s)+\lambda\sum_i p_iI_i(s)\); \(u_i=I_i(s)\,c_i/(1+p_i)\) |
| ACO | \(p_c=\dfrac{\tau_c^\alpha\eta_c^\beta}{\sum_j\tau_j^\alpha\eta_j^\beta}\); \(\tau\leftarrow(1-\rho)\tau+\sum_k Q/L_k\) |
| PSO | \(v\leftarrow wv+c_1r_1(p-x)+c_2r_2(g-x)\); \(x\leftarrow x+v\) |
| Skewed VNS | accetta \(s^*\) se \(f(s^*)-\alpha\,d(x,s^*)<f(x)\) |
| QUBO | \(\min x^\top Qx\), \(x\in\{0,1\}^n\); vincolo \(\sum x=1\) → \(+P(\sum x-1)^2\) |

## Metaeuristiche a confronto

| Metodo | Tipo | Come esce dai minimi locali | Memoria | Parametri chiave |
|---|---|---|---|---|
| Tabu Search | traiettoria | accetta il miglior vicino non tabu, anche se peggiore | sì (tabu list, frequenze) | tenure, aspirazione |
| Simulated Annealing | traiettoria | accetta peggioramenti con probabilità \(e^{-\Delta/\theta}\) | no | \(\theta_0\), \(\alpha\), \(L\) |
| ILS | traiettoria | perturba l'ottimo locale | poca (criterio di accettazione) | forza della perturbazione |
| VNS / VND | traiettoria | cambia vicinato | no | \(k_{max}\), vicinati |
| DLS / GLS | traiettoria | modifica l'obiettivo (penalità) | sì (penalità) | \(\lambda\) |
| GRASP | multistart | costruzione semi-greedy diversa ogni volta | no (sì nel reactive) | \(\alpha\) |
| LNS / ALNS | traiettoria | distrugge e ricostruisce grandi parti | pesi adattivi | operatori, grado di distruzione |
| Genetici | popolazione | ricombinazione e mutazione | la popolazione | dimensione, \(p_c\), \(p_m\) |
| Scatter Search / PR | popolazione | combinazione deterministica di soluzioni diverse | reference set | dimensione del set |
| ACO | popolazione | costruzione guidata dal feromone | feromone | \(\alpha,\beta,\rho,Q\) |
| PSO | popolazione | attrazione verso migliori personali e globale | \(p_i\), \(g\) | \(w,c_1,c_2\) |
| Quantum Annealing | fisico | tunneling quantistico | — | penalità, embedding, letture |

## Decisioni in condizioni di ignoranza (costi)

| Criterio | \(\varphi(x)\) da minimizzare |
|---|---|
| Wald | \(\max_\omega f(x,\omega)\) |
| ottimismo | \(\min_\omega f(x,\omega)\) |
| Hurwicz | \(\alpha\max_\omega f+(1-\alpha)\min_\omega f\) |
| Laplace | \(\frac1{\lvert\Omega\rvert}\sum_\omega f(x,\omega)\) |
| Savage | \(\max_\omega[f(x,\omega)-f^*(\omega)]\) |
| eccedenze | si massimizza \(\min_\omega[f(\hat x(\omega),\omega)-f(x,\omega)]\) |

Per i **profitti** si scambiano max e min. Taratura di Hurwicz con l'equivalente certo \(e\): \(\alpha\,f_{max}+(1-\alpha)f_{min}=e\).

## Programmazione robusta

\[
\text{assoluta: }\min_x\max_\omega f(x,\omega)\qquad
\text{deviazione: }\min_x\max_\omega[f(x,\omega)-f^*(\omega)]\qquad
\text{relativa: }\min_x\max_\omega\frac{f(x,\omega)-f^*(\omega)}{f^*(\omega)}
\]

| Cammino minimo | Robustezza assoluta | Deviazione robusta |
|---|---|---|
| scenari | NP-hard (anche 2 scenari) | NP-hard; costi medi: fattore \(K\) |
| intervalli | polinomiale (costi al massimo) | NP-hard; punto medio: fattore 2 |
| intervalli + budget \(\Gamma\) | polinomiale (\(\lvert A\rvert+1\) cammini minimi) | — |

## Decisioni in condizioni di rischio

\[
E[f(x)]=\sum_\omega\pi_\omega f(x,\omega)\qquad
\text{EVPI}=\sum_\omega\pi_\omega\max_x f(x,\omega)-\max_x E[f(x)]\ \ (\text{profitti})
\]

- EVPI = rammarico atteso minimo
- media–varianza: \(\max E[f]-\lambda\,\mathrm{Var}[f]\)
- chance constraint: \(\Pr\{g(x,\omega)\le b\}\ge1-\alpha\)
- due stadi: \(\min c^\top x+E_\omega[Q(x,\omega)]\)

## Predictive analytics

| Misura | Formula |
|---|---|
| Gini | \(1-\sum_k p_k^2\) |
| accuratezza | \((VP+VN)/N\) |
| recall / TPR | \(VP/(VP+FN)\) |
| specificità / TNR | \(VN/(VN+FP)\) |
| precisione | \(VP/(VP+FP)\) |
| classificatore come ottimizzazione | \(\min_f\ \text{errori}(f)+\lambda\cdot\text{complessità}(f)\) |

## Generazione di vincoli (minimo)

\[
z_1\le z_2\le\dots\le z^*\qquad\text{STOP quando } x^* \text{ non viola alcun vincolo di } F \Rightarrow x^* \text{ ottima}
\]
