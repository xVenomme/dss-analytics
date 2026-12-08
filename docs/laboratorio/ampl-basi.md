# AMPL — le basi

!!! abstract "In breve"
    AMPL è un **linguaggio algebrico di modellazione**: si scrive il modello quasi come sulla carta, AMPL lo traduce e lo passa a un **solver** scelto con un'opzione (CPLEX, Gurobi, HiGHS, MINOS...). Un progetto AMPL usa tre file: **`.mod`** (modello), **`.dat`** (dati), **`.run`** (comandi). Gli elementi si dichiarano in quest'ordine: `set` → `param` → `var` → obiettivo → vincoli. Lo stesso modello si usa anche da Python con **`amplpy`**.

*Laboratorio — introduzione al software e guida pratica (novembre 2026)*

---

## Perché un linguaggio di modellazione

- Il **solver** riceve modello e dati e restituisce la soluzione ottima, o la migliore trovata, insieme a duali, gap e tempi.
- Il **modellatore** fa da interfaccia: notazione vicina alla matematica, **modello separato dai dati**, **indipendenza dal solver** (si cambia con `option solver ...`) e file di testo portabili.
- Oggi il collo di bottiglia non sono più gli algoritmi ma gli **strumenti per usarli**. I solver PLI sono diventati enormemente più veloci negli ultimi decenni e molti problemi di decisione si scrivono come PLI.

Elenco dei solver e dei linguaggi: vedi [Teoria · Solutori](../teoria/modelli/06-solutori.md).

## I tre file

