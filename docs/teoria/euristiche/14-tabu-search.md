# 14 · Tabu Search

!!! abstract "In breve"
    - **Tabu Search** (Glover, 1986): per uscire dai minimi locali, a ogni iterazione mi sposto sulla **migliore soluzione non tabu del vicinato, anche se è peggiore** di quella corrente.
    - Per non girare in tondo uso una **memoria a breve termine**, la **tabu list**: per un certo numero di iterazioni (**tabu tenure**) vieto le mosse che annullano quelle appena fatte. Memorizzo **attributi** (mosse, archi), non soluzioni intere.
    - **Criteri di aspirazione** = quando posso ignorare un divieto (di solito: se la mossa mi dà una soluzione migliore della migliore trovata).
    - Memorie a medio/lungo termine → **intensificazione** e **diversificazione**. Varianti: probabilistica, a soglia, **reattiva**.

*Lezione 16 — mar 27/10/2026*

---

## Perché serve

Nella ricerca locale classica uso solo la soluzione corrente e il suo valore: arrivato in un minimo locale mi fermo. Per **scappare** devo accettare mosse **che peggiorano**, e allontanarmi abbastanza.

**Il problema**: dal minimo locale \(x\) mi sposto sul vicino \(y\) che peggiora di meno. Ma il miglior vicino di \(y\) è molto probabilmente proprio \(x\) → torno indietro → **ciclo** \(x\to y\to x\to\dots\)

**La soluzione**: mi ricordo le ultime mosse e **vieto** per un po' quelle che mi riportano indietro.
Così il vicinato dipende anche dalla storia: lo scrivo \(N(x,k)\), dove \(k\) è l'iterazione.

---

## La tabu list (memoria a breve termine)

Tabu list \(T\) = coda con informazioni sulle ultime soluzioni visitate. Due modi di riempirla:

1. salvo le **soluzioni** intere → costoso: nel TSP confrontare due soluzioni costa \(O(n)\), controllare se una soluzione è tabu costa \(O(n|T|)\);
2. salvo **attributi** delle soluzioni, di solito le **mosse**: tengo le ultime \(|T|\) mosse e **vieto le mosse opposte**. È la scelta usata in pratica.

Da ricordare:

- \(T\) impedisce i cicli di lunghezza \(\le |T|\);
- salvando attributi posso vietare anche soluzioni **mai visitate** → per questo servono i criteri di aspirazione.

### Tabu tenure (lunghezza della lista)

| Lista **lunga** | Lista **corta** |
|---|---|
| vincola la ricerca anche quando sono già lontano → spinge la **diversificazione** | rischio di **ciclare** → spinge l'**intensificazione** |

