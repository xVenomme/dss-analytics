# 14 · Tabu Search

!!! abstract "In breve"
    - **Tabu Search** (Glover, 1986): per uscire dai minimi locali, a ogni iterazione mi sposto sulla **migliore soluzione non tabu del vicinato, anche se è peggiore** di quella corrente.
    - Per non girare in tondo uso una **memoria a breve termine**, la **tabu list**: per un certo numero di iterazioni (**tabu tenure**) vieto le mosse che annullano quelle appena fatte. Memorizzo **attributi** (mosse, archi), non soluzioni intere.
    - **Criteri di aspirazione** = quando posso ignorare un divieto (di solito: se la mossa mi dà una soluzione migliore della migliore trovata).
    - Memorie a medio/lungo termine → **intensificazione** e **diversificazione**. Varianti: probabilistica, a soglia, **reattiva**.

*Lezione 16 — mar 27/10/2026*

---

## Perché serve

Nella ricerca locale classica l'unica informazione usata è la soluzione corrente e il suo valore: in un minimo locale ci si ferma. Per **sfuggire** bisogna accettare mosse **peggioranti**, spostandosi abbastanza lontano.

**Il problema**: dal minimo locale \(x\) mi sposto sulla \(y\in N(x)\) che peggiora di meno; ma la migliore soluzione in \(N(y)\) è molto probabilmente proprio \(x\) → **ciclo** \(x\to y\to x\to\dots\)

**La soluzione**: ricordare le ultime mosse e **proibire** per un po' quelle che riportano indietro. Così il vicinato dipende anche dalla storia della ricerca: \(N(x,k)\), dove \(k\) è l'iterazione.

---

## La tabu list (memoria a breve termine)

Coda \(T\) che memorizza informazioni sulle ultime soluzioni visitate.

1. memorizzare le **soluzioni** intere: costoso (nel TSP confrontare due soluzioni costa \(O(n)\), verificare se una soluzione è tabu \(O(n|T|)\));
2. memorizzare **attributi** delle soluzioni, tipicamente le **mosse**: si salvano le ultime \(|T|\) mosse e si **vietano le mosse opposte**.

\(T\) impedisce cicli di lunghezza \(\le |T|\). Memorizzando attributi si può però vietare anche soluzioni **mai visitate** (da qui i criteri di aspirazione).

### Tabu tenure (lunghezza della lista)

| Lista **lunga** | Lista **corta** |
|---|---|
| vincola la ricerca anche quando si è già lontani dalla soluzione → favorisce la **diversificazione** | rischio di **ciclaggio** → favorisce l'**intensificazione** |

Il valore ideale dipende dal problema (e dall'istanza) ma raramente supera **20**. Compromesso: **lunghezza dinamica**.

### Criteri di aspirazione

Una mossa tabu può essere **comunque eseguita** se porta a una soluzione "interessante". Il criterio più usato: **la mossa tabu porta a una soluzione migliore della migliore trovata finora** (*overruling*) — non può essere un ciclo, perché quella soluzione non è mai stata visitata.

```mermaid
flowchart TD
  M[Mossa candidata] --> Q1{Contiene attributi tabu?}
  Q1 -- No --> OK[Ammissibile]
  Q1 -- Sì --> Q2{Soddisfa il criterio di aspirazione?}
  Q2 -- Sì --> OK
  Q2 -- No --> NO[Non ammissibile]
```

### Criteri di arresto

Non ci si ferma più quando non si migliora. Criteri comuni:

- numero massimo di iterazioni \(k_{max}\);
- numero massimo di iterazioni **senza miglioramento** della migliore soluzione;
- si può **certificare** che l'ottimo corrente è globale (es. coincide con un lower bound).

---

## Algoritmo

```text
Tabu Search
  1. scegli x iniziale; x* := x; k := 0; T := vuota
  2. k := k + 1; genera N(x, k)
  3. scegli y in N(x, k), y ≠ x, che minimizza f (o una funzione g)
     tra le mosse NON tabu o che soddisfano l'aspirazione
  4. se f(y) < f(x*): x* := y
  5. inserisci in T la mossa x → y (togli la più vecchia se T è piena); x := y
  6. se il criterio di arresto non è soddisfatto torna a 2, altrimenti restituisci x*
```

Nota il punto 3: ci si sposta su \(y\) **anche se \(f(y)>f(x)\)**. Bisogna sempre conservare \(x^*\), la migliore soluzione incontrata.

Origini: F. Glover, *Future paths for integer programming and links to artificial intelligence* (1986) — conia il termine; P. Hansen, *Steepest ascent/mildest descent* (1986).

---

## Memorie a medio e lungo termine

=== "Intensificazione"
    Esplorare **più a fondo** le zone promettenti. Si basa su una memoria a **medio termine**, es. **memoria di recenza** (*recency*): per quante iterazioni consecutive certi componenti sono rimasti nella soluzione corrente.

    Tipico: **ripartire dalla migliore soluzione** nota e **fissare** i componenti più attraenti; preferire mosse che conservano caratteristiche delle buone soluzioni recenti (penalità per chi le altera). Non sempre serve: spesso la ricerca normale è già abbastanza approfondita.

=== "Diversificazione"
    Le ricerche locali tendono a passare quasi tutto il tempo in una **zona ristretta**. La diversificazione **forza** l'esplorazione di zone nuove. Si basa su una memoria a **lungo termine**, es. **memoria di frequenza**: in quante iterazioni (dall'inizio) ogni componente è stato nella soluzione o coinvolto nelle mosse.

    - **Restart diversification**: forzare componenti **usati raramente** e ripartire da lì;
    - **Continuous diversification**: aggiungere alla funzione obiettivo un termine di **penalità** legato alle frequenze.

