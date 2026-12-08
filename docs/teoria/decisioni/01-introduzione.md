# 1 · Introduzione ai DSS e al Business Analytics

!!! abstract "In breve"
    Un **DSS** (Decision Support System) raccoglie, organizza e integra informazioni per **suggerire** al decisore le azioni più adatte. Il **Business Analytics** usa dati, statistica, modelli matematici e IT per prendere decisioni migliori e basate sui fatti. Le tre forme di analytics sono **descrittiva** (cosa è successo), **predittiva** (cosa potrebbe succedere) e **prescrittiva** (cosa conviene fare). La **Ricerca Operativa** è il cuore della parte prescrittiva.

*Lezione 1 — mar 22/9/2026*

---

## Struttura del corso e dell'esame

| Modulo | CFU | Verifica |
|---|---|---|
| Decision Support Systems and Analytics | 6 | **prova scritta, soprattutto domande aperte** + **tesina** |
| Laboratorio di Metodi Decisionali | 3 | progetto di ottimizzazione (implementazione) |

I due moduli si possono sostenere anche separatamente. Vedi la pagina [Esame](../../esame/index.md).

---

## Che cos'è un DSS

Un DSS è un sistema informatico che **raccoglie, organizza, interpreta e integra in modo automatico** le informazioni necessarie per **consigliare** le azioni più appropriate, sia per decisioni **strategiche** sia per decisioni **tattiche/operative**.

- Le definizioni si sono evolute dagli anni '70 a oggi (vedi [lezione 3](03-dss.md)).
- Oggi contano, oltre all'interfaccia *user-friendly*, le capacità **"intelligenti"** del sistema (modelli, ottimizzazione, apprendimento).
- Obiettivo del corso: imparare gli strumenti teorici e metodologici per **modellare le decisioni** e per scegliere le strategie di supporto migliori rispetto agli obiettivi.

!!! note "Il DSS supporta, non sostituisce"
    La decisione finale resta all'essere umano: il DSS fornisce alternative, valutazioni, soluzioni ottime o buone, analisi *what-if*.

---

## Business Analytics (BA)

**Definizione operativa.** Il BA è l'uso di **dati**, **information technology**, **analisi statistiche**, **metodi quantitativi** e **modelli matematici/informatici** per aiutare i manager a capire meglio le proprie attività e a prendere **decisioni migliori basate sui fatti**.

In pratica le aziende usano dati interni (generati dalle proprie operazioni) o pubblici per:

- risolvere problemi aziendali;
- monitorare le prestazioni chiave (KPI);
- trovare nuove opportunità di crescita;
- migliorare il servizio ai clienti.

Strumenti tipici: esplorazione e visualizzazione dei dati, dashboard integrate, modelli statistici e di ottimizzazione. Con i **big data** servono grande potenza di calcolo per accesso e analisi.

**Esempi di settori**

| Settore | Uso tipico del BA |
|---|---|
| Banche | previsione e prevenzione delle frodi |
| Manifattura | pianificazione della produzione, acquisti, scorte |
| Retail | raccomandazione prodotti, ottimizzazione promozioni |
| Farmaceutica | ridurre il *time-to-market* dei farmaci |
| Turismo / tempo libero | analisi vendite storiche, comportamento clienti, orari e prenotazioni |
| Compagnie aeree, hotel | **prezzi dinamici** per massimizzare i ricavi (*revenue management*) |

### Le tre analitiche

```mermaid
flowchart LR
  D[Dati] --> A1["Descrittiva<br/>Cosa è successo?"]
  A1 --> A2["Predittiva<br/>Cosa potrebbe succedere?"]
  A2 --> A3["Prescrittiva<br/>Cosa dovremmo fare?"]
  A3 --> DEC[Decisione]
```

=== "Descrittiva"

    - **Riassume, organizza e presenta** i dati: centralità (media, mediana), dispersione (varianza), forma della distribuzione, grafici.
    - Serve a comunicare i dati anche a non esperti e a **formulare ipotesi**.
    - **Limite:** non permette conclusioni causali né previsioni.
    - Processo: raccolta e preparazione → esplorazione → visualizzazione → interpretazione e comunicazione.

=== "Predittiva"

    - Risponde a: *"cosa potrebbe accadere in un certo scenario?"*
    - Usa **machine learning** e **modelli statistici** su dati storici e attuali.
    - Processo: raccolta → pulizia/organizzazione → applicazione dei modelli (pattern, correlazioni) → **test e validazione** → integrazione nei processi decisionali.
    - Approfondimento: [lezione 24](../analytics/24-predictive.md).

