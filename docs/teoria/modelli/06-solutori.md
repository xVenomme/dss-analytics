# 6 · Solutori e linguaggi di modellazione

!!! abstract "In breve"
    Un **solver** riceve un problema di ottimizzazione e restituisce la soluzione ottima e informazioni collegate. Un **linguaggio di modellazione algebrico** (AMPL, GAMS, Pyomo...) fa da **interfaccia**: scrive il modello in forma vicina alla matematica, **separa il modello dai dati** ed è **indipendente dal solver**. Per la PNL i solutori locali dipendono dal **punto iniziale**.

*Lezioni 6–7 — ven 2/10 e mar 6/10/2026*

---

## Un po' di storia

Anni '50–'70: grande sviluppo teorico della programmazione matematica, **ma poche applicazioni reali**: era difficile scrivere i modelli, raccogliere e organizzare i dati, programmare gli algoritmi e analizzare i risultati. Linguaggi di modellazione e solutori generali hanno superato questi ostacoli.

## Dal problema al modello (ripasso)

1. descrizione verbale del problema;
2. **variabili di decisione** (grandezze controllabili = incognite);
3. **vincoli** (relazioni tecnologiche, leggi fisiche, mercato...) che definiscono l'**insieme ammissibile** — se il problema è ben posto deve essere **non vuoto** e **non banale**;
4. **funzione obiettivo** da minimizzare o massimizzare.

## Solver

| | Commerciali | Open source |
|---|---|---|
| **PL / PLI** | CPLEX, Gurobi, Xpress, COPT, Mosek, Hexaly (euristico) | **HiGHS**, CLP, SoPlex, GLPK, **SCIP**, CBC |
| **PNL** | CPLEX e Mosek (quadratici/convessi), MINOS, SNOPT, KNITRO, CONOPT, **BARON** (globale) | **IPOPT**, Bonmin, Couenne, SCIP (MINLP) |
| **Vincoli e combinatoria** | | **OR-Tools** (CP-SAT, routing) |

Esiste anche il **NEOS Server**: solver accessibili online.

## Linguaggi di modellazione

Esempi: **AMPL**, GAMS, MPL, LINGO, **Pyomo**, PuLP. Un modellatore fornisce un'**interfaccia verso il risolutore**: esprime il problema in una forma che qualsiasi solver può capire.

**Caratteristiche dei generatori algebrici di modelli**

- linguaggio **semplice e ad alto livello** (poche parole chiave);
- **leggibile** (simile alla notazione matematica, con commenti);
- formalmente strutturato, interpretabile dal software;
- **indipendente dal solver**;
- lavora con file di testo (portabile);
- **struttura logica separata dai dati**: un solo modello per tante istanze.

### AMPL in breve

Linguaggio algebrico per problemi lineari e non lineari, con variabili continue e intere. Si usa da riga di comando o da **API** (Python con `amplpy`, Google Colab, Streamlit).

File tipici: **`.mod`** (modello), **`.dat`** (dati), **`.run`** (script di esecuzione; con Python lo sostituisce lo script).

| Entità AMPL | Ruolo | Esempio |
|---|---|---|
| `set` | insiemi di indici | città, prodotti, periodi |
| `param` | dati | costi, domanda, capacità |
| `var` | variabili decisionali | quantità, binarie |
| `minimize` / `maximize` | funzione obiettivo | costo totale |
| `subject to` (`s.t.`) | vincoli | capacità, budget |

Dettagli e esercizi: [Laboratorio — AMPL](../../laboratorio/ampl-basi.md).

---

## Esempio PL: cammino minimo come flusso

Grafo orientato \(G=(V,E)\), pesi \(c_{ij}\ge 0\), sorgente \(s\), destinazione \(t\). Si manda **un'unità di flusso** da \(s\) a \(t\):

\[
\min\sum_{(i,j)\in E}c_{ij}f_{ij}\quad\text{s.t.}\quad \sum_{(n,j)\in E}f_{nj}-\sum_{(i,n)\in E}f_{in}=\begin{cases}+1 & n=s\\-1 & n=t\\0 & \text{altrimenti}\end{cases}\quad\forall n\in V,\qquad f_{ij}\ge 0
\]

(conservazione del flusso: uscente − entrante). La matrice è totalmente unimodulare → la soluzione del rilassamento è già 0/1.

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
# esempio.dat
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

## Esempio PNL: il silos e il punto iniziale

Modello del silos (vedi [lezione 4](04-programmazione-matematica.md)): obiettivo e vincolo di superficie non lineari → serve un solver **non lineare** (es. MINOS, SNOPT, IPOPT).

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

!!! warning "Lezione fondamentale sui solver non lineari"
    Lanciato con i valori di default (tutte le variabili a **0**), il solver si ferma subito con volume **0** e dichiara "optimal": \((0,0)\) è un **punto stazionario** (il gradiente di \(\pi x^2y\) è nullo lì). Assegnando un **punto iniziale** diverso (`let x := 1; let y := 1;`) il solver converge a una soluzione con volume positivo (circa 186 m³ con i dati della lezione).

    I solver PNL **locali** garantiscono al più un **ottimo locale** (o un punto stazionario) e il risultato **dipende dal punto di partenza**. Per l'ottimo globale servono solver globali (es. BARON) o problemi **convessi**.

---

## Verifica

??? exam "Che differenza c'è tra un solver e un linguaggio di modellazione?"
    Il solver implementa gli algoritmi (simplesso, branch-and-bound, punti interni...) e restituisce la soluzione. Il linguaggio di modellazione è l'interfaccia: permette di scrivere il modello in forma algebrica, separato dai dati, e di passarlo a solver diversi senza riscriverlo.

??? exam "Perché è utile separare modello e dati?"
    Lo stesso modello si riusa su istanze diverse (un solo `.mod`, tanti `.dat`), il modello resta leggibile e verificabile, i dati si possono importare da file/database e aggiornare senza toccare il modello. È anche il principio dei Model-Driven DSS.

??? exam "Perché un solver non lineare può restituire una soluzione 'ottima' banale?"
    Perché i metodi locali si fermano in punti che soddisfano condizioni di ottimalità locali (punti stazionari). Partendo da un punto stazionario (es. tutto a zero nel silos) l'algoritmo non si muove. Rimedio: cambiare il punto iniziale, usare multistart o solver globali.
