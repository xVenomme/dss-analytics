# TSP in AMPL e generazione dinamica dei vincoli

!!! abstract "In breve"
    I vincoli di eliminazione dei sottocicli del TSP sono **esponenziali** (circa \(2^n\)): non si scrivono tutti. Si risolve il problema **senza** di essi, si cerca un **sottociclo** nella soluzione, si aggiunge **solo il vincolo che lo elimina** e si risolve di nuovo, fino a ottenere un unico ciclo hamiltoniano, che è **ottimo**. È un caso della **generazione di vincoli**: *master* rilassato → *separazione* (trovo un vincolo violato?) → *aggiungo* → ripeto. In AMPL i vincoli si aggiungono **cambiando i dati** (un insieme che cresce) dentro un ciclo `repeat`.

*Laboratorio — AMPL dinamico e TSP*

---

## La formulazione

Grafo completo \(G=(V,A)\), distanze \(d_{ij}\), variabili \(x_{ij}=1\) se l'arco \((i,j)\) è nel ciclo.

\[
\min\sum_{i\ne j} d_{ij}x_{ij}\quad\text{s.t.}\quad
\sum_{j\ne i}x_{ij}=1\ \ \forall i,\qquad
\sum_{i\ne j}x_{ij}=1\ \ \forall j,\qquad
\sum_{i\in S}\sum_{j\notin S}x_{ij}\ge 1\ \ \forall S\subset V,\ S\ne\emptyset,\qquad x_{ij}\in\{0,1\}
\]

- I primi due gruppi impongono un arco uscente e uno entrante per nodo (**assegnamento**). Da soli ammettono soluzioni fatte di **più cicli disgiunti**.
- I **vincoli di taglio** (*subtour elimination constraints*, SEC) chiedono che da ogni sottoinsieme proprio \(S\) esca almeno un arco: i sottocicli diventano impossibili.
- Forma equivalente: \(\sum_{i,j\in S,\ i\ne j}x_{ij}\le |S|-1\) (dentro \(S\) non si chiude un ciclo).

Teoria del TSP e altre formulazioni: [Teoria · TSP](../teoria/complessita/10-tsp.md).

## L'algoritmo

1. Togli tutti i SEC e risolvi il problema rilassato (un assegnamento).
2. Se la soluzione è un **unico ciclo**, STOP: è ottima.
3. Altrimenti individua un sottociclo \(S\) (o più di uno).
4. Aggiungi il SEC di \(S\) e torna al punto 1.

## Il modello AMPL

```ampl
# tsp.mod
param n integer > 2;
set V := 1..n;
param d {V, V} >= 0;

param nS integer >= 0 default 0;              # quanti tagli ho aggiunto
set S {1..nS} within V default {};            # i sottoinsiemi dei tagli

var x {i in V, j in V: i <> j} binary;

minimize Lunghezza: sum {i in V, j in V: i <> j} d[i,j] * x[i,j];

s.t. Esce  {i in V}: sum {j in V: j <> i} x[i,j] = 1;
s.t. Entra {j in V}: sum {i in V: i <> j} x[i,j] = 1;
s.t. SEC {k in 1..nS}: sum {i in S[k], j in V diff S[k]} x[i,j] >= 1;
```

All'inizio `nS = 0` e i SEC non esistono. Ogni `let nS := nS + 1; let S[nS] := {...};` crea un vincolo nuovo al `solve` successivo.

**Dati.** Si possono scrivere a mano oppure generare casualmente. Con il generatore si crea una triangolare inferiore e poi la si **simmetrizza**:

```ampl
option randseed 10;                                    # seme fisso: istanza riproducibile
for {i in V, j in V} {
  if i > j then let d[i,j] := round(Uniform(1, 100)); else let d[i,j] := 0;
}
for {i in V, j in V: i > j} let d[j,i] := d[i,j];      # rende simmetrica la matrice
```

`randseed 0` usa un seme casuale, diverso a ogni esecuzione. Reimpostare l'opzione fa ripartire la sequenza.

## Lo script dinamico (versione mia)

