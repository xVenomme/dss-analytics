# 6 · Solutori e linguaggi di modellazione

!!! abstract "In breve"
    - **Solver** = programma che prende un problema di ottimizzazione e restituisce la soluzione ottima (più altre informazioni utili).
    - **Linguaggio di modellazione algebrico** (AMPL, GAMS, Pyomo...) = l'**interfaccia** verso il solver: scrivo il modello quasi come in matematica, **tengo separati modello e dati** e posso cambiare solver senza riscrivere niente.
    - Occhio alla PNL: i solver locali **dipendono dal punto di partenza**.

*Lezioni 6–7 — ven 2/10 e mar 6/10/2026*

---

## Perché servono (un po' di storia)

Anni '50–'70: la programmazione matematica cresce tantissimo in teoria, **ma si applica poco** ai problemi veri. Il motivo? Era difficile scrivere i modelli, raccogliere e organizzare i dati, programmare gli algoritmi e leggere i risultati. → Linguaggi di modellazione e solver generali hanno tolto questi ostacoli.

## Dal problema al modello (ripasso)

1. parto dalla **descrizione a parole** del problema;
2. trovo le **variabili di decisione** (quello che posso controllare = le incognite);
3. scrivo i **vincoli** (relazioni tecniche, leggi fisiche, mercato...) → definiscono l'**insieme ammissibile**, che se il problema è ben posto deve essere **non vuoto** e **non banale** (infiniti punti);
4. scrivo la **funzione obiettivo** da minimizzare o massimizzare.

## Solver

| | Commerciali | Open source |
|---|---|---|
| **PL / PLI** | CPLEX, Gurobi, Xpress, COPT, Mosek, Hexaly (euristico) | **HiGHS**, CLP, SoPlex, GLPK, **SCIP**, CBC |
| **PNL** | CPLEX e Mosek (quadratici/convessi), MINOS, SNOPT, KNITRO, CONOPT, **BARON** (globale) | **IPOPT**, Bonmin, Couenne, SCIP (MINLP), LANCELOT |
| **vincoli e combinatoria** | | **OR-Tools** (CP-SAT, routing) |

- Il solver si sceglie **in base al tipo di problema** (lineare continuo, intero, quadratico, convesso, non lineare generale...).
- C'è anche il **NEOS Server**: solver da usare online.

## Linguaggi di modellazione

Esempi: **AMPL**, GAMS, MPL, LINGO, **Pyomo**, PuLP.

Il **modellatore** fa da **interfaccia verso il solver**: scrive il problema in una forma che qualsiasi solver capisce.

**Caratteristiche dei generatori algebrici di modelli** (lista da sapere):

- linguaggio **semplice e ad alto livello** (poche parole chiave);
- **leggibile** (simile alla notazione matematica, si possono mettere commenti);
- strutturato in modo formale → il software lo interpreta;
- **indipendente dal solver**;
- legge e scrive file di testo (portabile);
- **struttura logica separata dai dati**: un solo modello per tante istanze diverse.

### AMPL in breve

- Linguaggio algebrico per problemi lineari e non lineari, con variabili continue e intere. Scritto il modello, serve comunque un solver adatto: l'interprete AMPL lo chiama direttamente.
- Si usa da riga di comando o da **API**: Python con `amplpy`, Google Colab (niente da installare), dati e risultati come tabelle pandas, app interattive con Streamlit.
- Licenze: Community Edition, Community Edition for Academics, AMPL for Courses, AMPL for Consultants.

File tipici: **`.mod`** (modello), **`.dat`** (dati), **`.run`** (script; con Python lo sostituisce lo script Python).

| Entità AMPL | Cosa sono | Esempio |
|---|---|---|
| `set` | insiemi di indici | città, prodotti, periodi |
| `param` | i dati | costi, domanda, capacità |
| `var` | variabili decisionali | quantità, binarie |
| `minimize` / `maximize` | funzione obiettivo | costo totale |
| `subject to` (`s.t.`) | vincoli | capacità, budget |

Dettagli ed esercizi: [Laboratorio — AMPL](../../laboratorio/ampl-basi.md).

---

## Esempio PL: cammino minimo come flusso

Grafo orientato \(G=(V,E)\), pesi \(c_{ij}\ge 0\), partenza \(s\), arrivo \(t\). Costo di un cammino = somma dei pesi dei suoi archi. (Serve per navigatori, instradamento nelle reti, logistica.)

Idea: mando **un'unità di flusso** da \(s\) a \(t\) e pago il costo degli archi che usa.

\[
\min\sum_{(i,j)\in E}c_{ij}f_{ij}\quad\text{s.t.}\quad \sum_{(n,j)\in E}f_{nj}-\sum_{(i,n)\in E}f_{in}=\begin{cases}+1 & n=s\\-1 & n=t\\0 & \text{altrimenti}\end{cases}\quad\forall n\in V,\qquad f_{ij}\ge 0
\]

