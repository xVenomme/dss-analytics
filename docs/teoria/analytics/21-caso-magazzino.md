# 21 · Caso reale: order batching e routing in magazzino

!!! abstract "In breve"
    - Contesto: grande e-commerce (caso **Blue Tomato**, Pferschy e Schauer, Univ. di Graz). Gli operatori raccolgono a mano gli articoli degli ordini (**order picking**) spingendo un carrello.
    - Due problemi:
        - **order batching** = raggruppo gli ordini in **picklist** rispettando la capacità del carrello, senza spezzare un ordine;
        - **routing** = giro più corto per raccogliere gli articoli di una picklist → è un **TSP**.
    - Cosa lo rende difficile: magazzino non standard su due piani, stoccaggio **caotico** (lo stesso articolo sta in **più posizioni** → devo anche scegliere quale visitare).
    - Soluzione: **batching euristico con zone dinamiche** + routing con **inserimento** (farthest/cheapest) e **k-opt**, praticamente all'ottimo del TSP.
    - Risultato: percorsi totali ridotti di circa **un terzo**.

*Lezioni 22–23 — mer 18/11 e mar 24/11/2026. Approfondimento: Pferschy e Schauer, Electronic Notes in Discrete Mathematics, 2018.*

---

## Il contesto

- E-commerce di articoli sportivi con centinaia di migliaia di prodotti, un unico magazzino con struttura **irregolare** (ampliamenti successivi, **due piani**, ascensori, aree speciali).
- **Picking manuale**: l'operatore riceve una **picklist** con un certo numero di ordini, gira con un carrello che ha uno **scomparto per ordine**, preleva gli articoli (tracciati con codice a barre) e li porta al **checkout**.
- **Stoccaggio caotico**: gli articoli in arrivo si mettono dove c'è posto → lo stesso articolo si trova in **più posizioni** \(L_i\subseteq L\).
- Ogni mattina arrivano migliaia di ordini, molto **piccoli** (in media circa 2 articoli; molti con un solo articolo); ordini con **priorità/scadenze** diverse.

!!! note "Perché conta"
    Il picking è più della **metà** dei costi operativi di un magazzino; con la crescita dell'e-commerce la letteratura su batching e routing è esplosa. I problemi sono in generale **NP-difficili**; il routing è polinomiale solo per layout regolari (corridoi paralleli con uno o due corridoi trasversali: Ratliff e Rosenthal 1983).

---

## I due problemi

| | Order batching | Routing |
|---|---|---|
| **dati** | tutti gli ordini del giorno | una picklist |
| **decisione** | partizione degli ordini in **picklist** (+ quale posizione usare per ogni articolo) | **giro più corto** dal punto di partenza al checkout che visita le posizioni scelte |
| **vincoli** | al più \(O_{max}\) ordini e \(A_{max}\) articoli per picklist; **un ordine non si divide** | ogni posizione visitata |
| **natura** | problema di partizionamento (difficile) | **TSP** (cammino) su poche decine di nodi |

**Obiettivo globale**: minimizzare la **lunghezza totale** dei giri di tutti gli operatori nella giornata.
**Scelta chiave**: la posizione da cui prelevare un articolo si decide **già nel batching** → il routing lavora su un insieme di posizioni fisse.

**Modello a grafo**: il magazzino è un **grafo semplificato**: non ogni posizione ha un nodo (posizioni dello stesso scaffale a varie altezze e posizioni vicine sono accorpate); gli algoritmi lavorano sul grafo → facili da adattare a cambi di layout.

---

## Situazione iniziale

- **Batching a zone fisse**: il magazzino è diviso in poche zone fisse; si cerca di processare ogni ordine in una sola zona; gli ordini che attraversano più zone sono rimandati e finiscono in giri "cross-zona" molto lunghi.
- **Routing fisso a S** (*S-shape*) lungo i corridoi principali, con deviazioni nei corridoi laterali.

**Difetti**: si ignorano le posizioni alternative degli articoli più adatte al giro; le zone fisse escludono buone combinazioni; i giri fissi non sono ottimizzati.

---

## Il nuovo algoritmo di batching

