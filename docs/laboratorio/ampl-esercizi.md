# AMPL — esercizi svolti

!!! abstract "In breve"
    Esercizi del laboratorio rifatti **con dati miei** e risultati verificati con un solver. Ci sono un problema di **trasporto** con varianti (rotta bloccata, problema bilanciato, capacità sulle rotte), un problema di **produzione** a due variabili con lettura dei duali e un **UFL** con confronto tra formulazioni. Seguono la **diagnosi di un modello inammissibile** e una **catena di modelli** che si passano i dati con `printf` (l'esercitazione "a staffetta").

*Laboratorio — guida pratica (20/11/2026) ed esercitazione (27/11/2026)*

---

## 1 · Problema del trasporto

!!! example "Dati (esempio mio)"
    Tre stabilimenti spediscono un prodotto a quattro clienti; costi in €/t.

    | | Genova | Ancona | Perugia | Catania | **offerta (t)** |
    |---|---|---|---|---|---|
    | **Verona** | 9 | 7 | 8 | 20 | 250 |
    | **Bari** | 18 | 8 | 10 | 9 | 350 |
    | **Pescara** | 14 | 4 | 6 | 13 | 200 |
    | **domanda (t)** | 180 | 150 | 220 | 160 | |

    Offerta totale 800 t, domanda totale 710 t: il problema **non è bilanciato**.

**Modello.** Con \(x_{ij}\) le tonnellate spedite da \(i\) a \(j\):

\[
\min \sum_{i\in O}\sum_{j\in D} c_{ij}x_{ij}\quad\text{s.t.}\quad \sum_{j\in D}x_{ij}\le a_i\ \ \forall i,\qquad \sum_{i\in O}x_{ij}\ge b_j\ \ \forall j,\qquad x_{ij}\ge 0
\]

=== "trasporto.mod"

    ```ampl
    set ORIGINI;
    set DESTINAZIONI;

    param offerta {ORIGINI} >= 0;
    param domanda {DESTINAZIONI} >= 0;
    param costo {ORIGINI, DESTINAZIONI} >= 0;

    check: sum {i in ORIGINI} offerta[i] >= sum {j in DESTINAZIONI} domanda[j];

    var x {ORIGINI, DESTINAZIONI} >= 0;

    minimize CostoTotale: sum {i in ORIGINI, j in DESTINAZIONI} costo[i,j] * x[i,j];

    s.t. Offerta {i in ORIGINI}:      sum {j in DESTINAZIONI} x[i,j] <= offerta[i];
    s.t. Domanda {j in DESTINAZIONI}: sum {i in ORIGINI} x[i,j] >= domanda[j];
    ```

=== "trasporto.dat"

    ```ampl
    set ORIGINI := Verona Bari Pescara ;
    set DESTINAZIONI := Genova Ancona Perugia Catania ;

    param offerta := Verona 250  Bari 350  Pescara 200 ;
    param domanda := Genova 180  Ancona 150  Perugia 220  Catania 160 ;

    param costo:  Genova Ancona Perugia Catania :=
      Verona        9      7       8      20
      Bari         18      8      10       9
      Pescara      14      4       6      13 ;
    ```

**Ottimo: 5520 €.**

| | Genova | Ancona | Perugia | Catania | spedito |
|---|---|---|---|---|---|
| Verona | 180 | | 70 | | 250 / 250 |
| Bari | | 100 | | 160 | 260 / 350 |
| Pescara | | 50 | 150 | | 200 / 200 |

Bari è l'unico stabilimento con capacità residua (90 t), quindi è quello che "paga" la domanda marginale.

### Varianti (esercizi)

| Esercizio | Come si fa in AMPL | Risultato |
|---|---|---|
| **Rotta bloccata** Bari→Catania | `s.t. Blocco: x["Bari","Catania"] = 0;` oppure `fix x["Bari","Catania"] := 0;` | **6800 €** (+1280). Catania viene servita da Pescara a 13 €/t e il resto della rete si riorganizza |
| **Problema bilanciato**: offerta di Pescara a 110 t (totale 710) | `let offerta["Pescara"] := 110;` e vincoli con `=` | **5880 €**. Resta ammissibile perché offerta totale = domanda totale |
| **Capacità sulle rotte** (150 t su ogni rotta) | `param cap_rotta {ORIGINI, DESTINAZIONI} default 150;` e `s.t. Cap {i in ORIGINI, j in DESTINAZIONI}: x[i,j] <= cap_rotta[i,j];` | **5810 €**. Con capacità 120 t: **6270 €** |

!!! note "Perché il costo sale sempre?"
    Ogni variante **aggiunge vincoli** o ne stringe uno: l'insieme ammissibile si restringe e in un problema di minimo l'ottimo non può migliorare. È la stessa logica della generazione di vincoli ([TSP](ampl-tsp.md)).

**Proprietà da ricordare.** La matrice dei vincoli del trasporto è **totalmente unimodulare**. Con offerte e domande intere, l'ottimo del rilassamento continuo è già **intero** e non servono variabili `integer`.

---

## 2 · Produzione con due variabili (anche per via grafica)

!!! example "Problema (esempio mio)"
    Una macchina produce rotoli di tipo **A** (5 t/h) o di tipo **B** (4 t/h) e passa dall'uno all'altro senza tempi di set-up. La settimana prossima è disponibile per **50 ore**. Il magazzino accetta al massimo **200 t di A** e **160 t di B**. Il profitto è 20 €/t per A e 30 €/t per B. Come ripartire le ore?

Variabili: \(h_A, h_B\) = ore dedicate ad A e a B.

\[
\max\ 20\cdot 5\,h_A + 30\cdot 4\,h_B = 100h_A+120h_B \quad\text{s.t.}\quad h_A+h_B\le 50,\quad 5h_A\le 200,\quad 4h_B\le 160,\quad h_A,h_B\ge 0
\]

=== "Modello con dati separati"

    ```ampl
    param resa_A;  param resa_B;          # t/h
    param ore_disp;
    param mag_A;   param mag_B;           # t
    param prof_A;  param prof_B;          # €/t

    var hA >= 0;
    var hB >= 0;

    maximize Profitto: prof_A*resa_A*hA + prof_B*resa_B*hB;
    s.t. Ore:        hA + hB <= ore_disp;
    s.t. MagazzinoA: resa_A*hA <= mag_A;
    s.t. MagazzinoB: resa_B*hB <= mag_B;
    ```

=== "Dati"

    ```ampl
    param resa_A := 5;   param resa_B := 4;
    param ore_disp := 50;
    param mag_A := 200;  param mag_B := 160;
    param prof_A := 20;  param prof_B := 30;
    ```

**Soluzione grafica.** I vertici della regione ammissibile sono \((0,0), (40,0), (40,10), (10,40), (0,40)\). L'obiettivo vale 0, 4000, 5200, **5800**, 4800: l'ottimo è \(h_A=10,\ h_B=40\), con **5800 €**.

| Vincolo | Saturo? | Duale | Lettura |
|---|---|---|---|
| Ore | sì | **100 €/h** | un'ora in più va su A: 5 t × 20 € |
| Magazzino A | no (50 t su 200) | 0 | allargarlo non serve |
| Magazzino B | sì | **5 €/t** | 1 t in più di B costa ¼ h, tolta ad A: +30 − 25 = 5 € |

---

## 3 · Uncapacitated Facility Location (UFL)

Si scelgono quali impianti aprire (costo fisso \(f_j\)) e a quale impianto aperto assegnare ogni cliente (costo \(c_{ij}\)):

\[
\min \sum_j f_j y_j + \sum_i\sum_j c_{ij}x_{ij}\quad\text{s.t.}\quad \sum_j x_{ij}=1\ \ \forall i,\qquad x_{ij}\le y_j\ \ \forall i,j,\qquad y_j\in\{0,1\},\ x_{ij}\ge 0
\]

```ampl
param m integer > 0;                       # clienti
param n integer > 0;                       # siti candidati
param f {1..n} >= 0;                       # costo di apertura
param c {1..m, 1..n} >= 0;                 # costo di servizio

var y {1..n} binary;
var x {1..m, 1..n} >= 0;                   # basta continua: vedi sotto

minimize CostoTotale: sum {j in 1..n} f[j]*y[j] + sum {i in 1..m, j in 1..n} c[i,j]*x[i,j];
s.t. Servizio {i in 1..m}: sum {j in 1..n} x[i,j] = 1;
s.t. Apertura {i in 1..m, j in 1..n}: x[i,j] <= y[j];
```

!!! example "Istanza (esempio mio): 6 clienti, 4 siti"
    | | sito 1 | sito 2 | sito 3 | sito 4 |
    |---|---|---|---|---|
    | **costo fisso** | 14 | 10 | 12 | 9 |
    | cliente 1 | 4 | 9 | 7 | 11 |
    | cliente 2 | 6 | 3 | 8 | 9 |
    | cliente 3 | 9 | 4 | 5 | 10 |
    | cliente 4 | 8 | 7 | 3 | 6 |
    | cliente 5 | 12 | 8 | 6 | 3 |
    | cliente 6 | 7 | 10 | 9 | 4 |

**Ottimo: aprire i siti 2 e 4, costo 48.** I clienti 1, 2, 3 vanno al sito 2, i clienti 4, 5, 6 al sito 4. Il conto: 10 + 9 di costi fissi, più 9 + 3 + 4 + 6 + 3 + 4 di servizio.

Alcune configurazioni a confronto:

| Aperti | {1} | {2} | {3} | {4} | {3,4} | {2,3} | **{2,4}** | {1,4} | tutti |
|---|---|---|---|---|---|---|---|---|---|
| Costo | 60 | 51 | **50** | 52 | 51 | 54 | **48** | 55 | 66 |

!!! tip "Due osservazioni da esame"
    1. **Le euristiche greedy possono sbagliare.** Il miglior sito singolo è il 3 (costo 50). Partendo da {3}, aggiungere un sito non migliora mai: {1,3} = 57, {2,3} = 54, {3,4} = 51. Una greedy "add" si ferma quindi a 50, ma l'ottimo {2,4} = 48 **non contiene** il sito 3.
    2. **La formulazione conta.** Con i vincoli disaggregati \(x_{ij}\le y_j\), il rilassamento continuo di questa istanza dà già **48** con \(y\) intere. Con il vincolo aggregato \(\sum_i x_{ij}\le m\,y_j\), equivalente sugli interi, il rilassamento dà **31,67** con \(y_j\) frazionarie (1/6, 1/3, ...). Il bound è molto più debole e il branch-and-bound lavora molto di più.

**Perché \(x\) può essere continua?** Fissate le \(y\), ogni cliente sceglie **il sito aperto più economico**: il sottoproblema si separa per cliente e ha ottimo intero. Le \(y\) invece devono restare binarie.

**Generare istanze casuali** direttamente in AMPL, utile nella fase sperimentale:

```ampl
param m := 10;  param n := 5;
option randseed 42;                    # seme fisso = istanza riproducibile
let {j in 1..n} f[j] := round(Uniform(5, 15));
let {i in 1..m, j in 1..n} c[i,j] := round(Uniform(5, 25));
```

---

## 4 · Diagnosi di un modello inammissibile

Se nel trasporto l'offerta di Pescara scende a **100 t**, l'offerta totale è 700 t contro una domanda di 710 t. Non esiste soluzione.

1. **Prima del solver**: il `check` nel modello fallisce con un messaggio d'errore quando AMPL genera il modello, cioè al `solve`, prima di chiamare il solver. È il modo più economico per accorgersene.
2. **Dopo il solve**: il solver risponde *infeasible* e `solve_result` vale `"infeasible"`. **I valori delle variabili non vanno letti**: sono quelli dell'ultimo passo dell'algoritmo e solver diversi danno numeri diversi.
3. **Capire quale vincolo "tira"**:
   ```ampl
   display Domanda.lb, Domanda.body, Domanda.ub;   # limite inferiore, valore attuale, limite superiore
   display Offerta.body, Offerta.ub;
   ```
   I vincoli con `body` fuori da `[lb, ub]` indicano dove sta il conflitto. Non è però una diagnosi univoca: dipende dal punto in cui si è fermato il solver.
4. **Rilassare un dato e riprovare**: `let offerta["Pescara"] := 110; solve;`. In alternativa si aggiungono variabili di **scarto** penalizzate nell'obiettivo (domanda non servita a costo alto): il modello resta sempre ammissibile e lo scarto mostra quanto manca e dove.

!!! note "Modelli non lineari"
    Nei modelli non lineari, come il silos della [teoria](../teoria/modelli/06-solutori.md) o il poligono di area massima visto in laboratorio, il solver locale dipende dal **punto iniziale**. Prima del `solve` si danno valori iniziali sensati con `let` o con `var x := ...`. Con un punto iniziale stazionario il solver può fermarsi subito su una soluzione inutile.

---

## 5 · Catena di modelli: l'esercitazione "a staffetta"

Tre gruppi risolvono tre problemi in sequenza e **ciascuno usa come dato il risultato del precedente**:

```mermaid
flowchart LR
  A["Gruppo A · UFL<br/>quali depositi aprire<br/>e chi serve chi"] -- "consegna_A.dat<br/>DEP_APERTI, carico[d]" --> B["Gruppo B · Trasporto<br/>quanto spedire da ogni<br/>stabilimento ai depositi aperti"]
  B -- "consegna_B.dat<br/>Q[p] da produrre" --> C["Gruppo C · Produzione<br/>ore delle linee in<br/>ogni stabilimento"]
  C --> T["Costo totale<br/>A + B + C"]
```

**Scrivere il file per il gruppo successivo** con `printf` (schema mio):

```ampl
# alla fine dello script del gruppo A
printf "set DEP_APERTI :=" > consegna_A.dat;
printf {j in DEPOSITI: y[j] > 0.5} " %s", j > consegna_A.dat;
printf ";\nparam carico :=\n" > consegna_A.dat;
printf {j in DEPOSITI: y[j] > 0.5} "  %s %g\n", j,
       sum {i in CLIENTI} dem[i] * x[i,j] > consegna_A.dat;
printf ";\n" > consegna_A.dat;
close consegna_A.dat;
```

Il gruppo B dichiara nel suo modello `set DEP_APERTI; param carico {DEP_APERTI};` e fa `data consegna_A.dat;`. Le sue variabili sono `s {STABILIMENTI, DEP_APERTI}`. Il gruppo C riceve `Q[p]` e impone `sum {l in LINEE} resa[l]*h[p,l] = Q[p]` con \(h_{pl}\le\) ore massime.

??? question "Le domande di ragionamento (con le mie risposte)"
    - **Perché nel costo del gruppo A compare la domanda del cliente?** Il costo di servizio è proporzionale alle tonnellate trasportate: domanda × distanza × costo per t·km. Senza la domanda, un cliente piccolo e uno grande peserebbero uguale.
    - **Cosa succede togliendo \(x_{ij}\le y_j\)?** I clienti si assegnano a depositi chiusi: nessun deposito viene aperto e il costo è solo quello di servizio minimo. Il modello perde il legame logico apertura–servizio.
    - **Se il costo per t·km raddoppia, i depositi aperti aumentano o diminuiscono?** Tendono ad **aumentare**: il servizio pesa di più rispetto ai costi fissi e conviene avere depositi più vicini ai clienti.
    - **Perché le variabili di B sono indicizzate su `DEP_APERTI` e non su tutti i depositi?** Solo i depositi aperti ricevono merce. Indicizzare su tutti creerebbe variabili inutili e richiederebbe dati (carico) che per i depositi chiusi non esistono.
    - **Se il vincolo di domanda di B diventa \(\ge\)?** Con costi positivi non conviene spedire più del necessario, quindi all'ottimo il vincolo resta soddisfatto con l'uguaglianza.
    - **Quali vincoli di capacità sono saturi, e a cosa serve 1 t di capacità in più?** Lo dicono `Capacita.slack` e `Capacita.dual`. La tonnellata extra conviene darla allo stabilimento con il duale più alto in valore assoluto: è il risparmio per tonnellata.
    - **Perché C può trovarsi con un problema inammissibile, e perché B non poteva accorgersene?** B conosce solo la capacità **di spedizione** degli stabilimenti, non le ore e le rese delle linee. Può quindi chiedere a uno stabilimento più di quanto le sue linee producano in orario ordinario. È il limite delle **decisioni in sequenza**: ogni ottimo locale ignora i vincoli degli altri. Un modello **integrato** (A + B + C insieme) evita il problema e in generale costa meno della somma dei tre ottimi locali.
    - **In che ordine si usano le ore?** Prima la linea con il **costo per tonnellata** (costo orario / resa) più basso, fino al suo massimo, poi la successiva: è un piccolo problema "a zaino frazionario".

!!! info "La regola sull'uso dell'AI"
    In esercitazione si possono usare assistenti AI per scrivere il modello, ma **ogni riga del `.mod` va capita e saputa difendere**. Va tenuto un "diario" degli errori dell'AI trovati e corretti. Gli errori tipici: indici sbagliati, vincoli mancanti, `=` al posto di `<=`, unità di misura incoerenti.

---

??? exam "Verifica"
    **Nel trasporto, perché non servono variabili intere?**
    La matrice dei vincoli è totalmente unimodulare: con termini noti interi tutti i vertici del poliedro sono interi, quindi il simplesso restituisce già una soluzione intera.

    **Nell'UFL, perché la formulazione con \(x_{ij}\le y_j\) è preferibile a \(\sum_i x_{ij}\le m y_j\)?**
    Le due formulazioni hanno le stesse soluzioni intere, ma la prima ha un rilassamento continuo molto più stretto: nell'esempio 48 contro 31,67. Bound migliori significano meno nodi nel branch-and-bound.

    **Un tuo modello risulta inammissibile: come procedi?**
    Si controllano i dati con `check` (somme, coerenze) e si guarda `solve_result`, senza leggere le variabili. Si usano `expand` e `.lb/.body/.ub` per localizzare il conflitto. Poi si rilassano i dati con `let`, oppure si aggiungono variabili di scarto penalizzate per capire quanto manca e dove.
