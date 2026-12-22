# 1 · Introduzione ai DSS e al Business Analytics

!!! abstract "In breve"
    - **DSS** = sistema che raccoglie e integra informazioni per **consigliare** al decisore cosa fare. Supporta, non sostituisce.
    - **Business Analytics** = usare dati, statistica, modelli matematici e informatica per decidere **meglio e in base ai fatti**.
    - Tre tipi di analytics: **descrittiva** (cosa è successo), **predittiva** (cosa potrebbe succedere), **prescrittiva** (cosa conviene fare).
    - La **Ricerca Operativa** è il cuore della prescrittiva: parte dal modello, mentre l'analytics parte dai dati.

*Lezione 1 — mar 22/9/2026*

---

## Il corso in due righe

| Modulo | CFU | Come si passa |
|---|---|---|
| Decision Support Systems and Analytics | 6 | **scritto con domande soprattutto aperte** + **tesina** |
| Laboratorio di Metodi Decisionali | 3 | **progetto** di ottimizzazione da implementare |

- I due moduli si possono dare anche **separati**. Dettagli nella pagina [Esame](../../esame/index.md).
- Obiettivo del corso: imparare a **modellare le decisioni** e a scegliere il modo migliore per supportarle, dati gli obiettivi.

---

## DSS: che cos'è

**DSS** (*Decision Support System*) = sistema informatico che **raccoglie, organizza, interpreta e integra in automatico** le informazioni che servono per **consigliare** l'azione più adatta. Vale sia per decisioni **strategiche** sia **tattiche/operative**.

- Le definizioni sono cambiate parecchio dagli anni '70 a oggi (→ [lezione 3](03-dss.md)).
- Oggi non basta che sia facile da usare: conta che sia **"intelligente"** (modelli, ottimizzazione, apprendimento).

!!! note "Da ricordare"
    Il DSS **supporta**, non sostituisce: decide sempre la persona. Il DSS le dà alternative, valutazioni, soluzioni ottime o buone, analisi *what-if*.

---

## Business Analytics (BA)

**BA** = usare **dati**, **IT**, **statistica**, **metodi quantitativi** e **modelli matematici/informatici** per capire meglio come va l'azienda e prendere **decisioni migliori basate sui fatti**. Oggi si dice semplicemente *Analytics*.

A cosa serve in pratica (con dati interni o pubblici):

- risolvere problemi aziendali;
- tenere d'occhio le prestazioni chiave (KPI);
- trovare nuove opportunità di crescita;
- servire meglio i clienti.

Strumenti: esplorazione e visualizzazione dei dati, dashboard, modelli statistici e di ottimizzazione. Con i **big data** serve tanta potenza di calcolo.

**Dove si usa**

| Settore | Esempio |
|---|---|
| banche | prevedere e prevenire le frodi sul credito |
| manifattura | pianificare produzione, acquisti, scorte |
| commercio | consigliare prodotti, ottimizzare le promozioni |
| farmaceutica | portare prima sul mercato i farmaci |
| turismo e tempo libero | vendite passate, comportamento dei clienti, orari e prenotazioni |
| compagnie aeree, hotel | **prezzi dinamici** per massimizzare i ricavi (*revenue management*) |

### Le tre analytics

```mermaid
flowchart LR
  D[Dati] --> A1["Descrittiva<br/>Cosa è successo?"]
  A1 --> A2["Predittiva<br/>Cosa potrebbe succedere?"]
  A2 --> A3["Prescrittiva<br/>Cosa dovremmo fare?"]
  A3 --> DEC[Decisione]
```

=== "Descrittiva"

    - **Riassume e mostra** i dati: media e mediana (centralità), varianza (dispersione), forma della distribuzione, grafici.
    - Serve a far capire i dati anche a chi non è esperto e a **farsi delle ipotesi**.
    - **Limite**: non dice le cause e non fa previsioni.
    - Passi: raccolta e preparazione → esplorazione → visualizzazione → interpretazione e comunicazione.

=== "Predittiva"

    - Domanda: *"cosa potrebbe succedere in questo scenario?"*
    - Usa **machine learning** e **modelli statistici** su dati passati e attuali.
    - Passi: raccolta → pulizia → modelli che trovano pattern e correlazioni → **test e validazione** → uso nelle decisioni.
    - Approfondimento: [lezione 24](../analytics/24-predictive.md).