- Il vincolo è la **conservazione del flusso**: uscente − entrante (+1 in \(s\), −1 in \(t\), 0 negli altri nodi).
- La matrice è totalmente unimodulare → il rilassamento continuo dà già una soluzione 0/1.

| Elemento | In matematica | In AMPL (`sp.mod`) |
|---|---|---|
| insiemi | \(V\), \(E\) | `NODES`, `ARCS` |
| parametri | \(s, t, c_{ij}\) | `S`, `T`, `Cost` |
| variabili | \(f_{ij}\ge 0\) | `f{ARCS} >= 0` |
| vincoli | conservazione del flusso | `Conservation` |
| obiettivo | \(\min\sum c_{ij}f_{ij}\) | `minimize cost` |

```ampl
# sp.mod
set NODES ordered;
set ARCS within (NODES cross NODES);
param Cost{ARCS} >= 0;
param S symbolic in NODES;
param T symbolic in (NODES diff {S});

var f{ARCS} >= 0;

minimize cost: sum{(i,j) in ARCS} Cost[i,j] * f[i,j];

subject to Conservation {n in NODES}:
  sum{(n,j) in ARCS} f[n,j] - sum{(i,n) in ARCS} f[i,n]
    = if n = S then 1 else if n = T then -1 else 0;
```

```ampl
# esempio.dat (dati miei)
set NODES := s a b t ;
param S := s ;
param T := t ;
param: ARCS: Cost :=
  s a 2   s b 5   a b 1   a t 6   b t 2 ;
```

(cammino minimo: s→a→b→t con costo 5).

```python
# AMPL da Python / Colab
from amplpy import AMPL
ampl = AMPL()
ampl.read("sp.mod")
ampl.read_data("esempio.dat")
ampl.option["solver"] = "highs"
ampl.solve()
print(ampl.get_variable("f").get_values().to_pandas())
```

---

## Esempio PNL: il silos e il punto di partenza

Il modello del silos (vedi [lezione 4](04-programmazione-matematica.md)) ha obiettivo e vincolo del materiale non lineari → serve un solver **non lineare** (es. MINOS, SNOPT, IPOPT).

```ampl
var x >= 0;  var y >= 0;          # raggio e altezza
param pi := 3.14159265358979;
param L; param hmax; param hmin; param A;
param pendenza := (hmax - hmin) / L;

maximize volume: pi * x^2 * y;
s.t. base:      2*x <= L;
s.t. altezza:   y <= hmax - pendenza * 2*x;
s.t. materiale: 2*pi*x^2 + 2*pi*x*y <= A;
```

!!! warning "La lezione da portarsi a casa sui solver non lineari"
    - **1° tentativo**: lanciato con i valori di default (tutte le variabili a **0**), MINOS si ferma dopo 0 iterazioni con volume **0** e dice pure "optimal solution found". Perché? \((0,0)\) è un **punto stazionario**: lì il gradiente di \(\pi x^2y\) è nullo, quindi l'algoritmo non si muove.
    - **2° tentativo**: do un **punto iniziale** diverso (`let x := 1; let y := 1;`) → converge a \(x\approx 4{,}22\), \(y\approx 3{,}31\), volume \(\approx 185{,}6\) m³ (con i dati della lezione: capannone 20×10, tetto da 5 a 3 m, 200 m² di materiale).

    → I solver PNL **locali** garantiscono al massimo un **ottimo locale** (o un punto stazionario) e il risultato **dipende da dove parto**. Per l'ottimo globale servono solver globali (es. BARON) oppure problemi **convessi**.

---

## Verifica

??? exam "Che differenza c'è tra un solver e un linguaggio di modellazione?"
    Il solver contiene gli algoritmi (simplesso, branch-and-bound, punti interni...) e restituisce la soluzione. Il linguaggio di modellazione è l'interfaccia: scrivo il modello in forma algebrica, separato dai dati, e lo passo a solver diversi senza riscriverlo.

??? exam "Perché è utile separare modello e dati?"
    Lo stesso modello si riusa su istanze diverse (un `.mod`, tanti `.dat`), resta leggibile e controllabile, e i dati si possono importare da file/database e aggiornare senza toccare il modello. È anche l'idea alla base dei Model-Driven DSS.

??? exam "Perché un solver non lineare può restituire una soluzione 'ottima' banale?"
    Perché i metodi locali si fermano nei punti che soddisfano le condizioni di ottimalità locali (punti stazionari). Se parto da un punto stazionario (es. tutto a zero nel silos) l'algoritmo non si muove. Rimedio: cambiare punto iniziale, fare multistart o usare solver globali.