---

## Scelte realizzative

### Il vicinato e la raggiungibilità

L'elemento più importante per efficienza ed efficacia è il **vicinato**. Proprietà desiderabile: **raggiungibilità** dell'ottimo — da qualunque soluzione iniziale deve esistere (almeno in teoria) un cammino di mosse fino all'ottimo globale.

**Controesempio — colorazione di grafi**: se le soluzioni sono solo colorazioni **ammissibili** con al più \(k\) colori e la mossa cambia il colore di un nodo mantenendo l'ammissibilità, l'ottimo può **non essere raggiungibile**.

### La funzione da minimizzare

Non sempre conviene minimizzare direttamente \(f\). Nella colorazione l'ottimo è un numero piccolo e vicino a quello della soluzione iniziale: moltissime soluzioni hanno lo **stesso** numero di colori → \(f\) migliora raramente e la ricerca procede **a caso**.

**Rimedio**: si fissa \(k\), si **rilassa** il vincolo (ammettiamo nodi adiacenti con lo stesso colore) e si minimizza \(g(x)\) = **numero di archi monocromatici**. Se \(g(x)=0\) ho una \(k\)-colorazione valida → si prova con \(k-1\).
Vicinato: cambiare il colore di un nodo \(v\) **estremo di un arco monocromatico**; mossa = coppia \((v,r)\); tabu: per \(|T|\) iterazioni è vietato ridare a \(v\) il colore precedente. Ottimi risultati empirici.

---

## Tabu Search per il TSP

Prima versione: Glover 1986. Mossa di base più comune: **2-opt**. Cambiano tabu list e aspirazione:

| Tabu list | Fonte |
|---|---|
| si memorizzano le coppie di archi **cancellati** (o inseriti); è vietato **reinserire** un arco rimosso | Knox 1994 |
| si memorizza il **più leggero** dei due archi rimossi; tabu reinserirlo | Glover 1986 |
| si memorizzano gli **estremi** degli archi | Troyon 1988 |
| se un vertice è stato spostato dalla posizione \(s\) alla \(t\), vietato riportarlo in \(s\) | |

**Aspirazione**: (1) la mossa tabu è ammessa se il ciclo risultante è **migliore dell'ottimo corrente**; (2) (Glover) detta \(A(L)\) la lunghezza del ciclo più corto mai trasformato in un ciclo di lunghezza \(L\) con una mossa, una mossa tabu è ammessa se porta a un ciclo di lunghezza \(\le A(L)\) (molto restrittivo).

