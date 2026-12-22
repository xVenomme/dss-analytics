# 15 · Simulated Annealing

!!! abstract "In breve"
    - **Simulated Annealing** (SA) = **algoritmo a soglia con soglia probabilistica**: una mossa che migliora la accetto sempre; una che peggiora di \(\Delta>0\) la accetto con probabilità \(e^{-\Delta/\theta}\).
    - La **temperatura** \(\theta\) parte alta (esploro tanto) e la **abbasso** piano piano (alla fine è una ricerca locale).
    - Nasce dall'analogia con la **ricottura** dei metalli e dalla simulazione di **Metropolis** (1953); portato all'ottimizzazione combinatoria da **Kirkpatrick, Gelatt e Vecchi** (1983).
    - Ingredienti: vicinato, funzione costo, **schema di raffreddamento** (\(\theta_0\), \(\alpha\), \(L\), arresto).
    - Converge all'ottimo solo con raffreddamento **logaritmico** (troppo lento) → in pratica è un'euristica.

*Lezioni 16–17 — mar 27/10 e mer 28/10/2026*

---

## Algoritmi a soglia

Schema generale: accetto il vicino \(y\) se non peggiora "troppo", cioè se il peggioramento sta sotto una soglia \(t_k\).

```text
Algoritmo a soglia
  trova una soluzione euristica x; k := 0; fissa una soglia t0
  repeat
    genera y in N(x)
    if f(y) − f(x) < t_k then x := y
    k := k + 1; aggiorna t_k
  until criterio di arresto
```

Cambiando la regola per \(t_k\) ottengo metodi diversi:

| Regola per \(t_k\) | Cosa succede |
|---|---|
| \(t_k = 0\) | **ricerca locale** (accetto solo mosse che migliorano) |
| **Threshold accepting**: \(t_0>0\), \(t_k\ge t_{k+1}\), \(t_k\to 0\) | all'inizio accetto anche grossi peggioramenti, poi sempre meno (Dueck e Scheuer, 1990) |
| **Simulated annealing** | soglia **probabilistica** |

---

## L'analogia fisica

**Annealing** (ricottura) = fondo un solido e poi lo riporto allo stato cristallino **abbassando la temperatura lentamente**.

- Ad alta temperatura gli atomi sono disordinati (energia alta).
- Se raffreddo troppo in fretta il reticolo si blocca con dei **difetti** (stato metastabile = per noi, un minimo locale).

All'equilibrio termico alla temperatura \(T\), la probabilità di trovare il sistema nello stato \(s\) segue la **distribuzione di Boltzmann** (\(k\) = costante di Boltzmann, la somma è su tutti gli stati \(w\)):

\[
\pi_T(s)=\frac{e^{-E(s)/kT}}{\sum_{w} e^{-E(w)/kT}}
\]

**Metropolis (1953)**: per simulare un sistema all'equilibrio perturbo lo stato \(q\) e ottengo \(r\):

- se \(E(r)\le E(q)\) → accetto;
- se \(E(r)>E(q)\) → accetto con probabilità \(e^{-(E(r)-E(q))/kT}\) (= rapporto tra le probabilità di Boltzmann dei due stati).

In pratica: c'è sempre una probabilità non nulla di **scavalcare le barriere di energia** che separano un minimo locale da quello globale.

| Termodinamica | Ottimizzazione |
|---|---|
| configurazione di particelle | soluzione (valori delle variabili) |
| energia \(E\) | funzione obiettivo \(f\) |
| perturbazione di una particella | mossa nel vicinato |
| temperatura \(T\) | parametro di controllo \(\theta\) |
| stato cristallino (energia minima) | soluzione ottima |

!!! warning "Equilibrio a ogni temperatura"
    Per arrivare a stati di bassa energia non basta abbassare la temperatura: a **ogni temperatura** devo aspettare abbastanza da raggiungere l'**equilibrio termico**. Per questo faccio \(L\) iterazioni di Metropolis a \(\theta\) costante prima di raffreddare.

---

## L'algoritmo

```text
Simulated Annealing
  inizializza θ (alta) e x
  while not (condizione di uscita) do
    for i := 1 to L do                      # Metropolis a θ fissa
      genera y in N(x)  (a caso)
      if f(y) < f(x) then x := y
      else if exp(−(f(y) − f(x))/θ) > random(0,1) then x := y
      aggiorna la migliore soluzione x*
    end for
    riduci θ                                  # schema di raffreddamento
    (a volte) aumenta L
  end while
  restituisci x*
```

Due fasi: dentro il `for` lavoro a temperatura fissa; fuori dal `for` passo alla temperatura successiva.