=== "Prescrittiva"

    - Risponde a: *"cosa dovremmo fare?"*
    - Combina previsioni e **ottimizzazione** per individuare le **azioni ottime**.
    - **Modello prescrittivo**: rappresentazione matematico-statistica di un problema decisionale che trova le azioni ottime per un obiettivo, tenendo conto di **vincoli** e **variabili**.
    - È il terreno della Ricerca Operativa: tutto il blocco [Modelli](../modelli/index.md) e [Euristiche](../euristiche/index.md).

### Benefici del BA

- decisioni **più informate** e più rapide;
- **vista unificata** delle informazioni aziendali;
- miglior **servizio ai clienti** → vantaggio competitivo.

---

## Ricerca Operativa vs Analytics

| | Analytics | Ricerca Operativa |
|---|---|---|
| Definizione (INFORMS, parafrasata) | processo scientifico che trasforma i **dati** in informazioni per decidere meglio | applicazione di metodi scientifici e matematici all'analisi di **sistemi complessi** |
| Punto di partenza | i **dati** | il **modello** del problema |
| Domanda | che cosa succederà? | che cosa conviene fare? |

Sono **complementari**: insieme coprono il percorso *dati → previsione → decisione*.

---

## Il contesto: il "diluvio di dati"

Perché il supporto alle decisioni è diventato centrale:

- CPU e memorie sempre più potenti ed economiche, **cloud** e **GPU** su richiesta;
- sensori, IoT, dispositivi personali, connettività diffusa, **dati in streaming**;
- enormi quantità di dati digitali: transazioni, avanzamento ordini, navigazione web e app, sensori industriali, carte fedeltà, carte di credito, dati geografici (GIS).

!!! warning "Il vero problema"
    I dati **non mancano**: mancano quelli **significativi e pertinenti**. Estrarre il segnale dal rumore è la vera sfida.

---

## Dati, informazioni, conoscenza

| Livello | Definizione | Esempio (grande distribuzione) |
|---|---|---|
| **Dati** | codifica strutturata delle **transazioni** tra due o più entità | gli scontrini: punto vendita, cliente, articoli |
| **Informazioni** | risultato dell'**elaborazione** dei dati, con un **significato** per chi le riceve (dipende dal contesto) | quanti titolari di carta fedeltà hanno ridotto la spesa mensile di oltre il 20% negli ultimi 3 mesi |
| **Conoscenza** | informazioni + **esperienza e competenze** del decisore | capire quali tendenze sono in atto nel distretto di vendita |

---

## Che cosa vuol dire "supportare una decisione"

A seconda del contesto può significare:

1. calcolare una **metrica di valutazione**;
2. costruire uno **schema interpretativo** (es. trovare regolarità/pattern nel comportamento dei clienti);
3. sviluppare un **modello** che lega le **variabili di controllo** alle metriche;
4. fare **analisi what-if**: come cambiano le prestazioni se cambio le variabili di controllo;
5. trovare la **decisione migliore**: i valori delle variabili di controllo che **ottimizzano** le metriche.

**Strumenti e metodologie**

- metodi di **valutazione**: analitici e di **simulazione**;
- metodi di **ottimizzazione**: in condizioni di **certezza** (deterministici) e di **incertezza/rischio**;
- modelli probabilistici e statistici;
- **data mining** e **machine learning**;
- **sistemi esperti**;
- modelli generativi / **LLM**.

### E l'intelligenza artificiale?

- L'IA attraversa tutto: è tra i metodi, dentro l'analisi predittiva e dentro i software.
- Gli assistenti basati su LLM aiutano a esplorare dati e scrivere codice, **ma non sono solutori**.
- Nel corso l'obiettivo è imparare **le metodologie**: come si imposta una decisione, quali informazioni servono, quali metodi esistono, come si valuta il risultato. È ciò che permette di usare l'IA con **senso critico**, giudicando:
    - **l'impostazione** — il problema è stato letto bene, con gli obiettivi giusti?
    - **la proposta** — la decisione suggerita è praticabile e rispetta i vincoli?
    - **i dati e le stime** — quali sono i limiti delle informazioni usate?

---

## Programma del corso (mappa)

