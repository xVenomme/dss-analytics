# CPLEX

!!! abstract "In breve"
    **IBM ILOG CPLEX** è un solver commerciale, gratuito per uso accademico, per problemi **LP, MIP, QP e QCP**. Il nome viene da *simplex* + linguaggio *C*. Si usa in tre modi: (1) l'**ottimizzatore interattivo** da riga di comando, che legge file in formato **LP/MPS**; (2) l'**IDE CPLEX Optimization Studio** con il linguaggio di modellazione **OPL**; (3) una **libreria** richiamabile da C, C++, Java e **Python**. Si può usare anche come solver dietro AMPL, GAMS, AIMMS o MPL (`option solver cplex;`).

*Laboratorio — cenni a CPLEX (la parte Python è nella lezione successiva)*

---

## Cos'è e cosa risolve

- Storia in breve: sviluppato originariamente da R. Bixby, acquisito da ILOG nel 1997, ILOG acquisita da IBM nel 2009. Oggi si chiama *IBM ILOG CPLEX Optimization Studio*.
- Il pacchetto contiene l'**ottimizzatore matematico CPLEX**, un ottimizzatore per la **constraint programming**, il linguaggio **OPL** e un **IDE**.
- Problemi: **LP** molto grandi, **MIP** (interi misti), **QP** (obiettivo quadratico), **QCP** (vincoli quadratici).

---

## 1 · Ottimizzatore interattivo e formato LP

### Il formato LP

```text
\ esempio mio: tre prodotti, due risorse
Maximize
 profitto: 4 x1 + 2 x2 + 5 x3
Subject To
 capacita: x1 + x2 + 2 x3 <= 30
 lavoro:   2 x1 + x2 + 3 x3 <= 50
Bounds
 0 <= x1 <= 15
End
```

| Sezione | Parola chiave (abbreviazione) | Note |
|---|---|---|
| obiettivo | `maximize` / `minimize` (`max`, `min`) | nome di default `obj` |
| vincoli | `subject to` (`st`) | nomi di default `c1 ... cn`; un'etichetta `nome:` li rinomina |
| limiti | `bounds` | default \(0\le x<+\infty\); `-inf`/`+inf`; `x free` = libera |
| intere | `general` (`generals`, `gen`) | variabili intere |
| binarie | `binary` (`binaries`, `bin`) | variabili 0/1 |
| fine | `end` | |

**Regole di scrittura da ricordare.**

- Nomi delle variabili: al massimo 255 caratteri, lettere, cifre e alcuni simboli. Non possono iniziare con una cifra o con un punto, né con `e`/`E` seguita da un numero, perché verrebbe letto come esponente (`e2` non va bene).
- Ogni vincolo ha **termine noto** (RHS, un numero) e **senso**: `<=` (anche `<`, `=<`), `>=` (anche `>`, `=>`), `=`. Attenzione: `<` viene letto come `<=`.
- Righe di al massimo 510 caratteri. Un vincolo si può spezzare su più righe, ma **non a metà di un nome**.
- Un `;` finale come in C non serve: genera l'avviso "caratteri dopo il RHS ignorati".

### Comandi dell'ottimizzatore interattivo

```text
CPLEX> read esempio.lp          (oppure: enter nome  → inserimento manuale, chiuso da "end")
CPLEX> optimize
CPLEX> display solution variables x1-x3
CPLEX> display solution objective
```

Risultato dell'esempio: \(x_1=15,\ x_2=5,\ x_3=5\), profitto **95**. Entrambi i vincoli sono saturi, con duali 1 e 1. \(x_1\) è al suo limite superiore con costo ridotto 1: alzare quel limite aumenterebbe il profitto.

### Versione intera mista

```text
Maximize
 profitto: 4 x1 + 2 x2 + 5 x3 - 10 y
Subject To
 capacita: x1 + x2 + 2 x3 <= 30
 lavoro:   2 x1 + x2 + 3 x3 <= 50
 attiva:   x3 - 20 y <= 0
Bounds
 0 <= x1 <= 15
General
 x2 x3
Binary
 y
End
```

Il prodotto 3 ora richiede di "attivare" una linea con costo fisso 10. L'ottimo diventa \(x_1=15,\ x_2=15,\ x_3=0,\ y=0\), con profitto **90**. Attivare la linea darebbe al massimo 95 − 10 = 85, quindi non conviene. È il classico effetto del **costo fisso** modellato con una binaria e un vincolo "big-M".

---

## 2 · OPL nell'IDE

### Struttura di un progetto

- **Progetto OPL** (File › New › OPL Project): contiene almeno un **model file** (`.mod`) e una **run configuration**.
- **Data file** (`.dat`), facoltativo: i dati separati dal modello.
- **Run configuration**: contiene **un solo modello**, più eventuali dati e impostazioni. Si lancia con tasto destro › *Run this*.
- Gli errori compaiono nella scheda *Problems* dell'area output; i risultati nelle schede della stessa area.

### Sintassi essenziale