### Quanto si accetta? \(p = e^{-\Delta/\theta}\)

| \(\Delta\) | \(\theta=10\) | \(\theta=1\) | \(\theta=0.1\) |
|---|---|---|---|
| 1 | 0.90 | 0.37 | ≈ 0 |
| 5 | 0.61 | 0.007 | ≈ 0 |

--8<-- "fig/sa-curva.svg"

Come leggere la tabella:

- \(\theta\) **alta** → accetto anche grossi peggioramenti: **esploro** (quasi una passeggiata a caso);
- \(\theta\) **bassa** → quasi nessun peggioramento: è una **ricerca locale**;
- a parità di \(\theta\), i peggioramenti piccoli passano più spesso di quelli grandi.

---

## Schema di raffreddamento (*cooling schedule*)

=== "Statico (il più usato)"
    1. **\(\theta_0\)** abbastanza alta: per esempio la **massima differenza** di \(f\) tra due soluzioni vicine (oppure tale da accettare all'inizio una certa % di mosse peggiorative);
    2. **raffreddamento geometrico** \(\theta:=\alpha\,\theta\) con \(\alpha<1\), di solito \(\alpha\in[0.8,\,0.99]\);
    3. **arresto** a una \(\theta_{min}\) piccola, legata alla **minima** differenza di \(f\) tra soluzioni vicine (oppure: nessun miglioramento per diverse temperature);
    4. **\(L\)** iterazioni a ogni temperatura, legato alla **dimensione del vicinato** (a volte \(L:=\beta L\) con \(\beta\in[1,2]\)).

=== "Dinamico (adattivo)"
    I parametri si adattano a quello che vedo durante la ricerca:

    - **riduzione adattiva**: raffreddo in fretta quando il costo varia poco, piano quando varia molto (es. \(\theta:=\theta\, e^{-\lambda\theta/\sigma}\), con \(\sigma\) = deviazione standard del costo a quella temperatura — Huang et al. 1986);
    - **\(L\) adattivo**: resto alla stessa temperatura finché non ho accettato un certo numero di mosse (con un tetto ai tentativi);
    - **tasso di accettazione obiettivo**: regolo \(\theta\) per tenere costante la frazione di mosse accettate (circa 44%, Lam e Delosme 1988);
    - **riscaldamento** (*reheating*): se la ricerca ristagna rialzo \(\theta\) e riparto dalla migliore soluzione.

---

## Convergenza

- A \(\theta\) fissa il SA è una **catena di Markov**: per \(L\to\infty\) visita le soluzioni con la distribuzione di Boltzmann, \(\pi_\theta(s)\propto e^{-f(s)/\theta}\).
- Per \(\theta\to 0\) questa distribuzione si **concentra sugli ottimi globali**.
- Abbassando \(\theta\) a ogni passo, la probabilità di finire in un ottimo globale tende a 1 **se e solo se** il raffreddamento è **logaritmico**:

    \[
    \theta_k = \frac{c}{\log(k+1)},\qquad c\ge d^*
    \]

    dove \(d^*\) = profondità del più profondo minimo locale non globale (Geman e Geman 1984; Hajek 1988).

!!! note "In pratica"
    Il raffreddamento logaritmico è **troppo lento** (in generale servono più iterazioni dell'enumerazione completa). Con quello geometrico la garanzia sparisce → il SA è un'**euristica**.

---

## Applicazioni

### Partizione uniforme di grafi (Johnson, Aragon, McGeoch, Schevon, 1989)

- Ammetto anche partizioni \((A,B)\) **sbilanciate**; vicino = sposto **un vertice** dall'altra parte.
- Funzione **penalizzata** = peso del taglio + penalità di sbilanciamento:

    \[
    \text{cost}(A,B) = w(\delta(A)) + \beta\,(|A|-|B|)^2
    \]

- Parametri usati:
    - \(\theta_0\) tale da accettare il **40%** delle mosse peggiorative;
    - \(L=16n\) (\(n\) = numero di vertici = dimensione del vicinato);
    - \(\alpha=0.95\), \(\beta=0.05\);
    - "congelato" (stop) quando per 5 temperature di fila accetto meno del 2% delle mosse senza migliorare il best.

### TSP

- vicino \(T'\) = mossa **2-opt o 3-opt a caso**; \(\Delta = c(T')-c(T)\);
- \(\theta := \alpha\theta\) con \(\alpha\) molto vicino a 1; \(L:=\beta L\), \(\beta\in[1,2]\);
- stop: il ciclo non cambia per diversi valori di \(\theta\);
- implementazione semplicissima; quello che conta è il **tuning** dei parametri.

??? example "Esempio: il SA esce da un ottimo locale del 2-opt"
    Uso la stessa istanza della [Tabu Search](14-tabu-search.md#tabu-search-per-il-tsp) (ottimo = 24). Parto da \(x_0\) = **A–C–D–B–E–F**, \(f=25\), ottimo locale per il 2-opt. \(\theta_0=4\), \(\alpha=0.8\), \(L=2\). I numeri casuali \(r\) sono di esempio.

    | it | \(\theta\) | mossa 2-opt (archi tolti) | nuovo giro | \(\Delta\) | \(p=e^{-\Delta/\theta}\) | \(r\) | esito |
    |---|---|---|---|---|---|---|---|
    | 1 | 4 | (A,C), (D,B) | A–D–C–B–E–F = 29 | +4 | 0.37 | 0.21 | **accettata** (peggiora!) |
    | 2 | 4 | (D,C), (B,E) | A–D–B–C–E–F = 24 | −5 | – | – | accettata → \(x^*=24\) **ottimo** |
    | 3 | 3.2 | (C,E), (F,A) | A–D–B–C–F–E = 26 | +2 | 0.54 | 0.80 | rifiutata |
    | 4 | 3.2 | (A,D), (B,C) | A–B–D–C–E–F = 25 | +1 | 0.73 | 0.40 | accettata |

    All'iterazione 1 il SA accetta un peggioramento di 4 ed **esce dal minimo locale**; la ricerca locale pura si sarebbe fermata a 25. La migliore \(x^*\) me la tengo sempre da parte.

---

## Vantaggi e limiti

| Vantaggi | Limiti |
|---|---|
| semplice: bastano vicinato, costo e schema di raffreddamento | **sensibile al tuning** (\(\theta_0,\alpha,L\), arresto) |
| esce dai minimi locali | **lento**: tante iterazioni per ogni temperatura |
| generale: va bene per qualunque problema con un vicinato | garanzia di ottimalità **solo teorica** |
| garanzia teorica di convergenza (raffreddamento logaritmico) | **nessuna memoria**: può tornare su soluzioni già viste (a differenza della TS) |

**Estensione**: il [Quantum Annealing](17-quantum-annealing.md) sostituisce le fluttuazioni termiche con quelle quantistiche (tunneling).

---

## Verifica

??? exam "Descrivi il Simulated Annealing e la sua regola di accettazione."
    Scelgo un vicino a caso: se migliora lo accetto, se peggiora di Δ lo accetto con probabilità e^(−Δ/θ). La temperatura θ parte alta e la riduco (θ := αθ) dopo L iterazioni a temperatura costante; mi tengo da parte la migliore soluzione trovata. Viene dall'algoritmo di Metropolis e dall'analogia con la ricottura dei metalli.

??? exam "Che ruolo ha la temperatura? Cosa succede se è troppo alta o troppo bassa?"
    Decide quanto sono disposto ad accettare peggioramenti. Troppo alta: passeggiata a caso, non converge. Troppo bassa (o raffreddamento troppo veloce): si comporta come la ricerca locale e resta bloccato in un minimo locale, come un metallo raffreddato troppo in fretta.

??? exam "Quali sono i parametri dello schema di raffreddamento e come si scelgono?"
    θ0 (alta, es. massima differenza di costo tra vicini), α (0.8–0.99), L (legato alla dimensione del vicinato), criterio di arresto (θ minima o nessun miglioramento per più temperature). Esistono anche schemi dinamici: riduzione adattiva, L adattivo, tasso di accettazione obiettivo, reheating.

??? exam "Il SA converge all'ottimo?"
    Solo in teoria: con raffreddamento logaritmico θk = c/log(k+1), con c ≥ profondità del più profondo minimo locale non globale, la probabilità di finire in un ottimo globale tende a 1. Ma è troppo lento; con il raffreddamento geometrico usato in pratica la garanzia si perde.

??? exam "Differenze tra Simulated Annealing e Tabu Search."
    SA: vicino scelto a caso, accettazione probabilistica, nessuna memoria, pochi parametri ma tante iterazioni. TS: guarda tutto (o parte del) vicinato e prende il migliore non tabu, è deterministica, usa la memoria (tabu list, frequenze) per non ciclare e per guidare intensificazione e diversificazione.

??? exam "Che cos'è il threshold accepting?"
    Un algoritmo a soglia deterministico: accetto y se f(y) − f(x) < t_k, con la soglia t_k che scende fino a 0. Il SA è la versione con soglia probabilistica.