- Processo decisionale e tipi di decisioni → [lezione 2](02-processo-decisionale.md)
- DSS: definizioni, tipi, esempi, Model Driven DSS → [lezione 3](03-dss.md)
- Modellazione (PL, PLI, PNL) e solutori → [lezioni 4–6](../modelli/index.md)
- Complessità computazionale → [lezione 9](../complessita/09-complessita.md)
- Euristiche e metaeuristiche → [lezioni 11–19](../euristiche/index.md)
- Business analytics: predittiva, alberi di classificazione ottimi, prescrittiva; ottimizzazione robusta → [lezioni 22–26](../analytics/index.md)
- **Casi reali**: distribuzione di surgelati (catena del freddo), turni del personale sanitario, raccolta di campioni biologici, magazzino di un'azienda di e-commerce, processo di donazione organi.

---

## Esempio introduttivo: Netflix vs Blockbuster

Stesso mercato, stessi clienti: **vince chi usa i dati per decidere**.

- **Blockbuster**: leader del noleggio con migliaia di negozi fisici; aveva i dati degli scontrini ma non li usò per decidere. Provò lo streaming ma lo abbandonò per puntare sui negozi.
- **Netflix**: nasce con il noleggio DVD per posta, passa all'**abbonamento** a tariffa fissa (niente penali di ritardo), poi allo **streaming**.

**Churn analysis (analisi del tasso di abbandono)**: avrebbe mostrato a Blockbuster *quali* clienti se ne andavano, *perché*, e *come* intervenire (es. abbandono alto tra i giovani, tra chi aveva pagato penali di ritardo, nei negozi senza novità, in correlazione con la crescita dello streaming dei concorrenti). Bastavano dati modesti: POS, email marketing, sondaggi.

**Dove Netflix usa l'analytics** (tutte e tre le analitiche convivono):

| Ambito | Tipo |
|---|---|
| Raccomandazioni e copertine personalizzate | predittiva |
| Scelta delle serie da produrre/rinnovare | predittiva + decisione |
| Quali titoli copiare sui server vicini all'utente | previsione della domanda + **ottimizzazione** |
| Codifica ottimizzata e bitrate adattivo | ottimizzazione |
| Test A/B su ogni modifica | misura (descrittiva/statistica) |
| Piani e prezzi differenziati | segmentazione della domanda |

!!! info "Netflix Prize (2006)"
    Premio da 1 milione di dollari a chi migliorava del 10% il sistema di raccomandazione. Vinto nel 2008, ma l'algoritmo vincente **non fu mai messo in produzione**: troppo complesso e costoso rispetto al guadagno. Lezione: la soluzione migliore "sulla carta" deve essere anche **praticabile**.

---

## Verifica

??? exam "Che cos'è un DSS e in che cosa si distingue dal Business Analytics?"
    Un DSS è un **sistema** (software + modelli + dati) che raccoglie e integra informazioni per **consigliare** azioni al decisore, sia su decisioni strategiche sia tattiche/operative. Il Business Analytics è invece il **processo/insieme di metodi** (statistica, ML, ottimizzazione, IT) con cui si trasformano i dati in decisioni migliori. Un DSS moderno è spesso il "contenitore" in cui l'analytics (soprattutto predittiva e prescrittiva) viene messa a disposizione dell'utente.

??? exam "Descrivi le tre forme di analytics e fai un esempio per ciascuna."
    - **Descrittiva** — cosa è successo: statistiche e grafici sulle vendite dell'ultimo anno. Non dà causalità né previsioni.
    - **Predittiva** — cosa potrebbe succedere: un modello di ML che stima la probabilità di abbandono (churn) di ciascun cliente.
    - **Prescrittiva** — cosa conviene fare: un modello di ottimizzazione che decide a quali clienti offrire uno sconto, con budget limitato, per massimizzare i clienti trattenuti.

??? exam "Differenza tra dati, informazioni e conoscenza."
    I **dati** sono codifiche strutturate di transazioni (es. scontrini). Le **informazioni** sono dati elaborati che hanno un significato per chi li riceve (es. numero di clienti che hanno ridotto la spesa del 20%). La **conoscenza** unisce le informazioni all'esperienza del decisore per interpretare tendenze e prendere decisioni.

??? exam "In che senso Ricerca Operativa e Analytics sono complementari?"
    L'Analytics parte dai **dati** e stima cosa succederà; la Ricerca Operativa parte da un **modello** del problema e calcola cosa conviene fare. Nella scala descrittiva → predittiva → prescrittiva, la RO copre la parte prescrittiva e usa come input le stime della parte predittiva.

??? exam "Quali forme può assumere il supporto alle decisioni?"
    Calcolo di metriche; schemi interpretativi (pattern); modelli che legano variabili di controllo e metriche; analisi what-if; ottimizzazione (scelta dei valori migliori delle variabili di controllo).