??? example "Esempio: la Tabu Search esce da un ottimo locale del 2-opt"
    Istanza simmetrica (distanze euclidee arrotondate):

    |   | A | B | C | D | E | F |
    |---|---|---|---|---|---|---|
    | **A** | – | 9 | 6 | 8 | 7 | 6 |
    | **B** | 9 | – | 3 | 1 | 7 | 8 |
    | **C** | 6 | 3 | – | 3 | 4 | 5 |
    | **D** | 8 | 1 | 3 | – | 7 | 8 |
    | **E** | 7 | 7 | 4 | 7 | – | 2 |
    | **F** | 6 | 8 | 5 | 8 | 2 | – |

    Il tour **A–C–D–B–E–F** (lunghezza 25) è un **ottimo locale per il 2-opt**: nessuna mossa lo migliora, la ricerca locale si fermerebbe. L'ottimo vale 24.
    Tabu search con mossa 2-opt, tabu = vietato reinserire gli archi tolti per 3 iterazioni, aspirazione = migliore del best:

    1. migliore mossa non tabu: togli AC e BE, metti AB e CE → **A–B–D–C–E–F = 25** (mossa **non migliorante**, accettata). Tabu: AC, BE.
    2. togli AB e CD, metti AD e BC → **A–D–B–C–E–F = 24** → nuovo best, è l'**ottimo**. Tabu: AC, BE, AB, CD.
    3. la ricerca continua (es. → 26) ma conserva \(x^*\) = 24 fino al criterio di arresto.

---

## Varianti

- **Probabilistic Tabu Search**: le mosse sono valutate anche con penalità/incentivi tabu e trasformate in **probabilità**; principi: mosse più attraenti → probabilità maggiore; probabilità ridotta per mosse che invertono o ripetono mosse recenti; soglie di aspirazione possono dare probabilità 1.
- **Simple Tabu Thresholding**: alterna una **fase migliorativa** (mosse migliorative scelte in modo probabilistico finché ce ne sono) e una **fase mista** (per \(t\) iterazioni, \(t\) casuale = *tabu timing*, si sceglie probabilisticamente la mossa migliore tra quelle ammissibili).
- **Reactive Tabu Search** (Battiti e Tecchiolli, 1994): ricorda **tutte** le soluzioni visitate (con funzioni **hash** e alberi binari); la tenure parte da 1, **aumenta** quando si rileva un ciclo e **diminuisce** se per un po' non si cicla → la lunghezza si adatta da sola.

!!! quote "Giudizio complessivo"
    La TS è un approccio **ingegneristico** ai grandi problemi di ottimizzazione (non matematicamente elegante), ma da molti considerata la metaeuristica con il **miglior rapporto qualità/sforzo computazionale**.

---

## Verifica

??? exam "Descrivi la Tabu Search: idea, tabu list, aspirazione, arresto."
    Idea: a ogni iterazione ci si sposta sulla migliore soluzione ammissibile del vicinato anche se peggiore, per uscire dai minimi locali. Tabu list: memoria a breve termine delle ultime mosse (attributi), le cui inverse sono vietate per \(|T|\) iterazioni, per evitare cicli. Aspirazione: una mossa tabu è ammessa se porta a una soluzione migliore della migliore trovata. Arresto: iterazioni massime, iterazioni senza miglioramento, ottimalità certificata.

??? exam "Che effetto ha la lunghezza della tabu list?"
    Lunga: più diversificazione ma rischio di vincolare inutilmente la ricerca. Corta: più intensificazione ma rischio di ciclaggio. Valori tipici ≤ 20; si può usare una lunghezza dinamica o reattiva.

??? exam "Perché si memorizzano attributi e non soluzioni? Che conseguenza ha?"
    Memorizzare e confrontare soluzioni intere è costoso; gli attributi (mosse, archi) sono compatti e veloci da controllare. Conseguenza: si possono vietare anche soluzioni mai visitate, da cui la necessità dei criteri di aspirazione.

??? exam "Differenza tra intensificazione e diversificazione. Come si realizzano?"
    Intensificazione: esplorare meglio zone promettenti (memoria di recenza, ripartire dalla migliore soluzione fissando componenti buoni). Diversificazione: spostarsi in zone inesplorate (memoria di frequenza, restart con componenti poco usati, penalità sulle frequenze nella funzione obiettivo).

??? exam "Come si applica la TS alla colorazione di grafi?"
    Si fissa k e si minimizza il numero di archi monocromatici (rilassando l'ammissibilità); mossa = cambiare colore a un estremo di un arco monocromatico; tabu = non ridare al nodo il colore precedente per |T| iterazioni. Quando si arriva a 0, si diminuisce k.

??? exam "Che cos'è la Reactive Tabu Search?"
    Variante (Battiti e Tecchiolli 1994) che memorizza tutte le soluzioni visitate con hashing e adatta automaticamente la tabu tenure: la aumenta quando rileva ripetizioni (cicli) e la diminuisce quando non ne rileva.
