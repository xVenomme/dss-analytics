# 22 · Decisioni con scenari multipli e programmazione robusta

!!! abstract "In breve"
    Nei problemi **in condizioni di incertezza** l'impatto \(f(x,\omega)\) dipende dall'alternativa \(x\) **e** dallo **scenario** \(\omega\), che il decisore non controlla e non conosce quando sceglie. Se non si conoscono probabilità (**ignoranza**) si sostituisce \(f(x,\omega)\) con un **criterio** \(\varphi(x)\): caso peggiore (**Wald**), caso ottimo, **Hurwicz**, **Laplace**, rammarico (**Savage**), eccedenze. Nessun criterio ha tutte le proprietà desiderabili. Per problemi combinatori si usa la **programmazione robusta**: **robustezza assoluta**, **deviazione robusta**, **robustezza relativa**; la complessità dipende dal criterio e dalla descrizione dell'incertezza (**scenari** o **intervalli**). Esempio guida: il **cammino minimo robusto**.

*Lezioni 23–24 — mar 24/11 e mer 25/11/2026. Fonte principale delle slide: R. Cordone, "Metodi e modelli per le decisioni".*

---

## Il quadro

Richiamo da [processo decisionale](../decisioni/02-processo-decisionale.md): un problema decisionale è \(P=(X,\Omega,F,f,D,\Pi)\).

- **alternativa** \(x\in X\): aspetti **controllabili**; **scenario** \(\omega\in\Omega\): aspetti **non controllabili**; **configurazione** = coppia \((x,\omega)\) con un **impatto** \(f(x,\omega)\);
- **decisori** (partecipano alla scelta) e **attori** (hanno interessi e possono influire);
- **modelli prescrittivi** (dati impatti e preferenze → alternativa suggerita: "se le cose vanno così, il meglio è questo") vs **descrittivi/predittivi** (data una configurazione → impatto: "se faccio questo e succede quello, allora…").

**Tre fattori complicanti**: preferenze complesse (multi-obiettivo, AHP, Electre), **scenari multipli** (incertezza), decisori multipli (teoria dei giochi, decisioni di gruppo). Qui: **un decisore, un obiettivo, molti scenari**:

\[
\min_{x\in X} f(x,\omega),\qquad \omega\in\Omega \text{ ignoto al momento della scelta}
\]

Gli scenari rappresentano sia fenomeni **esogeni** sia gli effetti di una **modellazione incompleta** (disturbi). Esempi: portafoglio azionario, lancio di prodotti, gare d'appalto, trivellazioni, dimensionamento di server cloud, sistemi di raccomandazione.

| | Cosa si sa di \(\Omega\) |
|---|---|
| **ignoranza** (incertezza stretta) | solo l'insieme degli scenari |
| **rischio** | anche le **probabilità** \(\pi_\omega\) (o la densità \(\pi(\omega)\)) → [pagina 23](23-rischio.md) |

### Descrivere l'incertezza

- **a scenari**: \(\Omega\) finito, scenari elencati uno per uno (ognuno fissa **insieme** i valori di tutte le variabili esogene: si possono escludere combinazioni irrealistiche);
- **a intervalli**: \(\Omega\) = prodotto cartesiano di intervalli; ogni variabile esogena varia **indipendentemente** (insieme continuo, include anche le combinazioni estreme).