1. **Lista di priorità** degli ordini: scadenze, date di rilascio, "complessità" (articoli molto distanti), numero di articoli (gli ordini **mono-articolo** sono facili da combinare: vanno **dosati** e non consumati troppo presto).
2. Si costruiscono **più picklist in parallelo**.
3. **Zone dinamiche**: una picklist si apre con il primo ordine della lista; le posizioni dei suoi articoli definiscono una **zona** (es. il corridoio verticale con quelli adiacenti a destra e sinistra, regole diverse per i piani e per i bordi); si aggiungono ordini i cui articoli stanno nella zona.
4. **Scelta della posizione** di ogni articolo con priorità: piano terra prima del primo piano, evitare le aree speciali, preferire certi corridoi.
5. **Zone che si allargano** a fine giornata: osservando che gli ordini "brutti" restavano per ultimi e producevano giri pessimi, man mano che restano meno ordini si aggiungono corridoi alla zona, fino a tutto il magazzino.

Il batching **non** usa un algoritmo di routing (valuta le picklist con la zona).

---

## Il routing

È un **TSP** su al più qualche decina di posizioni: un solutore esatto lo risolve in fretta, ma richiede **licenza commerciale e manutenzione** → si sceglie un'**euristica** (vedi [costruttive](../euristiche/12-costruttive.md) e [ricerca locale](../euristiche/13-ricerca-locale.md)):

- **Farthest insertion**: si parte dalle due posizioni più lontane; si sceglie la posizione più lontana dal giro e la si inserisce nel modo più economico; si itera.
- **Cheapest insertion**: si inserisce la posizione con il **minimo costo di inserimento**; si itera.
- **Miglioramento k-opt**: si tolgono \(k\) archi e si provano tutte le riconnessioni; se si migliora si accetta, altrimenti si aumenta \(k\).

**Risultato**: rispetto al TSP ottimo, le euristiche di inserimento + k-opt perdono **circa l'1%**, mentre i giri a S originali erano molto peggiori (oltre il 20%) → **non conviene** investire in un solutore esatto.

---

## Risultati complessivi

Confronto su giornate reali di quattro combinazioni: (picklist originali | nuovo batching) × (giri originali | nuovo routing).

- Il **solo nuovo routing** e il **solo nuovo batching** danno ciascuno risparmi importanti.
- **Batching + routing nuovi**: percorso totale ridotto di circa **un terzo** (decine di km al giorno in meno).
- Gli algoritmi sono stati integrati nel sistema di gestione del magazzino.

!!! tip "Lezioni per un DSS"
    Scomporre un problema complesso (batching + routing) in sottoproblemi; usare euristiche semplici e **robuste** quando il guadagno di un metodo esatto non vale il costo; modellare il layout con un **grafo** per adattarsi ai cambiamenti; validare sui **dati storici** confrontando con la pratica corrente.

---

## Verifica

??? exam "Quali sono i due problemi di ottimizzazione nel caso del magazzino e come si collegano?"
    Order batching (partizionare gli ordini in picklist rispettando capacità in ordini e articoli, senza dividere gli ordini, scegliendo anche la posizione di ogni articolo) e routing (TSP su ogni picklist). Il batching determina le posizioni da visitare, il routing la lunghezza dei giri; l'obiettivo comune è la lunghezza totale.

??? exam "Quali caratteristiche rendono il magazzino non standard?"
    Layout irregolare su due piani con ascensori e aree speciali, e stoccaggio caotico: lo stesso articolo è in più posizioni e bisogna scegliere quale visitare.

??? exam "Come funziona il batching a zone dinamiche?"
    Ordini ordinati per priorità; ogni picklist si apre con il primo ordine e la zona è definita dalle posizioni dei suoi articoli (più corridoi adiacenti); si aggiungono ordini compatibili con la zona e con la capacità; le zone si allargano verso fine giornata per smaltire gli ordini difficili; gli ordini mono-articolo vengono dosati.

??? exam "Perché per il routing si è scelta un'euristica e non un solutore esatto?"
    Il TSP sulle picklist è piccolo e risolvibile all'ottimo, ma un solutore commerciale ha costi di licenza e manutenzione; le euristiche di inserimento con k-opt sono a circa l'1% dall'ottimo, quindi il guadagno non giustifica il costo.
