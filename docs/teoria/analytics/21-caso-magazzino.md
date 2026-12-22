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

- E-commerce di articoli sportivi con centinaia di migliaia di prodotti e un unico magazzino dalla struttura **irregolare** (ampliato più volte, **due piani**, ascensori, aree speciali).
- **Picking manuale**: l'operatore riceve una **picklist** con un certo numero di ordini e gira con un carrello che ha uno **scomparto per ordine**. Preleva gli articoli (codice a barre) e li porta al **checkout**.
- **Stoccaggio caotico**: la merce in arrivo va dove c'è posto → lo stesso articolo si trova in **più posizioni** \(L_i\subseteq L\).
- Ogni mattina arrivano migliaia di ordini, molto **piccoli** (in media circa 2 articoli, molti con uno solo), con **priorità/scadenze** diverse.

!!! note "Perché conta"
    - Il picking vale più della **metà** dei costi operativi di un magazzino; con la crescita dell'e-commerce gli studi su batching e routing sono esplosi.
    - I problemi sono in generale **NP-difficili**. Il routing è polinomiale solo con layout regolari (corridoi paralleli con uno o due corridoi trasversali: Ratliff e Rosenthal 1983).

---

## I due problemi

| | Order batching | Routing |
|---|---|---|
| **dati** | tutti gli ordini del giorno | una picklist |
| **cosa decido** | come dividere gli ordini in **picklist** (+ da quale posizione prendere ogni articolo) | il **giro più corto** dal punto di partenza al checkout che passa dalle posizioni scelte |
| **vincoli** | al più \(O_{max}\) ordini e \(A_{max}\) articoli per picklist; **un ordine non si spezza** | visitare ogni posizione |
| **che problema è** | partizionamento (difficile) | **TSP** (cammino) su poche decine di nodi |

**Obiettivo globale**: minimizzare la **lunghezza totale** dei giri di tutti gli operatori nella giornata.
**Scelta chiave**: la posizione da cui prendere ogni articolo la decido **già nel batching** → il routing lavora su posizioni fisse.

**Modello a grafo**: il magazzino diventa un **grafo semplificato**. Non tutte le posizioni hanno un nodo: le posizioni dello stesso scaffale (a varie altezze) e quelle vicine sono accorpate. Gli algoritmi lavorano sul grafo → facili da adattare se il layout cambia.

---

## Situazione iniziale

- **Batching a zone fisse**: il magazzino è diviso in poche zone fisse e ogni ordine si cerca di farlo in una sola zona. Gli ordini che attraversano più zone vengono rimandati e finiscono in giri "cross-zona" lunghissimi.
- **Routing fisso a S** (*S-shape*) lungo i corridoi principali, con deviazioni nei corridoi laterali.

**Cosa non va**:

- si ignorano le posizioni alternative degli articoli, che potrebbero accorciare il giro;
- le zone fisse escludono buone combinazioni di ordini;
- i giri fissi non sono ottimizzati.

---

## Il nuovo algoritmo di batching

1. **Lista di priorità** degli ordini, in base a: scadenze, date di rilascio, "complessità" (articoli molto lontani tra loro), numero di articoli. Occhio agli ordini **mono-articolo**: sono facili da combinare, quindi vanno **dosati** e non consumati troppo presto.
2. Costruisco **più picklist in parallelo**.
3. **Zone dinamiche**: apro una picklist con il primo ordine della lista; le posizioni dei suoi articoli definiscono una **zona** (es. il suo corridoio più quelli adiacenti a destra e sinistra, con regole diverse per i piani e per i bordi). Poi aggiungo ordini i cui articoli stanno nella zona.
4. **Scelta della posizione** di ogni articolo, con priorità: piano terra prima del primo piano, evitare le aree speciali, preferire certi corridoi.
5. **Zone che si allargano** a fine giornata. Si era visto che gli ordini "brutti" restavano per ultimi e davano giri pessimi → man mano che restano meno ordini aggiungo corridoi alla zona, fino a tutto il magazzino.

--8<-- "fig/zona.svg"

Il batching **non** chiama un algoritmo di routing: valuta le picklist con la zona.

---

## Il routing

È un **TSP** su al più qualche decina di posizioni. Un solutore esatto lo risolverebbe in fretta, ma vuole **licenza commerciale e manutenzione** → si sceglie un'**euristica** (vedi [costruttive](../euristiche/12-costruttive.md) e [ricerca locale](../euristiche/13-ricerca-locale.md)):

- **Farthest insertion**: parto dalle due posizioni più lontane; prendo la posizione più lontana dal giro e la inserisco dove costa meno; ripeto.
- **Cheapest insertion**: inserisco la posizione con il **minimo costo di inserimento**; ripeto.
- **Miglioramento k-opt**: tolgo \(k\) archi e provo tutte le riconnessioni; se migliora accetto, altrimenti aumento \(k\).

**Risultato**: rispetto al TSP ottimo, inserimento + k-opt perdono **circa l'1%**; i giri a S di prima erano molto peggio (oltre il 20%) → **non conviene** investire in un solutore esatto.

---

## Risultati complessivi

Confronto su giornate reali di quattro combinazioni: (picklist originali | nuovo batching) × (giri originali | nuovo routing).

- Percorso medio giornaliero ridotto, nei quattro giorni di test: solo batching nuovo o solo routing nuovo tra **8% e 20%**, tutti e due insieme tra **31% e 37%**.
- Già **solo il nuovo routing** o **solo il nuovo batching** danno risparmi importanti.
- **Batching + routing nuovi**: percorso totale ridotto di circa **un terzo** (decine di km al giorno in meno).
- Gli algoritmi sono stati integrati nel sistema di gestione del magazzino.

!!! tip "Lezioni per un DSS"
    - Spezzare un problema complesso (batching + routing) in sottoproblemi.
    - Usare euristiche semplici e **robuste** quando il guadagno di un metodo esatto non vale il suo costo.
    - Modellare il layout con un **grafo**, così ci si adatta ai cambiamenti.
    - Validare sui **dati storici**, confrontando con quello che si faceva prima.

---

## Verifica

??? exam "Quali sono i due problemi di ottimizzazione nel caso del magazzino e come si collegano?"
    Order batching (dividere gli ordini in picklist rispettando la capacità in ordini e articoli, senza spezzare gli ordini, e scegliere da quale posizione prendere ogni articolo) e routing (TSP su ogni picklist). Il batching decide quali posizioni visitare, il routing quanto sono lunghi i giri; l'obiettivo comune è la lunghezza totale.

??? exam "Quali caratteristiche rendono il magazzino non standard?"
    Layout irregolare su due piani con ascensori e aree speciali, e stoccaggio caotico: lo stesso articolo sta in più posizioni e devo scegliere quale visitare.

??? exam "Come funziona il batching a zone dinamiche?"
    Ordino gli ordini per priorità. Ogni picklist si apre con il primo ordine e la zona la definiscono le posizioni dei suoi articoli (più i corridoi adiacenti). Aggiungo ordini compatibili con la zona e con la capacità. Verso fine giornata le zone si allargano per smaltire gli ordini difficili. Gli ordini mono-articolo li uso con parsimonia, senza esaurirli subito.

??? exam "Perché per il routing si è scelta un'euristica e non un solutore esatto?"
    Il TSP di una picklist è piccolo e si risolverebbe all'ottimo, ma un solutore commerciale ha costi di licenza e manutenzione. Inserimento + k-opt stanno a circa l'1% dall'ottimo, quindi il guadagno non giustifica il costo.