**Dominanza forte**: \(x\) domina \(x'\) se è almeno altrettanto buona in **tutti** gli scenari. Nel caso finito si usa la **matrice di valutazione** \(U\) (righe = alternative, colonne = scenari).

---

## Decisioni in condizioni di ignoranza: i criteri di scelta

Si sostituisce \(f(x,\omega)\) con una funzione ausiliaria \(\varphi(x)\) che dipende da \(x\) e da tutto \(\Omega\) ma non dallo scenario ignoto.

??? example "Matrice di esempio (costi da minimizzare)"
    |  | \(\omega_1\) | \(\omega_2\) | \(\omega_3\) | \(\omega_4\) |
    |---|---|---|---|---|
    | \(x_1\) | 7 | 3 | 5 | 9 |
    | \(x_2\) | 4 | 6 | 6 | 5 |
    | \(x_3\) | 9 | 1 | 2 | 8 |
    | \(x_4\) | 5 | 4 | 7 | 2 |

    I valori di ogni criterio su questa matrice sono nella tabella riassuntiva più sotto.

| Criterio | Definizione (costi) | Idea |
|---|---|---|
| **caso peggiore** (Wald, pessimismo) | \(\varphi(x)=\max_\omega f(x,\omega)\) | il futuro sceglierà lo scenario peggiore per me |
| **caso ottimo** (ottimismo) | \(\varphi(x)=\min_\omega f(x,\omega)\) | andrà tutto bene |
| **Hurwicz** | \(\varphi(x)=\alpha\max_\omega f+(1-\alpha)\min_\omega f\) | combinazione; \(\alpha\in[0,1]\) = **coefficiente di pessimismo** |
| **equiprobabilità** (Laplace) | \(\varphi(x)=\frac{1}{|\Omega|}\sum_\omega f(x,\omega)\) | tutti gli scenari pesano uguale |
| **rammarico** (Savage, *regret*) | \(\rho(x,\omega)=f(x,\omega)-f(x^*(\omega),\omega)\); \(\varphi(x)=\max_\omega\rho(x,\omega)\) | minimizzare il massimo rimpianto rispetto alla scelta giusta col senno di poi |
| **eccedenze** (*surplus*) | \(\sigma(x,\omega)=f(\hat x(\omega),\omega)-f(x,\omega)\) con \(\hat x\) alternativa **pessima** in \(\omega\); si **massimizza** \(\min_\omega\sigma\) | massimizzare il guadagno minimo rispetto alla scelta peggiore |

**Risultati sull'esempio**:

| | max (Wald) | min | Hurwicz \(\alpha=0.6\) | Laplace | rammarico max | eccedenza min |
|---|---|---|---|---|---|---|
| \(x_1\) | 9 | 3 | 6.6 | 6.00 | 7 | 0 |
| \(x_2\) | **6** | 4 | 5.2 | 5.25 | **5** | 0 |
| \(x_3\) | 9 | **1** | 5.8 | 5.00 | 6 | 0 |
| \(x_4\) | 7 | 2 | **5.0** | **4.50** | **5** | 0 |
| scelta | \(x_2\) | \(x_3\) | \(x_4\) | \(x_4\) | \(x_2\) o \(x_4\) | tutte equivalenti |

(Rammarico: gli ottimi per scenario sono 4, 1, 2, 2; ad es. \(\rho(x_1,\cdot)=(3,2,3,7)\). Eccedenze: i pessimi per scenario sono 9, 6, 7, 9; ogni alternativa è la pessima in qualche scenario → eccedenza minima 0 per tutte: il criterio non discrimina.)

!!! tip "Hurwicz: taratura e sensitività"
    **Taratura di \(\alpha\)**: si sceglie un'alternativa e si chiede al decisore il suo **equivalente certo** (un'alternativa con impatto uguale in tutti gli scenari che gli sarebbe indifferente). Es.: per \(x_3\) (peggiore 9, migliore 1) il decisore indica costo certo 7: \(9\alpha+1(1-\alpha)=7\Rightarrow\alpha=0.75\).

    **Sensitività**: \(\varphi\) è lineare in \(\alpha\): \(x_3\): \(1+8\alpha\); \(x_4\): \(2+5\alpha\); \(x_2\): \(4+2\alpha\). Intersezioni: \(x_3=x_4\) per \(\alpha=1/3\), \(x_4=x_2\) per \(\alpha=2/3\). Quindi \(\alpha\in[0,1/3]\) → \(x_3\) (come l'ottimismo); \([1/3,2/3]\) → \(x_4\); \([2/3,1]\) → \(x_2\) (come il pessimismo).

### Difetti formali: proprietà desiderabili di un criterio

1. **ordinamento debole** delle alternative;
2. **indipendenza dall'etichettatura** (permutare alternative o scenari non cambia nulla);
3. **invarianza di scala** (cambiare unità di misura o zero non cambia l'ordinamento);
4. **conservazione della dominanza forte**;
5. **indipendenza dalle alternative irrilevanti** (aggiungere/togliere alternative non cambia l'ordine delle altre: altrimenti *rank reversal*, tipico del rammarico);
6. **indipendenza dalla duplicazione di scenari** (violata da Laplace);
7. **indipendenza dalla variazione uniforme di uno scenario** (violata da Wald, ottimismo, Hurwicz).

**Nessun criterio le soddisfa tutte**: la scelta dipende dall'atteggiamento del decisore.

---

## Programmazione robusta

Con \(X\) e \(\Omega\) infiniti o **combinatori** (enormi) non si possono scorrere alternative e scenari: anche valutare un criterio in una sola \(x\) può richiedere di risolvere un problema di ottimizzazione (il caso peggiore richiede \(\max_\omega f(x,\omega)\); il rammarico tre ottimizzazioni annidate).

- I criteri **ottimisti** si abbandonano (i sistemi tecnologici richiedono **garanzie**, non fortuna); **Laplace** richiederebbe medie su insiemi esponenziali o infiniti.
- Criteri usati:
    1. **robustezza assoluta** = caso peggiore: \(\min_x\max_\omega f(x,\omega)\);
    2. **deviazione robusta** = rammarico: \(\min_x\max_\omega\,[f(x,\omega)-f^*(\omega)]\) — quanto si migliorerebbe, in assoluto, eliminando l'incertezza;
    3. **robustezza relativa**: \(\min_x\max_\omega\,\dfrac{f(x,\omega)-f^*(\omega)}{f^*(\omega)}\) — miglioramento **relativo**.

### Risultati di complessità (in generale)

1. la **controparte robusta** è spesso **più difficile** del problema originale (NP-hard anziché polinomiale);
2. deviazione robusta e robustezza relativa sono più difficili della robustezza assoluta (serve l'ottimo di ogni scenario);
3. la descrizione **a scenari** è più difficile di quella **a intervalli**: non tutte le combinazioni sono scenari e ogni soluzione ha il **suo** scenario peggiore (a intervalli spesso è lo stesso per tutte).

---

## Esempio guida: il cammino minimo robusto

Grafo con nodi \(s,1,2,t\) e archi \(s1, s2, 12, 21, 1t, 2t\); quattro cammini: s-1-t, s-2-t, s-1-2-t, s-2-1-t.

=== "A scenari"
    Tre scenari; ogni scenario fissa **insieme** tutti i costi:

    | arco | s→1 | s→2 | 1→2 | 2→1 | 1→t | 2→t |
    |---|---|---|---|---|---|---|
    | \(\omega_1\) | 4 | 9 | 1 | 3 | 10 | 3 |
    | \(\omega_2\) | 12 | 5 | 2 | 4 | 3 | 14 |
    | \(\omega_3\) | 6 | 7 | 2 | 3 | 7 | 9 |

    | cammino | \(\omega_1\) | \(\omega_2\) | \(\omega_3\) | caso peggiore | rammarico max | rammarico relativo max |
    |---|---|---|---|---|---|---|
    | s-1-t | 14 | 15 | **13** | **15** | **6** | 0.75 |
    | s-2-t | 12 | 19 | 16 | 19 | 7 | **0.58** |
    | s-1-2-t | **8** | 28 | 17 | 28 | 16 | 1.33 |
    | s-2-1-t | 22 | **12** | 17 | 22 | 14 | 1.75 |

    Ottimi per scenario: 8, 12, 13. **Robustezza assoluta** e **deviazione robusta** scelgono **s-1-t**; la **robustezza relativa** sceglie **s-2-t**: il criterio può cambiare la decisione.

    **Perché è difficile**: fissare uno scenario e risolvere con Dijkstra non basta (lo scenario peggiore cambia da cammino a cammino; mettere ogni arco al suo massimo crea uno scenario che non esiste).

    !!! danger "Teorema (Yu e Yang, 1998)"
        Il cammino minimo robusto a scenari è **NP-hard già con 2 scenari**, sia per la robustezza assoluta sia per la deviazione robusta. Riduzione da **Partition**: catena di nodi con due archi paralleli tra \(v_{i-1}\) e \(v_i\), costi \((a_i,0)\) e \((0,a_i)\) nei due scenari; un cammino che prende archi "alti" di somma \(A\) costa \(A\) in \(\omega_1\) e \(S-A\) in \(\omega_2\): caso peggiore \(\max(A,S-A)\ge S/2\), con uguaglianza **sse** Partition ha soluzione. Con \(K\) fisso esiste un algoritmo pseudo-polinomiale.

    **Algoritmo dei costi medi**: costo di ogni arco = media sui \(K\) scenari, poi un solo cammino minimo \(x_A\).
    **Teorema**: \(\max_\omega f(x_A,\omega)\le K\cdot\max_\omega f(x^*,\omega)\). Dim.: \(\max_k f_k(x_A)\le\sum_k f_k(x_A)\le\sum_k f_k(x^*)\le K\max_k f_k(x^*)\) (la seconda perché \(x_A\) minimizza la somma). Vale anche per la deviazione robusta (Aissi, Bazgan, Vanderpooten 2009). Nell'esempio i costi medi dei cammini sono 14, 15.7, 17.7, 17 → \(x_A\) = s-1-t, che coincide con l'ottimo robusto.

=== "A intervalli"
    Ogni costo varia **indipendentemente** in \([l_{ij},\varphi_{ij}]\) (qui: min e max dei valori sopra): s→1 [4, 12], s→2 [5, 9], 1→2 [1, 2], 2→1 [3, 4], 1→t [3, 10], 2→t [3, 14].

    **Robustezza assoluta — polinomiale**: per **ogni** cammino lo scenario peggiore è lo stesso, \(\omega^\dagger\) con tutti i costi al **massimo** (\(f\) cresce con ogni \(c_{ij}\)) → basta **un Dijkstra con i costi \(\varphi\)**. Cammini: s-1-t 22, s-2-t 23, s-1-2-t 28, s-2-1-t 23 → **s-1-t** (22). Nota: a scenari il suo caso peggiore era 15; a intervalli 22, perché s→1 e 1→t possono essere **insieme** al massimo.

    **Deviazione robusta**: lo scenario peggiore di un cammino \(x\) è \(\omega_x\): **archi di \(x\) al massimo, tutti gli altri al minimo** (gli archi comuni si cancellano nel confronto).
    Dim.: \(R(x)=\max_\omega\max_y[f(x,\omega)-f(y,\omega)]\); fissato \(y\), \(f(x)-f(y)=\sum_{x\setminus y}c-\sum_{y\setminus x}c\), massima con \(\varphi\) su \(x\setminus y\) e \(l\) su \(y\setminus x\); \(\omega_x\) realizza il massimo per tutti gli \(y\) insieme.
    Quindi \(R(x)=\varphi(x)-\) (cammino minimo in \(\omega_x\)): **valutare** un cammino è facile, ma **trovare** quello di rammarico minimo è **NP-hard**, anche su grafi aciclici (Zieliński 2004).

    | cammino | \(\varphi(x)\) | cammino minimo in \(\omega_x\) | \(R(x)\) |
    |---|---|---|---|
    | s-1-t | 22 | s-2-t: 5+3 = 8 | **14** |
    | s-2-t | 23 | s-1-t: 4+3 = 7 | 16 |
    | s-1-2-t | 28 | s-2-1-t: 5+3+3 = 11 | 17 |
    | s-2-1-t | 23 | s-1-2-t: 4+1+3 = 8 | 15 |

    **Algoritmo del punto medio**: costi \((l+\varphi)/2\), un cammino minimo \(x_M\). **Teorema** (Kasperski e Zieliński 2006): \(R(x_M)\le 2R(x^*)\). Nell'esempio: s-1-t 14.5 (minimo), quindi \(x_M\) = s-1-t, che è anche l'ottimo.
    **Robustezza relativa** a intervalli: \(\omega_x\) non basta più (gli archi comuni restano al denominatore e vanno al minimo); NP-hard (Averbakh 2005).

    **Budget di incertezza** (Bertsimas e Sim 2003): ogni costo vale \(l_{ij}\) e può salire di \(d_{ij}=\varphi_{ij}-l_{ij}\), ma **al più \(\Gamma\) archi** del cammino peggiorano insieme. Caso peggiore = costi \(l\) + le \(\Gamma\) deviazioni maggiori. \(\Gamma=0\): cammino minimo classico; \(\Gamma\) = n. archi: robustezza assoluta. Si risolve con al più \(|A|+1\) cammini minimi: **polinomiale**. Nell'esempio il caso peggiore di s-1-t vale 7, 15, 22 per \(\Gamma=0,1,2\): \(\Gamma\) dosa il pessimismo.

### Riepilogo complessità del cammino minimo robusto

| Incertezza | Robustezza assoluta | Deviazione robusta |
|---|---|---|
| **scenari** (K, costi legati) | NP-hard (costi medi: fattore K) | NP-hard (costi medi: fattore K) |
| **intervalli** | **polinomiale** (Dijkstra con \(\varphi\)) | NP-hard (punto medio: fattore 2) |
| **intervalli + budget \(\Gamma\)** | **polinomiale** (\(|A|+1\) cammini minimi) | – |

Con le probabilità (valore atteso) basta un cammino minimo con i costi attesi \(E[c_{ij}]\) (linearità del valore atteso).

---

## Verifica

??? exam "Differenza tra decisioni in condizioni di ignoranza e di rischio."
    In entrambe l'impatto dipende da uno scenario non controllato e ignoto al momento della scelta. Nell'ignoranza si conosce solo l'insieme degli scenari; nel rischio anche la loro distribuzione di probabilità.

??? exam "Elenca e descrivi i criteri di scelta in condizioni di ignoranza; applicali a una matrice."
    Caso peggiore (min del max), caso ottimo (min del min), Hurwicz (combinazione con coefficiente di pessimismo α), Laplace (media), rammarico di Savage (min del rammarico massimo rispetto all'ottimo di ogni scenario), eccedenze (max del guadagno minimo rispetto alla pessima). Vedi la tabella dell'esempio.

??? exam "Come si tara il coefficiente di Hurwicz? Che cos'è l'analisi di sensitività?"
    Con l'equivalente certo: si chiede al decisore quale costo certo gli è indifferente rispetto a un'alternativa e si risolve α·max + (1−α)·min = valore. Sensitività: si studiano le rette φ(x) al variare di α e gli intervalli di α in cui ciascuna alternativa è ottima.

??? exam "Quali proprietà dovrebbe avere un criterio di scelta? Fai esempi di violazioni."
    Ordinamento debole, indipendenza dall'etichettatura, invarianza di scala, conservazione della dominanza, indipendenza dalle alternative irrilevanti (il rammarico la viola: rank reversal), dalla duplicazione degli scenari (Laplace la viola), dalla variazione uniforme di uno scenario (Wald/ottimismo/Hurwicz la violano).

??? exam "Che cos'è la programmazione robusta? Definisci i tre criteri."
    Approccio all'incertezza per problemi con moltissime soluzioni. Robustezza assoluta: minimizzare il costo nel caso peggiore. Deviazione robusta: minimizzare il massimo rammarico f(x,ω) − f*(ω). Robustezza relativa: minimizzare il massimo rammarico relativo (f(x,ω) − f*(ω))/f*(ω).

??? exam "Discuti la complessità del cammino minimo robusto a scenari e a intervalli."
    A scenari: NP-hard anche con 2 scenari (riduzione da Partition) per robustezza assoluta e deviazione robusta; l'algoritmo dei costi medi garantisce un fattore K. A intervalli: robustezza assoluta polinomiale (tutti i costi al massimo, un Dijkstra); deviazione robusta NP-hard ma ogni cammino si valuta con un cammino minimo nello scenario ω_x, e il punto medio garantisce un fattore 2; con il budget Γ resta polinomiale.

??? exam "Dimostra che l'algoritmo dei costi medi è un'approssimazione di fattore K."
    max_k f_k(x_A) ≤ Σ_k f_k(x_A) ≤ Σ_k f_k(x*) ≤ K · max_k f_k(x*): il massimo non supera la somma (costi non negativi), x_A minimizza la somma dei costi sugli scenari, la somma non supera K volte il massimo.