| Elemento | Sintassi OPL |
|---|---|
| istruzioni | terminano con `;`; commenti `//` e `/* */`; case sensitive |
| dati | `int`, `float`, `string`; strutture: **array**, **insiemi** `{string}` o `setof(T)`, **tuple**, range |
| range | `range R = 1..100;` e `range float X = 1.0..100.0;` |
| array | `int a[1..4] = [10, 20, 30, 40];` `float c[i in 1..3][j in 1..3] = i+j;` |
| dati esterni | `int n = ...;` (i `...` dicono "valore nel `.dat`") |
| variabili | `dvar float+ x;` `dvar int y in 0..10;` `dvar boolean z;` (anche `float`, `int+`) |
| obiettivo | `minimize espressione;` / `maximize espressione;` |
| vincoli | `subject to { ... }` (o `constraints { }`); nome opzionale `nome: vincolo;`; relazioni `<=`, `>=`, `==` |
| sommatorie e gruppi | `sum(i in I) ...`, `forall(i in I, j in J: i < j) ...` |
| controlli sui dati | `assert espressione;` (es. offerta totale = domanda totale) |
| Excel | nel `.dat`: `SheetConnection s("dati.xlsx");` poi `costo from SheetRead(s, "Foglio1!B2:E7");` e `ris to SheetWrite(s, "Foglio1!A10:A15");` |

!!! note "Differenze da ricordare rispetto ad AMPL"
    | | AMPL | OPL |
    |---|---|---|
    | variabile | `var x {I} >= 0;` | `dvar float+ x[I];` |
    | indici | `x[i,j]` | `x[i][j]` |
    | uguaglianza nei vincoli | `=` | `==` |
    | dato esterno | `param c {I};` + `.dat` | `float c[I] = ...;` + `.dat` |
    | gruppo di vincoli | `s.t. Nome {i in I}: ...;` | `forall(i in I) Nome: ...;` dentro `subject to { }` |
    | solver | qualsiasi (`option solver`) | CPLEX |

### Esempio: facility location in OPL

Uso la **stessa istanza dell'[UFL in AMPL](ampl-esercizi.md#3-uncapacitated-facility-location-ufl)**: 6 clienti, 4 siti candidati.

=== "ufl.mod"

    ```c
    // Dati
    int nClienti = ...;
    range Clienti = 1..nClienti;
    {string} Siti = ...;
    float CostoFisso[Siti] = ...;
    float CostoServizio[Clienti][Siti] = ...;

    // Variabili
    dvar boolean Apri[Siti];
    dvar float+ Assegna[Clienti][Siti];      // frazione della domanda di i servita da j

    // Modello
    minimize
      sum(j in Siti) CostoFisso[j] * Apri[j]
    + sum(i in Clienti, j in Siti) CostoServizio[i][j] * Assegna[i][j];

    subject to {
      forall(i in Clienti)
        Servizio: sum(j in Siti) Assegna[i][j] == 1;
      forall(i in Clienti, j in Siti)
        Apertura: Assegna[i][j] <= Apri[j];
    }
    ```

=== "ufl.dat"

    ```c
    nClienti = 6;
    Siti = {"S1", "S2", "S3", "S4"};
    CostoFisso = [14, 10, 12, 9];
    CostoServizio = [
      [ 4,  9, 7, 11],
      [ 6,  3, 8,  9],
      [ 9,  4, 5, 10],
      [ 8,  7, 3,  6],
      [12,  8, 6,  3],
      [ 7, 10, 9,  4]
    ];
    ```

Risultato, uguale ad AMPL: si aprono **S2 e S4**, costo **48**.

---

## 3 · CPLEX da Python (anteprima)

La lezione successiva riscrive gli stessi elementi del modello (dati, variabili, obiettivo, vincoli) in Python. Con la libreria **docplex** l'UFL diventa così (codice mio):

```python
from docplex.mp.model import Model

f = {"S1": 14, "S2": 10, "S3": 12, "S4": 9}
c = [[4, 9, 7, 11], [6, 3, 8, 9], [9, 4, 5, 10],
     [8, 7, 3, 6], [12, 8, 6, 3], [7, 10, 9, 4]]
siti, clienti = list(f), range(len(c))

m = Model("UFL")
y = m.binary_var_dict(siti, name="apri")
x = m.continuous_var_matrix(clienti, siti, lb=0, name="assegna")

m.minimize(m.sum(f[j] * y[j] for j in siti)
           + m.sum(c[i][k] * x[i, j] for i in clienti for k, j in enumerate(siti)))
for i in clienti:
    m.add_constraint(m.sum(x[i, j] for j in siti) == 1)
for i in clienti:
    for j in siti:
        m.add_constraint(x[i, j] <= y[j])

sol = m.solve()
print(sol.objective_value, [j for j in siti if y[j].solution_value > 0.5])   # 48.0 ['S2', 'S4']
```

Python conviene quando bisogna generare molte istanze, ripetere esperimenti e analizzare i risultati: è la fase sperimentale del progetto.

---

??? exam "Verifica"
    **In quali modi si può usare CPLEX?**
    Come ottimizzatore interattivo che legge file LP/MPS, come IDE con il linguaggio OPL, come libreria da C, C++, Java e Python, oppure come solver chiamato da un modellatore (AMPL, GAMS...).

    **Come si dichiarano variabili intere e binarie nel formato LP?**
    Nelle sezioni `General` e `Binary`, dopo `Bounds` e prima di `End`.

    **Perché nella versione mista dell'esempio il prodotto 3 non viene più prodotto?**
    Il costo fisso di 10 supera il guadagno che il prodotto 3 porta rispetto alla soluzione senza di esso (95 contro 90, cioè +5). La binaria \(y\) con il vincolo \(x_3\le 20y\) modella questa scelta "tutto o niente".