```ampl
# tsp.run
reset;
model tsp.mod;
data tsp.dat;
option solver highs;

param succ {V} integer >= 0;
param cur;
set T within V default {};
param fine binary default 0;
param it default 0;

repeat while fine = 0 and it < 100 {            # limite di sicurezza sulle iterazioni
  let it := it + 1;
  solve;
  if solve_result <> "solved" then break;       # mai leggere x dopo un solve fallito

  # separazione: successore di ogni nodo (round contro i 0.9999999)
  for {i in V} let succ[i] := round(sum {j in V: j <> i} j * x[i,j]);

  # seguo i successori partendo dal nodo 1
  let T := {};
  let cur := 1;
  repeat {
    let T := T union {cur};
    let cur := succ[cur];
  } until cur = 1;

  printf "iter %d: lunghezza %g, ciclo da 1 con %d nodi\n", it, Lunghezza, card(T);

  if card(T) = n then let fine := 1;            # ciclo hamiltoniano: ottimo
  else {
    let nS := nS + 1;                           # aggiungo il SEC di T
    let S[nS] := T;
  }
}
display Lunghezza;
display {i in V, j in V: i <> j and x[i,j] > 0.5};
```

### Traccia su un'istanza a 6 città

Uso la stessa istanza di [Tabu Search](../teoria/euristiche/14-tabu-search.md) (città A–F = nodi 1–6, distanze simmetriche):

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **A** | – | 9 | 6 | 8 | 7 | 6 |
| **B** | 9 | – | 3 | 1 | 7 | 8 |
| **C** | 6 | 3 | – | 3 | 4 | 5 |
| **D** | 8 | 1 | 3 | – | 7 | 8 |
| **E** | 7 | 7 | 4 | 7 | – | 2 |
| **F** | 6 | 8 | 5 | 8 | 2 | – |

| Iter. | Lunghezza | Cicli nella soluzione | Taglio aggiunto (ciclo che contiene A) |
|---|---|---|---|
| 1 | 18 | A-C, B-D, E-F | \(S=\{A,C\}\) |
| 2 | 20 | A-C-E-F, B-D | \(S=\{A,C,E,F\}\) |
| 3 | 22 | A-F-E, B-D-C | \(S=\{A,E,F\}\) |
| 4 | 22 | A-C-B-D, E-F | \(S=\{A,B,C,D\}\) |
| 5 | **24** | **A-F-E-C-B-D-A** | nessuno: ciclo unico → **ottimo** |

Il ciclo A-F-E-C-B-D-A è lo stesso A-D-B-C-E-F-A trovato con la Tabu Search, percorso al contrario: ora però **l'ottimalità è dimostrata**. Si notano tre cose:

- il valore **non scende mai** (18 → 20 → 22 → 22 → 24): ogni iterazione aggiunge un vincolo;
- a ogni passo compaiono sottocicli **nuovi**, perché il solver "aggira" i tagli già messi;
- con un solver diverso, a parità di ottimo, la sequenza di sottocicli può cambiare.