Il valore giusto dipende dal problema (e dall'istanza), ma raramente supera **20**. Compromesso: **lunghezza dinamica**.

### Criteri di aspirazione

Una mossa tabu la faccio **lo stesso** se porta a una soluzione "interessante".
Criterio più usato: **la mossa tabu porta a una soluzione migliore della migliore trovata finora** (*overruling*). Non può essere un ciclo: quella soluzione non l'ho mai vista.

```mermaid
flowchart TD
  M[Mossa candidata] --> Q1{Contiene attributi tabu?}
  Q1 -- No --> OK[Ammissibile]
  Q1 -- Sì --> Q2{Soddisfa il criterio di aspirazione?}
  Q2 -- Sì --> OK
  Q2 -- No --> NO[Non ammissibile]
```

### Criteri di arresto

Qui non mi fermo più quando non miglioro. Criteri tipici:

- numero massimo di iterazioni \(k_{max}\);
- numero massimo di iterazioni **senza migliorare** la migliore soluzione;
- posso **certificare** che la soluzione è ottima (es. coincide con un lower bound).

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

Occhio al punto 3: mi sposto su \(y\) **anche se \(f(y)>f(x)\)**. Per questo devo sempre tenermi da parte \(x^*\), la migliore soluzione vista.

Origini: F. Glover, *Future paths for integer programming and links to artificial intelligence* (1986), che conia il termine; P. Hansen, *Steepest ascent/mildest descent* (1986).

---

## Memorie a medio e lungo termine

=== "Intensificazione"
    = esplorare **più a fondo** le zone promettenti. Uso una memoria a **medio termine**, per esempio la **memoria di recenza** (*recency*): per quante iterazioni di fila certi componenti sono rimasti nella soluzione corrente.

    Cosa faccio in pratica:

    - **riparto dalla migliore soluzione** nota e **fisso** i componenti più "attraenti";
    - preferisco le mosse che conservano le caratteristiche delle buone soluzioni recenti (penalità per chi le cambia).

    Non sempre serve: spesso la ricerca normale scava già abbastanza.

=== "Diversificazione"
    Le ricerche locali tendono a passare quasi tutto il tempo in una **zona ristretta**. La diversificazione mi **costringe** a esplorare zone nuove. Uso una memoria a **lungo termine**, per esempio la **memoria di frequenza**: in quante iterazioni (dall'inizio) ogni componente è stato nella soluzione o è stato mosso.

    - **Restart diversification**: forzo nella soluzione componenti **usati raramente** e riparto da lì;
    - **Continuous diversification**: aggiungo alla funzione obiettivo una **penalità** legata alle frequenze.

---

## Scelte realizzative

### Il vicinato e la raggiungibilità

L'elemento più importante per efficienza ed efficacia è il **vicinato**. Proprietà che vorrei: **raggiungibilità** dell'ottimo = da qualunque soluzione iniziale esiste (almeno in teoria) una sequenza di mosse che arriva all'ottimo globale.

**Controesempio — colorazione di grafi**: se ammetto solo colorazioni **ammissibili** con al più \(k\) colori, e la mossa cambia il colore di un nodo restando ammissibile, l'ottimo può **non essere raggiungibile**.

### La funzione da minimizzare

Non sempre conviene minimizzare direttamente \(f\).
Esempio colorazione: l'ottimo è un numero piccolo e vicino a quello di partenza; tantissime soluzioni hanno lo **stesso** numero di colori → \(f\) cambia di rado e la ricerca va **a caso**.

**Rimedio**:

1. fisso \(k\) e **rilasso** il vincolo: ammetto nodi adiacenti con lo stesso colore;
2. minimizzo \(g(x)\) = **numero di archi monocromatici**;
3. se arrivo a \(g(x)=0\) ho una \(k\)-colorazione valida → riprovo con \(k-1\).

Dettagli: vicinato = cambio colore a un nodo \(v\) **estremo di un arco monocromatico**; mossa = coppia \((v,r)\); tabu = per \(|T|\) iterazioni non posso ridare a \(v\) il colore che aveva prima. Ottimi risultati in pratica.

---

## Tabu Search per il TSP

Prima versione: Glover 1986. Mossa di base più usata: **2-opt**. Quello che cambia tra le versioni è come si fanno tabu list e aspirazione:

| Tabu list | Fonte |
|---|---|
| salvo le coppie di archi **cancellati** (o inseriti); vietato **rimettere** un arco tolto | Knox 1994 |
| salvo il **più corto** dei due archi tolti; vietato rimetterlo | Glover 1986 |
| salvo gli **estremi** degli archi | Troyon 1988 |
| se un vertice è stato spostato dalla posizione \(s\) alla \(t\), vietato riportarlo in \(s\) | |

**Aspirazione**:

1. la mossa tabu si fa se il ciclo che ottengo è **migliore dell'ottimo corrente**;
2. (Glover) sia \(A(L)\) la lunghezza del ciclo più corto mai trasformato con una mossa in un ciclo lungo \(L\); una mossa tabu è ammessa se porta a un ciclo di lunghezza \(\le A(L)\). Molto restrittivo.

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

    Il tour **A–C–D–B–E–F** (lunghezza 25) è un **ottimo locale per il 2-opt**: nessuna mossa lo migliora, la ricerca locale si fermerebbe qui. L'ottimo vale 24.
    Tabu search con mossa 2-opt; tabu = vietato rimettere gli archi tolti per 3 iterazioni; aspirazione = migliore del best.

    1. Migliore mossa non tabu: tolgo AC e BE, metto AB e CE → **A–B–D–C–E–F = 25** (mossa **che non migliora**, ma la accetto). Tabu: AC, BE.
    2. Tolgo AB e CD, metto AD e BC → **A–D–B–C–E–F = 24** → nuovo best, ed è l'**ottimo**. Tabu: AC, BE, AB, CD.
    3. La ricerca continua (es. → 26) ma tengo \(x^*\) = 24 fino al criterio di arresto.

---

## Varianti

- **Probabilistic Tabu Search**: valuto le mosse (anche con penalità e incentivi tabu) e le trasformo in **probabilità**:
    - mosse più attraenti → probabilità più alta;
    - mosse che annullano o ripetono mosse recenti → probabilità più bassa;
    - le soglie di aspirazione possono dare probabilità 1.
- **Simple Tabu Thresholding**: alterno due fasi:
    - **fase migliorativa**: scelgo in modo probabilistico tra le mosse che migliorano, finché ce ne sono;
    - **fase mista**: per \(t\) iterazioni (\(t\) casuale, *tabu timing*) scelgo in modo probabilistico la mossa migliore tra quelle ammissibili.
- **Reactive Tabu Search** (Battiti e Tecchiolli, 1994): si ricorda **tutte** le soluzioni visitate (con funzioni **hash** e alberi binari). La tenure parte da 1, **cresce** quando trova un ciclo e **cala** se per un po' non cicla → la lunghezza si regola da sola.

!!! quote "Giudizio complessivo"
    La TS è un approccio **ingegneristico** ai grandi problemi di ottimizzazione (non elegante dal punto di vista matematico), ma per molti è la metaeuristica con il **miglior rapporto qualità/sforzo di calcolo**.

---

## Verifica

??? exam "Descrivi la Tabu Search: idea, tabu list, aspirazione, arresto."
    Idea: a ogni iterazione mi sposto sulla migliore soluzione ammissibile del vicinato anche se è peggiore, per uscire dai minimi locali. Tabu list: memoria a breve termine delle ultime mosse (attributi); le mosse inverse sono vietate per \(|T|\) iterazioni, così non ciclo. Aspirazione: una mossa tabu si fa se porta a una soluzione migliore della migliore trovata. Arresto: numero massimo di iterazioni, iterazioni senza miglioramento, ottimalità certificata.

??? exam "Che effetto ha la lunghezza della tabu list?"
    Lunga: più diversificazione ma rischio di bloccare la ricerca senza motivo. Corta: più intensificazione ma rischio di ciclare. Valori tipici ≤ 20; si può usare una lunghezza dinamica o reattiva.

??? exam "Perché si memorizzano attributi e non soluzioni? Che conseguenza ha?"
    Salvare e confrontare soluzioni intere costa troppo; gli attributi (mosse, archi) sono piccoli e veloci da controllare. Conseguenza: posso vietare anche soluzioni mai visitate, e per questo servono i criteri di aspirazione.

??? exam "Differenza tra intensificazione e diversificazione. Come si realizzano?"
    Intensificazione: esplorare meglio le zone promettenti (memoria di recenza, ripartire dalla migliore soluzione fissando i componenti buoni). Diversificazione: andare in zone non ancora esplorate (memoria di frequenza, restart con componenti poco usati, penalità sulle frequenze nella funzione obiettivo).

??? exam "Come si applica la TS alla colorazione di grafi?"
    Fisso k e minimizzo il numero di archi monocromatici (rilassando l'ammissibilità). Mossa = cambio colore a un estremo di un arco monocromatico; tabu = non ridare al nodo il colore di prima per |T| iterazioni. Quando arrivo a 0 provo con k − 1.

??? exam "Che cos'è la Reactive Tabu Search?"
    Variante di Battiti e Tecchiolli (1994) che si ricorda tutte le soluzioni visitate con l'hashing e regola da sola la tabu tenure: la allunga quando trova ripetizioni (cicli) e la accorcia quando non ne trova.