=== "Prescrittiva"

    - Domanda: *"cosa dovremmo fare?"*
    - Mette insieme previsioni e **ottimizzazione** per trovare le **azioni migliori**.
    - **Modello prescrittivo** = rappresentazione matematico-statistica di un problema di decisione che trova le azioni ottime per un obiettivo, rispettando **vincoli** e **variabili**.
    - È il terreno della Ricerca Operativa: blocchi [Modelli](../modelli/index.md) ed [Euristiche](../euristiche/index.md).

**Perché conviene**: decisioni **più informate** e più rapide, **vista unica** delle informazioni aziendali, **clienti serviti meglio** → vantaggio sui concorrenti.

---

## Ricerca Operativa vs Analytics

Fanno la stessa cosa (dati → decisioni migliori), ma **partono da punti diversi**.

| | Analytics | Ricerca Operativa |
|---|---|---|
| definizione (INFORMS, a parole mie) | processo scientifico che trasforma i **dati** in informazioni per decidere meglio | metodi scientifici e matematici per analizzare **sistemi complessi** |
| parte da | i **dati** | il **modello** del problema |
| domanda | cosa succederà? | cosa conviene fare? |

→ Sono **complementari**: insieme coprono tutto il percorso *dati → previsione → decisione*.

---

## Il contesto: il "diluvio di dati"

Perché oggi il supporto alle decisioni è così importante:

- CPU e memorie sempre più potenti ed economiche; **cloud** e **GPU** a richiesta;
- sensori, IoT, smartphone, connessione ovunque, **dati in streaming**;
- montagne di dati digitali: transazioni, stato degli ordini, navigazione web e app, sensori industriali, carte fedeltà, carte di credito, dati geografici (GIS).

Ordine di grandezza: decine di miliardi di dispositivi IoT connessi e un volume di dati mondiale nell'ordine delle **centinaia di zettabyte** all'anno, in rapida crescita.

!!! warning "Il vero problema"
    I dati **non mancano**. Mancano quelli **utili e pertinenti**: tirarli fuori dal rumore è la vera sfida.

---

## Dati, informazioni, conoscenza

| Livello | Che cos'è | Esempio (supermercati) |
|---|---|---|
| **dati** | codifica strutturata delle **transazioni** tra due o più entità | gli scontrini: negozio, cliente, articoli |
| **informazioni** | dati **elaborati** che hanno un **significato** per chi li riceve (dipende dal contesto) | quanti clienti con carta fedeltà hanno speso il 20% in meno negli ultimi 3 mesi |
| **conoscenza** | informazioni + **esperienza e competenze** di chi decide | capire che tendenze ci sono nella zona di vendita |

---

## Che cosa vuol dire "supportare una decisione"

Dipende dal caso. Può voler dire:

1. calcolare una **metrica** di valutazione;
2. trovare uno **schema interpretativo** (es. regolarità nel comportamento dei clienti);
3. costruire un **modello** che lega le **variabili di controllo** alle metriche;
4. fare **analisi what-if**: cosa cambia se modifico le variabili di controllo;
5. trovare la **decisione migliore**: i valori delle variabili che **ottimizzano** le metriche.

**Con quali strumenti**

- **valutazione**: metodi analitici e **simulazione**;
- **ottimizzazione**: in condizioni di **certezza** (deterministica) o di **incertezza/rischio**;
- modelli probabilistici e statistici;
- **data mining** e **machine learning**;
- **sistemi esperti**;
- modelli generativi / **LLM**.

### E l'intelligenza artificiale?

- L'IA c'è dappertutto: tra i metodi, dentro la predittiva, dentro i software.
- Gli assistenti basati su LLM aiutano a esplorare i dati e a scrivere codice, **ma non sono solutori**.
- Nel corso **non la usiamo**: si imparano i **metodi** (come si imposta una decisione, quali informazioni servono, come si valuta il risultato). Sono proprio questi che servono per usare l'IA con **senso critico**, cioè per giudicare:
    - **l'impostazione**: il problema è stato capito bene, con gli obiettivi giusti?
    - **la proposta**: la decisione suggerita si può fare e rispetta i vincoli?
    - **i dati e le stime**: che limiti hanno le informazioni usate?

---

## Programma del corso

- processo decisionale e tipi di decisioni → [lezione 2](02-processo-decisionale.md)
- DSS: definizioni, tipi, esempi, *model-driven* DSS → [lezione 3](03-dss.md)
- modellazione (PL, PLI, PNL) e solutori → [lezioni 4–6](../modelli/index.md)
- complessità computazionale → [lezione 9](../complessita/09-complessita.md)
- euristiche: costruttive, ricerca locale (anche a profondità variabile), Tabu Search, Simulated Annealing, genetici, matheuristics, altre metaeuristiche (GRASP, ILS, VNS, GLS, ACO…) → [lezioni 11–19](../euristiche/index.md)
- analytics: predittiva, alberi di classificazione ottimi, prescrittiva; ottimizzazione robusta → [lezioni 22–28](../analytics/index.md)
- **casi reali**: distribuzione dei surgelati (catena del freddo), turni del personale sanitario, raccolta di campioni biologici, magazzino di un e-commerce, processo di donazione degli organi
- IA a supporto delle decisioni: opportunità e limiti