!!! tip "Variante più veloce"
    Invece del solo ciclo che contiene il nodo 1, si aggiungono **tutti** i sottocicli trovati (all'iterazione 1: {A,C}, {B,D}, {E,F}). Le iterazioni sono di solito meno, ma il master cresce più in fretta.

---

## Generazione di vincoli: lo schema generale

Serve quando un modello ha una famiglia \(F\) di vincoli **enorme**, di cui all'ottimo pochissimi sono attivi:

| Problema | Famiglia "troppo grande" |
|---|---|
| TSP | un SEC per ogni sottoinsieme \(S\subset V\) (≈ \(2^n\)) |
| Vehicle routing | un vincolo di capacità per ogni sottoinsieme di clienti |
| Decomposizione di Benders | un taglio per ogni vertice o raggio del poliedro duale del sottoproblema |
| Cerchio approssimato da rette | una tangente per ogni angolo (360 con passo 1°) |

```mermaid
flowchart LR
  M["1 · Master<br/>risolvi con F' ⊆ F<br/>→ x*"] --> Sep{"2 · Separazione<br/>x* viola un vincolo di F?"}
  Sep -- "no" --> Stop["STOP<br/>x* ottima per il problema completo"]
  Sep -- "sì" --> Add["3 · Aggiungi<br/>il vincolo violato a F'"]
  Add --> M
```

**Perché funziona (problema di minimo).**

1. Il master contiene solo una parte dei vincoli, quindi è un **rilassamento**: il suo ottimo \(z_k\) è un **limite inferiore**, \(z_k\le z^*\).
2. Ogni vincolo aggiunto restringe il master: \(z_1\le z_2\le\dots\le z^*\).
3. Se \(x^*\) rispetta **tutti** i vincoli di \(F\), è ammissibile per il problema completo, quindi vale almeno \(z^*\). Dal punto 1 vale anche al più \(z^*\): quindi è **ottima**.
4. **Termina**: un vincolo aggiunto non può essere violato di nuovo e \(F\) è finita, quindi bastano al più \(|F|\) iterazioni (in pratica pochissime).

**Scelte di implementazione.**

| Scelta | Base | Alternativa | Effetto dell'alternativa |
|---|---|---|---|
| Quanti vincoli per iterazione | uno, il più violato | tutti quelli trovati | meno iterazioni, master più grande |
| Su quali soluzioni separare | soluzioni **intere**: ogni iterazione è un MILP completo | soluzioni **frazionarie** del rilassamento LP | tagli trovati prima e a minor costo: è la base del **branch-and-cut** |
| Dove gira il ciclo | fuori dal solver (script AMPL con `repeat`) | dentro il solver (*lazy constraints*, callback di Gurobi, CPLEX, SCIP) | un solo albero di branch-and-bound invece di uno per iterazione |
| Vincoli aggiunti | si tengono tutti | si eliminano quelli inattivi da tempo | master più piccolo, ma un vincolo tolto può tornare violato |

### Due schemi AMPL

=== "A · Vincoli numerati, se ne attivano alcuni"

    Tutti i vincoli hanno dati noti, ma sono troppi. Un insieme `ATTIVI` dice quali stanno nel master.

    ```ampl
    param K;
    set TUTTI := 1..K;
    set ATTIVI within TUTTI default {};
    s.t. V {k in ATTIVI}: sum {j in J} a[k,j] * x[j] <= b[k];
    # nel ciclo:  let ATTIVI := ATTIVI union {kstar};
    ```

=== "B · Vincoli costruiti al volo"

    C'è un vincolo per ogni sottoinsieme (o cammino...), troppi per numerarli. Ogni taglio è costruito dai suoi dati.

    ```ampl
    param nTagli integer >= 0 default 0;
    set S {1..nTagli} within N default {};
    s.t. SEC {k in 1..nTagli}: sum {i in S[k], j in S[k]: i <> j} x[i,j] <= card(S[k]) - 1;
    # nel ciclo:  let nTagli := nTagli + 1;  let S[nTagli] := T;
    ```

**Comandi utili negli algoritmi iterativi:** `let`, `repeat { } until c;`, `repeat while c { }`, `for`, `if ... then break`, `printf`/`display` per seguire i progressi, `expand SEC;` per vedere i tagli generati, `solve_result`, `option relax_integrality 1;`, `problem Master: ...;` per più modelli nello stesso script (Benders, column generation), `drop`/`restore`, `option solver_msg 0;` per silenziare il solver nel ciclo.

!!! warning "Errori tipici"
    - **Confronti esatti** sulle variabili: usare `x[i,j] > 0.5` per le binarie e una tolleranza (violazione > 1e-6) per le continue.
    - **Ciclo infinito**: se la separazione restituisce un vincolo già presente nulla cambia. Serve un numero massimo di iterazioni.
    - **Esito del solve non controllato**: se il master è inammissibile, `x` contiene valori vecchi.
    - **Master illimitato all'inizio**: con \(F'=\emptyset\) il problema può essere illimitato. Si parte con qualche vincolo "di buon senso".
    - **Troppe iterazioni**: il rilassamento è debole. Si aggiungono più tagli per iterazione o vincoli iniziali più forti.

---

## Esercizio: il cerchio con 360 vincoli

!!! example "Il problema"
    Massimizzare \(3x+2y\) sul cerchio di raggio 1 centrato nell'origine. Il vincolo \(x^2+y^2\le 1\) non è lineare, quindi lo si approssima con le **360 rette tangenti** \(\cos\theta_k\,x+\sin\theta_k\,y\le 1\), con \(\theta_k=k\cdot 1°\). Il poligono di 360 lati che ne risulta **contiene** il cerchio.

    *Perché quel vincolo:* nel punto \(P=(\cos\theta,\sin\theta)\) la tangente è perpendicolare al raggio \(OP\) e ha equazione \(\cos\theta\,x+\sin\theta\,y=1\). L'origine dà \(0\le 1\), quindi il lato giusto è \(\le\).

