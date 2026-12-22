# 22 · Decisioni con scenari multipli e programmazione robusta

!!! abstract "In breve"
    - **Incertezza** = l'impatto \(f(x,\omega)\) dipende dalla mia scelta \(x\) **e** dallo **scenario** \(\omega\), che non controllo e non conosco quando decido.
    - Se non conosco nemmeno le probabilità (**ignoranza**) sostituisco \(f(x,\omega)\) con un **criterio** \(\varphi(x)\): caso peggiore (**Wald**), caso ottimo, **Hurwicz**, **Laplace**, rammarico (**Savage**), eccedenze. Nessun criterio ha tutte le proprietà che vorrei.
    - Per problemi combinatori → **programmazione robusta**: **robustezza assoluta**, **deviazione robusta**, **robustezza relativa**. La complessità dipende dal criterio e da come descrivo l'incertezza (**scenari** o **intervalli**).
    - Esempio guida: il **cammino minimo robusto**.

*Lezioni 23–24 — mar 24/11 e mer 25/11/2026. Fonte principale delle slide: R. Cordone, "Metodi e modelli per le decisioni".*

---

## Il quadro

Ripasso da [processo decisionale](../decisioni/02-processo-decisionale.md): un problema decisionale è \(P=(X,\Omega,F,f,D,\Pi)\).

- **alternativa** \(x\in X\) = quello che **controllo**; **scenario** \(\omega\in\Omega\) = quello che **non controllo**; **configurazione** = coppia \((x,\omega)\), con un **impatto** \(f(x,\omega)\);
- **decisori** (partecipano alla scelta) e **attori** (hanno interessi e possono influire);
- **modelli prescrittivi** (impatti e preferenze → alternativa consigliata: "se le cose vanno così, il meglio è questo") vs **descrittivi/predittivi** (configurazione → impatto: "se faccio questo e succede quello, allora…").

**Tre fattori che complicano le cose**:

1. preferenze complesse (multi-obiettivo, AHP, Electre);
2. **scenari multipli** (incertezza);
3. decisori multipli (teoria dei giochi, decisioni di gruppo).

Qui mi occupo del secondo: **un decisore, un obiettivo, tanti scenari**.

\[
\min_{x\in X} f(x,\omega),\qquad \omega\in\Omega \text{ ignoto quando scelgo}
\]

Gli scenari rappresentano sia fenomeni **esterni** sia gli effetti di una **modellazione incompleta** (disturbi). Esempi: portafoglio azionario, lancio di un prodotto, gare d'appalto, trivellazioni, dimensionamento di server cloud, sistemi di raccomandazione.

| | Cosa so di \(\Omega\) |
|---|---|
| **ignoranza** (incertezza stretta) | solo l'insieme degli scenari |
| **rischio** | anche le **probabilità** \(\pi_\omega\) (o la densità \(\pi(\omega)\)) → [pagina 23](23-rischio.md) |

### Descrivere l'incertezza

- **a scenari**: \(\Omega\) finito, elenco gli scenari uno per uno. Ogni scenario fissa **insieme** tutte le variabili esterne → posso escludere le combinazioni irrealistiche;
- **a intervalli**: \(\Omega\) = prodotto cartesiano di intervalli. Ogni variabile esterna varia **per conto suo** → insieme continuo, che include anche le combinazioni estreme.