| File | Contiene | Obbligatorio? |
|---|---|---|
| `nome.mod` | insiemi, parametri, variabili, obiettivo, vincoli (**la struttura**) | sì |
| `nome.dat` | elementi degli insiemi e valori dei parametri (**un'istanza**) | sì, oppure dati generati con `let` |
| `nome.run` | comandi: carica, scegli solver, risolvi, stampa | no, ma comodo |

## Regole di sintassi

- AMPL è **case sensitive**: `x1` e `X1` sono due cose diverse.
- Ogni istruzione termina con **`;`**.
- I commenti iniziano con **`#`**.
- Ogni elemento va **dichiarato prima di essere usato**.

---

## Gli elementi del modello

### Insiemi — `set`

```ampl
set PRODOTTI;                 # elementi assegnati nel .dat
set MESI := 1..12;            # intervallo di interi
set DISPARI := 1..12 by 2;    # 1 3 5 ... 11
set PERIODI ordered;          # insieme ordinato: first(), last(), next(t), prev(t), ord(t)
set B within A;               # B deve essere sottoinsieme di A (controllo sui dati)
set ARCHI within NODI cross NODI;
set CLIENTI_DI {DEPOSITI};    # famiglia di insiemi indicizzata
```

- Operazioni: `union`, `inter`, `diff`, `symdiff`, `cross` (prodotto cartesiano), `card(A)` (cardinalità).
- Indicizzazione con condizione: `{i in I: costo[i] >= 12}`.
- Conviene usare **elementi interi**. Gli insiemi di numeri non interi (es. `-5/3 .. 5/3 by 1/3`) soffrono di arrotondamenti e possono "perdere" elementi come 0 o 1.

### Parametri — `param`

```ampl
param n integer > 0;                    # con controllo sul valore
param costo {PRODOTTI} >= 0;
param a {RISORSE, PRODOTTI} >= 0 default 0;
param dmax {j in PRODOTTI} >= dmin[j];  # controllo che dipende da altri dati
param citta symbolic in CITTA;          # parametro non numerico
check {j in PRODOTTI}: sum {r in RISORSE} a[r,j] > 0;   # controllo di coerenza
```

Le condizioni (`> 0`, `integer`, `>= dmin[j]`) e i `check` vengono verificati quando AMPL usa i dati per generare il modello, al più tardi al `solve`. È il modo più economico per scovare errori nel `.dat`.

### Variabili — `var`

```ampl
var x {j in PRODOTTI} >= 0, <= dmax[j];   # limiti nella dichiarazione
var y {SITI} binary;
var k integer >= 0;
var z := 10;          # := valore INIZIALE: il solver può cambiarlo
var w = 2 * z;        # =  variabile DEFINITA: non è una decisione, vale sempre l'espressione
```

### Obiettivo e vincoli

```ampl
maximize Profitto: sum {j in PRODOTTI} p[j] * x[j];

subject to Risorsa {r in RISORSE}:            # un vincolo per ogni r
    sum {j in PRODOTTI} a[r,j] * x[j] <= cap[r];

s.t. Fascia {i in NUTRIENTI}:                  # doppia disuguaglianza
    nmin[i] <= sum {j in CIBI} q[i,j] * x[j] <= nmax[i];
```

Altri strumenti utili nelle espressioni:

- `sum`, `prod`, `max`, `min` indicizzati, anche con condizioni: `sum {i in I, j in J: i <> j}`;
- logica: `and`, `or`, `not`, `in`, `within`, `exists {...}`, `forall {...}`;
- espressioni condizionali, per esempio un limite diverso nel primo periodo:

```ampl
var Scorta {p in P, t in PERIODI} >= 0,
    <= if t = first(PERIODI) then cap1[p] else cap2[p];
```

---

## Esempio guida: piano di produzione di una falegnameria

!!! example "Problema (esempio mio)"
    Una falegnameria produce **tavoli** (TAV), **sedie** (SED) e **librerie** (LIB), con profitti unitari 120, 50 e 90 €. Ogni pezzo consuma legno, ore di falegnameria e ore di verniciatura. Le disponibilità settimanali sono 300 m² di legno, 170 h di falegnameria e 100 h di verniciatura. Il mercato assorbe al massimo 30 tavoli, 60 sedie e 40 librerie. Quanto produrre?

    | | TAV | SED | LIB | disponibilità |
    |---|---|---|---|---|
    | legno (m²) | 6 | 2 | 5 | 300 |
    | falegnameria (h) | 4 | 1 | 3 | 170 |
    | verniciatura (h) | 2 | 1 | 2 | 100 |

=== "mix.mod"

    ```ampl
    set PRODOTTI;
    set RISORSE;

    param profitto {PRODOTTI} >= 0;
    param domanda_max {PRODOTTI} >= 0;
    param disp {RISORSE} >= 0;
    param uso {RISORSE, PRODOTTI} >= 0;

    var x {j in PRODOTTI} >= 0, <= domanda_max[j];

    maximize Profitto: sum {j in PRODOTTI} profitto[j] * x[j];

    subject to Capacita {r in RISORSE}:
        sum {j in PRODOTTI} uso[r,j] * x[j] <= disp[r];
    ```

=== "mix.dat"

    ```ampl
    set PRODOTTI := TAV SED LIB ;
    set RISORSE  := legno falegn vern ;

    param:   profitto  domanda_max :=
      TAV      120        30
      SED       50        60
      LIB       90        40 ;

    param disp := legno 300  falegn 170  vern 100 ;

    param uso:  TAV SED LIB :=
      legno      6   2   5
      falegn     4   1   3
      vern       2   1   2 ;
    ```

=== "mix.run"

    ```ampl
    reset;                    # svuota modello e dati in memoria
    model mix.mod;
    data mix.dat;
    option solver highs;      # oppure cplex, gurobi...
    solve;
    display Profitto, x;
    display Capacita.body, Capacita.slack, Capacita.dual;
    display x.rc;
    ```

**Risultato.** \(x_{TAV}=30\), \(x_{SED}=40\), \(x_{LIB}=0\), profitto **5600 €**.

| Risorsa | usata / disponibile | duale |
|---|---|---|
| legno | 260 / 300 | 0 (non satura) |
| falegnameria | 160 / 170 | 0 (non satura) |
| verniciatura | 100 / 100 | **50** (satura: un'ora in più vale 50 €) |

Costi ridotti: le librerie hanno costo ridotto **−10**. Ogni libreria consuma 2 h di verniciatura, che valgono 100 € (2 × 50), più del suo profitto di 90 €. Quindi non conviene produrle a meno che il profitto salga oltre 100 €. I tavoli sono al limite di domanda con costo ridotto +20: alzare quel limite farebbe guadagnare.

!!! info "Formati dei dati nel `.dat`"
    - **lista**: `param disp := legno 300 falegn 170 vern 100 ;`
    - **più parametri insieme**: `param: profitto domanda_max := ...` (una colonna per parametro)
    - **tabella**: `param uso: col1 col2 ... := riga v v v ...`
    - **tabella trasposta**: `param uso (tr): ...` quando i dati sono scritti con righe e colonne scambiate
    - **default**: `param cap default 150;` vale per tutte le combinazioni non elencate

---

## I comandi principali

| Comando | A cosa serve |
|---|---|
| `reset;` | cancella modello e dati (va dato prima di ricaricare). `reset data;` cancella solo i dati |
| `model f.mod;` `data f.dat;` | carica modello e dati |
| `option solver cplex;` | sceglie il solver |
| `solve;` | risolve |
| `display x, obj;` | mostra valori. Suffissi: `x.lb x.ub x.rc`, `vinc.body vinc.lb vinc.ub vinc.dual vinc.slack` |
| `expand vinc;` | mostra i vincoli **generati** sui dati: il miglior strumento di debug. `expand > file.txt;` |
| `printf` | stampa formattata, anche su file (vedi sotto) |
| `let p := espressione;` | cambia un parametro (o dà un valore iniziale a una variabile) tra due `solve` |
| `fix x[i] := 0;` / `unfix x[i];` | blocca o sblocca una variabile |
| `include f.run;` | esegue uno script dal prompt; da terminale: `ampl f.run` |
| `solve_result` | `"solved"`, `"infeasible"`, `"unbounded"`... da controllare dopo ogni `solve` |
| `option relax_integrality 1;` | risolve il rilassamento continuo |
| `drop v;` / `restore v;` | disattiva o riattiva un vincolo |
| `for`, `repeat`, `if-then-else`, `break`, `continue` | programmazione negli script |

### `printf`

```ampl
printf "Profitto: %g\n", Profitto;                       # %g numero senza zeri inutili
printf {j in PRODOTTI} "%s %.2f\n", j, x[j];               # %s stringa, %.2f due decimali, %d intero
printf {j in PRODOTTI: x[j] > 0.5} "%s ", j > attivi.txt;  # solo se la condizione è vera, su file
close attivi.txt;
```

Il primo `> file` della sessione crea il file e i successivi aggiungono in coda; `close` lo chiude. `>>` aggiunge sempre in coda.

### `fix` e `let` sulle variabili

- `fix x["TAV"] := 0;` → la variabile **vale 0 e il solver non la può cambiare**.
- `let x["TAV"] := 3;` → è solo un **valore iniziale**: il solver parte da lì ma può cambiarlo. Conta molto nei problemi **non lineari**, dove il punto di partenza determina l'ottimo locale trovato.
- Dopo `fix`, `let` o una modifica ai dati serve un **nuovo `solve`**.

---

## AMPL da Python e da Colab

```python
from amplpy import AMPL          # pip install amplpy  (+ i moduli dei solver)

ampl = AMPL()
ampl.read("mix.mod")
ampl.read_data("mix.dat")
ampl.option["solver"] = "highs"
ampl.solve()
print(ampl.get_objective("Profitto").value())
print(ampl.get_variable("x").get_values().to_pandas())
```

Modello e dati sono gli stessi: cambia solo chi dà i comandi. Conviene quando bisogna risolvere **molte istanze** (fase sperimentale), generare dati o analizzare i risultati con pandas.

**Google Colab.** Si lavora dal browser senza installare nulla:

1. aprire un notebook (anche dagli esempi su colab.ampl.com);
2. attivare la licenza del corso con `%ampl_license "<UUID del corso>"`;
3. scrivere i comandi AMPL in una cella `%%ampl_eval`, oppure caricare `.mod` e `.dat`.

Risorse utili: il manuale *The AMPL Book* e la documentazione su ampl.com, la raccolta di notebook *Hands-On Mathematical Optimization with AMPL in Python*, gli esempi con Streamlit.

!!! warning "Errori tipici"
    - dimenticare `reset;` prima di ricaricare: AMPL segnala che un elemento è "already defined";
    - un `;` mancante, oppure maiuscole e minuscole diverse tra `.mod` e `.dat`;
    - leggere i valori delle variabili dopo un `solve` **non ottimo**: se il problema è inammissibile, i valori stampati non hanno significato;
    - confrontare variabili binarie con `= 1`: il solver può restituire 0.9999999, quindi va usato `> 0.5`.

---

??? exam "Verifica"
    **Quali sono i vantaggi di separare modello e dati?**
    Lo stesso modello risolve istanze diverse senza essere riscritto. I dati si possono generare o leggere da altre fonti, gli errori sono più facili da isolare e il modello resta leggibile e riusabile.

    **Differenza tra `var x := 5;` e `var x = 5;`?**
    Con `:=` si dà un valore iniziale e `x` resta una decisione del solver. Con `=` si definisce `x` come uguale all'espressione, quindi non è più una variabile decisionale.

    **Cosa ti dice il duale di un vincolo di capacità?**
    Quanto migliora l'obiettivo per un'unità in più di risorsa, nel range di validità della base ottima. È zero se il vincolo non è saturo.

    **A cosa serve `expand`?**
    Mostra i vincoli e l'obiettivo istanziati sui dati: si controlla che il modello generato sia quello voluto.