**Modello completo (360 vincoli).** Ottimo **3,6057** in \((0{,}8339;\ 0{,}5520)\). Solo **2 vincoli attivi**, le tangenti a 33° e a 34°. Il vero ottimo sul cerchio è \(\sqrt{13}\approx 3{,}6056\) nella direzione del gradiente \((3,2)\), cioè a 33,69°. Il poligono, essendo più grande, dà un valore appena superiore.

**Con la generazione di vincoli**, partendo dal quadrato \(k=0, 90, 180, 270\) e aggiungendo a ogni passo la tangente più violata:

| Iter. | Valore | \((x^*, y^*)\) | Massima violazione | Tangente aggiunta |
|---|---|---|---|---|
| 1 | 5,0000 | (1; 1) | 0,4142 | 45° |
| 2 | 3,8284 | (1; 0,4142) | 0,0824 | 22° |
| 3 | 3,6794 | (0,8510; 0,5632) | 0,0204 | 33° |
| 4 | 3,6099 | (0,7814; 0,6328) | 0,0055 | 39° |
| 5 | 3,6076 | (0,8101; 0,5886) | 0,0014 | 36° |
| 6 | 3,6064 | (0,8244; 0,5666) | 0,0003 | 34° |
| 7 | **3,6057** | (0,8339; 0,5520) | 0 | stop |

Bastano **10 vincoli su 360**: i 4 iniziali più 6 aggiunti. Il valore **scende** a ogni iterazione perché, in un problema di **massimo**, il master rilassato dà un **limite superiore** che si abbassa man mano che si aggiungono vincoli.

```ampl
# poligono.mod (versione mia) — schema A
param K := 360;
set TUTTI := 0..K-1;
set ATTIVI within TUTTI default {0, 90, 180, 270};
param pi := 4 * atan(1);
var x;  var y;
maximize Obj: 3*x + 2*y;
s.t. Tangente {k in ATTIVI}: cos(k*pi/180)*x + sin(k*pi/180)*y <= 1;
```

```ampl
# poligono.run
model poligono.mod;
option solver highs;
param viol {TUTTI};
param kstar;
repeat {
  solve;
  let {k in TUTTI} viol[k] := cos(k*pi/180)*x + sin(k*pi/180)*y - 1;
  let kstar := min {k in TUTTI: viol[k] = max {h in TUTTI} viol[h]} k;
  printf "obj %.4f  x=(%.4f, %.4f)  viol max %.4f (k=%d)\n", Obj, x, y, viol[kstar], kstar;
  if viol[kstar] <= 1e-6 then break;
  let ATTIVI := ATTIVI union {kstar};
};
```

---

??? exam "Verifica"
    **Perché nel TSP non si scrivono tutti i vincoli di eliminazione dei sottocicli?**
    Sono uno per ogni sottoinsieme di nodi, cioè circa \(2^n\): già con 30 nodi sono più di un miliardo. All'ottimo ne servono pochi, quindi si generano solo quando la soluzione corrente ne viola uno.

    **Come si trova un vincolo violato (separazione) per soluzioni intere del TSP?**
    Dalle \(x_{ij}=1\) si ricava il successore di ogni nodo. Si parte da un nodo e si seguono i successori: se si torna al nodo di partenza prima di averli visitati tutti, i nodi visitati formano un sottociclo \(S\) e il suo SEC è violato.

    **Dimostra che quando l'algoritmo si ferma la soluzione è ottima.**
    Il master è un rilassamento, quindi il suo ottimo è al massimo \(z^*\). La soluzione finale rispetta tutti i vincoli, quindi è ammissibile per il problema completo e vale almeno \(z^*\). Allora vale esattamente \(z^*\).

    **Che differenza c'è tra generare tagli su soluzioni intere e su soluzioni frazionarie?**
    Sulle intere ogni iterazione risolve un MILP completo, il che è semplice ma costoso. Sulle frazionarie si separa sul rilassamento LP dentro il branch-and-bound: è il branch-and-cut, con i tagli trovati prima e un solo albero di ricerca.