---

## Esempio di apertura: Netflix vs Blockbuster

Stesso mercato, stessi clienti: **vince chi usa i dati per decidere**.

- **Blockbuster** (dal 1985): leader del noleggio con migliaia di negozi. Aveva i dati degli scontrini ma **non li ha mai usati per decidere**. Aveva anche provato lo streaming, ma l'ha mollato (2001) per puntare sui negozi.
- **Netflix** (fondata nel 1997): parte con i DVD per posta, poi passa all'**abbonamento** a prezzo fisso (niente penali di ritardo), poi allo **streaming**. Quando Blockbuster l'ha imitata, Netflix era già oltre.

**Churn analysis** (analisi del tasso di abbandono): avrebbe detto a Blockbuster *quali* clienti se ne andavano, *perché* e *come* rimediare. Per esempio: abbandoni alti tra i giovani, tra chi aveva pagato penali, nei negozi senza novità, in parallelo alla crescita dello streaming dei concorrenti. Bastavano pochi dati: casse (POS), email marketing, sondaggi.

**Dove Netflix usa l'analytics** (le tre analytics convivono):

| Ambito | Tipo |
|---|---|
| raccomandazioni e copertine personalizzate | predittiva |
| quali serie produrre o rinnovare | predittiva + decisione |
| quali titoli copiare sui server vicini all'utente | previsione della domanda + **ottimizzazione** |
| codifica e bitrate adattivo | ottimizzazione |
| test A/B su ogni modifica | misura (descrittiva/statistica) |
| piani e prezzi diversi | segmentazione della domanda |

!!! info "Netflix Prize (2006)"
    Un milione di dollari a chi migliorava del 10% il sistema di raccomandazione. Lo ha vinto il team BellKor's Pragmatic Chaos (premio assegnato nel 2009; le slide riportano 2008), ma l'algoritmo vincente **non è mai stato usato**: troppo complesso e costoso rispetto al guadagno.
    **Morale**: la soluzione migliore "sulla carta" deve anche essere **praticabile**.

---

## Verifica

??? exam "Che cos'è un DSS e in che cosa si distingue dal Business Analytics?"
    Il DSS è un **sistema** (software + modelli + dati) che raccoglie e integra informazioni per **consigliare** azioni al decisore, su decisioni strategiche e tattiche/operative. Il Business Analytics è il **metodo**, cioè l'insieme di tecniche (statistica, ML, ottimizzazione, IT) che trasformano i dati in decisioni migliori. Un DSS moderno è spesso il "contenitore" che mette l'analytics (soprattutto predittiva e prescrittiva) in mano all'utente.

??? exam "Descrivi le tre forme di analytics e fai un esempio per ciascuna."
    - **Descrittiva**, cosa è successo: statistiche e grafici sulle vendite dell'ultimo anno. Non dà cause né previsioni.
    - **Predittiva**, cosa potrebbe succedere: un modello di ML che stima la probabilità che ogni cliente se ne vada (churn).
    - **Prescrittiva**, cosa conviene fare: un modello di ottimizzazione che sceglie a quali clienti fare uno sconto, con budget limitato, per trattenerne il più possibile.

??? exam "Differenza tra dati, informazioni e conoscenza."
    **Dati** = codifiche strutturate di transazioni (gli scontrini). **Informazioni** = dati elaborati che significano qualcosa per chi li riceve (quanti clienti hanno ridotto la spesa del 20%). **Conoscenza** = informazioni + esperienza del decisore, per leggere le tendenze e decidere.

??? exam "In che senso Ricerca Operativa e Analytics sono complementari?"
    L'Analytics parte dai **dati** e stima cosa succederà; la RO parte dal **modello** del problema e calcola cosa conviene fare. Nella scala descrittiva → predittiva → prescrittiva, la RO copre la prescrittiva e usa come input le stime della predittiva.

??? exam "Quali forme può assumere il supporto alle decisioni?"
    Calcolare metriche; trovare schemi interpretativi (pattern); costruire modelli che legano variabili di controllo e metriche; fare analisi what-if; ottimizzare, cioè scegliere i valori migliori delle variabili di controllo.