**Dominanza forte**: \(x\) domina \(x'\) se è almeno altrettanto buona in **tutti** gli scenari.
Nel caso finito uso la **matrice di valutazione** \(U\) (righe = alternative, colonne = scenari).

---

## Decisioni in condizioni di ignoranza: i criteri di scelta

Trucco: sostituisco \(f(x,\omega)\) con una funzione \(\varphi(x)\) che dipende da \(x\) e da tutto \(\Omega\), ma non dallo scenario che non conosco.

??? example "Matrice di esempio (costi da minimizzare)"
    |  | \(\omega_1\) | \(\omega_2\) | \(\omega_3\) | \(\omega_4\) |
    |---|---|---|---|---|
    | \(x_1\) | 7 | 3 | 5 | 9 |
    | \(x_2\) | 4 | 6 | 6 | 5 |
    | \(x_3\) | 9 | 1 | 2 | 8 |
    | \(x_4\) | 5 | 4 | 7 | 2 |

    I valori di ogni criterio su questa matrice sono nella tabella riassuntiva qui sotto.

| Criterio | Definizione (costi) | Idea |
|---|---|---|
| **caso peggiore** (Wald, pessimismo) | \(\varphi(x)=\max_\omega f(x,\omega)\) | il futuro sceglierà lo scenario peggiore per me |
| **caso ottimo** (ottimismo) | \(\varphi(x)=\min_\omega f(x,\omega)\) | andrà tutto bene |
| **Hurwicz** | \(\varphi(x)=\alpha\max_\omega f+(1-\alpha)\min_\omega f\) | via di mezzo; \(\alpha\in[0,1]\) = **coefficiente di pessimismo** |
| **equiprobabilità** (Laplace) | \(\varphi(x)=\frac{1}{\lvert \Omega\rvert }\sum_\omega f(x,\omega)\) | tutti gli scenari pesano uguale |
| **rammarico** (Savage, *regret*) | \(\rho(x,\omega)=f(x,\omega)-f(x^*(\omega),\omega)\); \(\varphi(x)=\max_\omega\rho(x,\omega)\) | minimizzo il rimpianto massimo rispetto alla scelta giusta "col senno di poi" |
| **eccedenze** (*surplus*) | \(\sigma(x,\omega)=f(\hat x(\omega),\omega)-f(x,\omega)\) con \(\hat x\) alternativa **pessima** in \(\omega\); **massimizzo** \(\min_\omega\sigma\) | massimizzo il guadagno minimo rispetto alla scelta peggiore |

**Risultati sull'esempio**:

| | max (Wald) | min | Hurwicz \(\alpha=0.6\) | Laplace | rammarico max | eccedenza min |
|---|---|---|---|---|---|---|
| \(x_1\) | 9 | 3 | 6.6 | 6.00 | 7 | 0 |
| \(x_2\) | **6** | 4 | 5.2 | 5.25 | **5** | 0 |
| \(x_3\) | 9 | **1** | 5.8 | 5.00 | 6 | 0 |
| \(x_4\) | 7 | 2 | **5.0** | **4.50** | **5** | 0 |
| scelta | \(x_2\) | \(x_3\) | \(x_4\) | \(x_4\) | \(x_2\) o \(x_4\) | tutte uguali |

Come ho fatto i conti:

- **rammarico**: gli ottimi per scenario sono 4, 1, 2, 2; per esempio \(\rho(x_1,\cdot)=(3,2,3,7)\) → max 7;
- **eccedenze**: i pessimi per scenario sono 9, 6, 7, 9; ogni alternativa è la pessima in qualche scenario → eccedenza minima 0 per tutte. Qui il criterio non distingue niente.

!!! tip "Hurwicz: taratura e sensitività"
    **Come scelgo \(\alpha\)**: prendo un'alternativa e chiedo al decisore il suo **equivalente certo** (un costo sicuro, uguale in tutti gli scenari, che per lui vale uguale). Es.: per \(x_3\) (peggiore 9, migliore 1) il decisore dice costo certo 7 → \(9\alpha+1(1-\alpha)=7\Rightarrow\alpha=0.75\).

    **Sensitività**: \(\varphi\) è lineare in \(\alpha\):

    - \(x_3\): \(1+8\alpha\); \(x_4\): \(2+5\alpha\); \(x_2\): \(4+2\alpha\);
    - si incrociano in \(\alpha=1/3\) (\(x_3=x_4\)) e \(\alpha=2/3\) (\(x_4=x_2\)).

    Quindi \(\alpha\in[0,1/3]\) → \(x_3\) (come l'ottimismo); \([1/3,2/3]\) → \(x_4\); \([2/3,1]\) → \(x_2\) (come il pessimismo).

--8<-- "fig/hurwicz.svg"

### Esercizio classico: installare o no un dispositivo di sicurezza?

*(stessa struttura dell'esercizio lasciato da completare nelle slide, numeri miei)* Un'azienda può installare su un prodotto un dispositivo che costa \(K=2000\) €.

- \(x_1\) = **installo**: pago \(K\) in ogni caso;
- \(x_2\) = **non installo**: se non succede niente non pago nulla; se c'è un incidente pago il danno \(C\) **più** l'installazione \(K\).

| costi | \(\omega_1\): nessun incidente | \(\omega_2\): incidente |
|---|---|---|
| \(x_1\) installo | \(K\) | \(K\) |
| \(x_2\) non installo | 0 | \(K+C\) |

??? success "Soluzione con tutti i criteri"
    - **Pessimismo (Wald)**: \(\max\) = \(K\) contro \(K+C\) → **installo**, per qualunque \(C>0\).
    - **Ottimismo**: \(\min\) = \(K\) contro 0 → **non installo**.
    - **Hurwicz**: \(\varphi(x_1)=K\), \(\varphi(x_2)=\alpha(K+C)\). Installo se

        \[
        \alpha(K+C)>K\iff C>K\,\frac{1-\alpha}{\alpha}
        \]

        Con \(K=2000\): se \(\alpha=0{,}5\) la soglia è \(C=2000\); se \(\alpha=0{,}2\) sale a 8000; se \(\alpha=0{,}8\) scende a 500.
    - **Laplace**: \(\varphi(x_2)=(K+C)/2\) → installo se \(C>K\) (è Hurwicz con \(\alpha=1/2\), perché gli scenari sono due).
    - **Rammarico (Savage)**: ottimi per scenario 0 e \(K\). Rammarico di \(x_1\): \((K,0)\) → \(K\); di \(x_2\): \((0,C)\) → \(C\). Installo se \(C>K\).

    **Sensitività**: la soglia \(K(1-\alpha)/\alpha\) cresce **più che linearmente** quando \(\alpha\) si avvicina a 0. Chi ama il rischio (\(\alpha\) basso) non installa nemmeno se il danno possibile è grande; chi è prudente (\(\alpha\) alto) installa anche se il danno è piccolo. (Nelle slide, nel commento finale, le etichette delle due alternative risultano scambiate: basta rifare il conto per accorgersene.)

### Difetti formali: proprietà desiderabili di un criterio

Cosa vorrei da un buon criterio:

1. **ordinamento debole** delle alternative;
2. **indipendenza dall'etichettatura** (se rinumero alternative o scenari non cambia nulla);
3. **invarianza di scala** (cambiare unità di misura o lo zero non cambia la classifica);
4. **conservazione della dominanza forte**;
5. **indipendenza dalle alternative irrilevanti** (aggiungere o togliere un'alternativa non cambia l'ordine delle altre; se succede è un *rank reversal*, tipico del rammarico);
6. **indipendenza dalla duplicazione di scenari** (Laplace la viola);
7. **indipendenza dalla variazione uniforme di uno scenario** (Wald, ottimismo e Hurwicz la violano).

Da ricordare: **nessun criterio le ha tutte** → la scelta dipende dall'atteggiamento del decisore.

---

## Programmazione robusta

Problema: se \(X\) e \(\Omega\) sono infiniti o **combinatori** (enormi), non posso scorrere tutte le alternative e tutti gli scenari. Anche solo calcolare il criterio per una \(x\) può voler dire risolvere un problema di ottimizzazione (il caso peggiore chiede \(\max_\omega f(x,\omega)\); il rammarico tre ottimizzazioni una dentro l'altra).

- I criteri **ottimisti** li lascio perdere: i sistemi tecnologici vogliono **garanzie**, non fortuna. **Laplace** richiederebbe medie su insiemi esponenziali o infiniti.
- I tre criteri usati:
    1. **robustezza assoluta** = caso peggiore: \(\min_x\max_\omega f(x,\omega)\);
    2. **deviazione robusta** = rammarico: \(\min_x\max_\omega\,[f(x,\omega)-f^*(\omega)]\) → quanto migliorerei, in assoluto, se sparisse l'incertezza;
    3. **robustezza relativa**: \(\min_x\max_\omega\,\dfrac{f(x,\omega)-f^*(\omega)}{f^*(\omega)}\) → lo stesso, ma in **percentuale**.

### Risultati di complessità (in generale)

1. la **controparte robusta** è spesso **più difficile** del problema di partenza (NP-hard invece che polinomiale);
2. deviazione robusta e robustezza relativa sono più difficili della robustezza assoluta (mi serve l'ottimo di ogni scenario);
3. la descrizione **a scenari** è più difficile di quella **a intervalli**: non tutte le combinazioni sono scenari, e ogni soluzione ha il **suo** scenario peggiore (a intervalli spesso è lo stesso per tutte).

---

## Esempio guida: il cammino minimo robusto

Grafo con nodi \(s,1,2,t\) e archi \(s1, s2, 12, 21, 1t, 2t\). Quattro cammini possibili: s-1-t, s-2-t, s-1-2-t, s-2-1-t.

--8<-- "fig/grafo-robusto.svg"

=== "A scenari"
    Tre scenari; ognuno fissa **insieme** tutti i costi:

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

    Ottimi per scenario: 8, 12, 13. **Robustezza assoluta** e **deviazione robusta** scelgono **s-1-t**; la **robustezza relativa** sceglie **s-2-t** → occhio, il criterio può cambiare la decisione.

    **Perché è difficile**: non basta fissare uno scenario e lanciare Dijkstra. Lo scenario peggiore cambia da cammino a cammino; e mettere ogni arco al suo massimo crea uno scenario che non esiste.

    !!! danger "Teorema (Yu e Yang, 1998)"
        Il cammino minimo robusto a scenari è **NP-hard già con 2 scenari**, sia per la robustezza assoluta sia per la deviazione robusta.

        Idea della prova (riduzione da **Partition**): costruisco una catena di nodi con due archi paralleli tra \(v_{i-1}\) e \(v_i\), di costi \((a_i,0)\) e \((0,a_i)\) nei due scenari. Un cammino che prende archi "alti" di somma \(A\) costa \(A\) in \(\omega_1\) e \(S-A\) in \(\omega_2\) → caso peggiore \(\max(A,S-A)\ge S/2\), con l'uguale **se e solo se** Partition ha soluzione.
        Con \(K\) fisso esiste un algoritmo pseudo-polinomiale.

    **Algoritmo dei costi medi**: costo di ogni arco = media sui \(K\) scenari, poi un solo cammino minimo \(x_A\).

    **Teorema**: \(\max_\omega f(x_A,\omega)\le K\cdot\max_\omega f(x^*,\omega)\).
    Dim.: \(\max_k f_k(x_A)\le\sum_k f_k(x_A)\le\sum_k f_k(x^*)\le K\max_k f_k(x^*)\)
    (1° passo: il massimo non supera la somma; 2°: \(x_A\) minimizza la somma; 3°: la somma non supera \(K\) volte il massimo).
    Vale anche per la deviazione robusta (Aissi, Bazgan, Vanderpooten 2009).
    Nell'esempio i costi medi dei cammini sono 14, 15.7, 17.7, 17 → \(x_A\) = s-1-t, che è proprio l'ottimo robusto.

=== "A intervalli"
    Ogni costo varia **per conto suo** in \([l_{ij},\varphi_{ij}]\) (qui: minimo e massimo dei valori di prima): s→1 [4, 12], s→2 [5, 9], 1→2 [1, 2], 2→1 [3, 4], 1→t [3, 10], 2→t [3, 14].

    **Robustezza assoluta → polinomiale**. Per **ogni** cammino lo scenario peggiore è lo stesso, \(\omega^\dagger\) = tutti i costi al **massimo** (\(f\) cresce con ogni \(c_{ij}\)) → basta **un Dijkstra con i costi \(\varphi\)**.
    Cammini: s-1-t 22, s-2-t 23, s-1-2-t 28, s-2-1-t 23 → **s-1-t** (22).
    Occhio: a scenari il suo caso peggiore era 15, qui 22, perché ora s→1 e 1→t possono essere al massimo **insieme**.

    **Deviazione robusta**. Lo scenario peggiore di un cammino \(x\) è \(\omega_x\) = **archi di \(x\) al massimo, tutti gli altri al minimo** (gli archi in comune si cancellano nel confronto).
    Perché: \(R(x)=\max_\omega\max_y[f(x,\omega)-f(y,\omega)]\). Fissato \(y\), \(f(x)-f(y)=\sum_{x\setminus y}c-\sum_{y\setminus x}c\), che è massima con \(\varphi\) su \(x\setminus y\) e \(l\) su \(y\setminus x\). \(\omega_x\) fa questo per tutti gli \(y\) insieme.
    Quindi \(R(x)=\varphi(x)-\) (cammino minimo in \(\omega_x\)):

    - **valutare** un cammino è facile;
    - **trovare** quello con rammarico minimo è **NP-hard**, anche su grafi aciclici (Zieliński 2004).

    | cammino | \(\varphi(x)\) | cammino minimo in \(\omega_x\) | \(R(x)\) |
    |---|---|---|---|
    | s-1-t | 22 | s-2-t: 5+3 = 8 | **14** |
    | s-2-t | 23 | s-1-t: 4+3 = 7 | 16 |
    | s-1-2-t | 28 | s-2-1-t: 5+3+3 = 11 | 17 |
    | s-2-1-t | 23 | s-1-2-t: 4+1+3 = 8 | 15 |

    **Algoritmo del punto medio**: costi \((l+\varphi)/2\), un cammino minimo \(x_M\).
    **Teorema** (Kasperski e Zieliński 2006): \(R(x_M)\le 2R(x^*)\).
    ??? note "Dimostrazione del fattore 2"
        Siano \(A=x_M\setminus x^*\) e \(B=x^*\setminus x_M\) (gli archi che i due cammini non condividono).

        1. \(x_M\) è minimo con i costi medi, quindi \(\varphi(A)+l(A)\le\varphi(B)+l(B)\), cioè \(\varphi(A)-l(B)\le\varphi(B)-l(A)\).
        2. Il secondo membro è \(f(x^*)-f(x_M)\) nello scenario peggiore per \(x^*\) → vale al più \(R(x^*)\).
        3. In \(\omega_{x_M}\), per ogni cammino \(y\): \(f(x_M)-f(y)=[f(x_M)-f(x^*)]+[f(x^*)-f(y)]\le R(x^*)+R(x^*)\).

        Quindi \(R(x_M)\le2R(x^*)\).

    Nell'esempio s-1-t vale 14.5 (il minimo) → \(x_M\) = s-1-t, che è anche l'ottimo.

    **Robustezza relativa** a intervalli: \(\omega_x\) non basta più (gli archi comuni restano al denominatore e vanno messi al minimo); NP-hard (Averbakh 2005).

    **Budget di incertezza** (Bertsimas e Sim 2003) = un modo per dosare il pessimismo:

    - ogni costo vale \(l_{ij}\) e può salire di \(d_{ij}=\varphi_{ij}-l_{ij}\), ma **al più \(\Gamma\) archi** del cammino peggiorano insieme;
    - caso peggiore = costi \(l\) + le \(\Gamma\) deviazioni più grandi;
    - \(\Gamma=0\): cammino minimo classico; \(\Gamma\) = numero di archi: robustezza assoluta;
    - si risolve con al più \(|A|+1\) cammini minimi → **polinomiale**.

    Nell'esempio il caso peggiore di s-1-t vale 7, 15, 22 per \(\Gamma=0,1,2\).

### Riepilogo complessità del cammino minimo robusto

| Incertezza | Robustezza assoluta | Deviazione robusta |
|---|---|---|
| **scenari** (K, costi legati) | NP-hard (costi medi: fattore K) | NP-hard (costi medi: fattore K) |
| **intervalli** | **polinomiale** (Dijkstra con \(\varphi\)) | NP-hard (punto medio: fattore 2) |
| **intervalli + budget \(\Gamma\)** | **polinomiale** (\(\lvert A\rvert +1\) cammini minimi) | – |

Con le probabilità (valore atteso) invece basta un cammino minimo con i costi attesi \(E[c_{ij}]\), grazie alla linearità del valore atteso.

---

## Verifica

??? exam "Differenza tra decisioni in condizioni di ignoranza e di rischio."
    In tutte e due l'impatto dipende da uno scenario che non controllo e non conosco quando scelgo. Nell'ignoranza conosco solo l'insieme degli scenari; nel rischio anche le loro probabilità.

??? exam "Elenca e descrivi i criteri di scelta in condizioni di ignoranza; applicali a una matrice."
    Caso peggiore (min del max), caso ottimo (min del min), Hurwicz (via di mezzo con coefficiente di pessimismo α), Laplace (media), rammarico di Savage (min del rammarico massimo rispetto all'ottimo di ogni scenario), eccedenze (max del guadagno minimo rispetto alla pessima). Vedi la tabella dell'esempio.

??? exam "Come si tara il coefficiente di Hurwicz? Che cos'è l'analisi di sensitività?"
    Con l'equivalente certo: chiedo al decisore quale costo sicuro gli è indifferente rispetto a un'alternativa e risolvo α·max + (1−α)·min = valore. Sensitività: guardo le rette φ(x) al variare di α e trovo gli intervalli di α in cui ogni alternativa è la migliore.

??? exam "Quali proprietà dovrebbe avere un criterio di scelta? Fai esempi di violazioni."
    Ordinamento debole, indipendenza dall'etichettatura, invarianza di scala, conservazione della dominanza, indipendenza dalle alternative irrilevanti (il rammarico la viola: rank reversal), dalla duplicazione degli scenari (Laplace la viola), dalla variazione uniforme di uno scenario (Wald, ottimismo e Hurwicz la violano).

??? exam "Che cos'è la programmazione robusta? Definisci i tre criteri."
    È il modo di trattare l'incertezza nei problemi con moltissime soluzioni. Robustezza assoluta: minimizzo il costo nel caso peggiore. Deviazione robusta: minimizzo il massimo rammarico f(x,ω) − f*(ω). Robustezza relativa: minimizzo il massimo rammarico relativo (f(x,ω) − f*(ω))/f*(ω).

??? exam "Discuti la complessità del cammino minimo robusto a scenari e a intervalli."
    A scenari: NP-hard già con 2 scenari (riduzione da Partition), sia per la robustezza assoluta sia per la deviazione robusta; i costi medi garantiscono un fattore K. A intervalli: robustezza assoluta polinomiale (tutti i costi al massimo, un Dijkstra); deviazione robusta NP-hard, ma ogni cammino si valuta con un cammino minimo nello scenario ω_x e il punto medio garantisce un fattore 2; con il budget Γ resta polinomiale.

??? exam "Dimostra che l'algoritmo dei costi medi è un'approssimazione di fattore K."
    max_k f_k(x_A) ≤ Σ_k f_k(x_A) ≤ Σ_k f_k(x*) ≤ K · max_k f_k(x*): il massimo non supera la somma (costi non negativi), x_A minimizza la somma dei costi sugli scenari, la somma non supera K volte il massimo.
