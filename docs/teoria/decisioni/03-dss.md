# 3 · I sistemi di supporto alle decisioni

!!! abstract "In breve"
    Un DSS è un sistema informatico **interattivo** che combina **dati**, **modelli** e **interfaccia utente** per supportare (non sostituire) il decisore. Secondo **Power (2002)** esistono 5 tipi: data-, document-, knowledge-, **model**- e communication-driven. Il **Model-Driven DSS** mette un modello quantitativo (ottimizzazione, simulazione, analisi decisionale) nelle mani di un utente non tecnico per analisi **what-if** e di **sensibilità**, ed è pensato per un **uso ripetuto**.

*Lezione 3 — ven 25/9/2026*

---

## Definizione: Decision · Support · System

Un DSS è **qualsiasi sistema informatizzato che supporta il processo decisionale** in un'organizzazione.

- **Decision** → l'attenzione è sulle attività decisionali e sui problemi direzionali;
- **Support** → la tecnologia **supporta**, il decisore resta il **protagonista**;
- **System** → integrazione tra **utenti, macchine e metodologie** di analisi.

I DSS riuniscono informazioni da fonti diverse, aiutano a organizzarle e analizzarle, **permettono di verificare le assunzioni** dei modelli, danno accesso ai dati rilevanti quando servono, analizzano i dati dei sistemi transazionali e offrono **supporto interattivo** alla decisione specifica.

### Caratteristiche

1. combinano **tecniche analitiche** con l'**accesso e il recupero dei dati**;
2. sono **interattivi** e facili da usare;
3. sono **flessibili e adattabili**.

### Componenti (architettura)

```mermaid
flowchart TB
  U[Utente / decisore] <--> UI[User interface subsystem<br/>GUI, dashboard, portali, mobile]
  UI <--> DM[Data management subsystem<br/>database, DBMS, directory, query]
  UI <--> MM[Model management subsystem<br/>modelli finanziari, statistici, quantitativi]
  DM <--> MM
```

1. **Data management subsystem** — raccoglie i dati da varie fonti: database, DBMS, directory, sistema di interrogazione;
2. **Model management subsystem** — modelli finanziari, statistici, quantitativi: dà al sistema le **capacità analitiche**;
3. **User interface subsystem** — accesso a dati e modelli tramite interfacce grafiche, dashboard, portali, su PC, telefono, tablet.

---

## I 5 tipi di DSS (Power, 2002)

| Tipo | Si basa su | Esempio |
|---|---|---|
| **Data-driven** | grandi quantità di dati (analisi soprattutto descrittive: aggregazioni, confronti, serie storiche) | cruscotto vendite su data warehouse |
| **Document-driven** | documenti non strutturati: testi, trascrizioni, video, audio, immagini | ricerca nella documentazione tecnica/legale |
| **Knowledge-driven** | conoscenza ed esperienza (regole, sistemi esperti) | sistema di diagnosi guasti |
| **Model-driven** | **modelli** di ottimizzazione o simulazione per confrontare alternative rispetto a uno o più obiettivi | pianificazione turni, scorte, percorsi |
| **Communication-driven** | collaborazione e lavoro di gruppo | piattaforme per riunioni e decisioni di gruppo |

!!! tip "Data-driven vs Model-driven"
    - **Data-driven**: tanti dati, analisi **descrittive** (in parte predittive) — *che cosa è successo?* — per **monitorare** le prestazioni.
    - **Model-driven**: al centro c'è un **modello**; **pochi dati**, spesso inseriti dal decisore come parametri; analisi **prescrittive** — *che cosa conviene fare?* — per **provare alternative** (what-if, sensibilità).

---

## Evoluzione: dai DSS ai Management Support Systems

L'insieme di queste applicazioni prende il nome di **Management Support Systems (MSS)**.

=== "Sistemi esperti (ES)"
    Programmi che incorporano la **conoscenza di uno o più esperti** in un dominio **ristretto** e risolvono i problemi che gli esperti risolvono ordinariamente (sistema *knowledge-based*, funziona da consulente).

    **Componenti**

    - **base di conoscenza**: fatti sul dominio + **euristiche** che esprimono il ragionamento dell'esperto;
    - **motore inferenziale**: elabora la conoscenza e raccomanda un'azione;
    - **interfaccia utente**;
    - **programmi di spiegazione**: mostrano all'utente il ragionamento seguito.

    | Benefici | Limiti |
    |---|---|
    | più rapidi e coerenti di un esperto | ambito ristretto al dominio |
    | uniscono la conoscenza di più esperti | **non imparano** dall'esperienza: regole aggiornate a mano |
    | non si stancano né si distraggono | manutenzione onerosa (le regole invecchiano) |
    | conservano la conoscenza quando l'esperto non c'è più | costo di sviluppo alto (estrarre le regole) |
    | | nessun buon senso fuori dal dominio |

=== "GSS"
    **Group Support Systems**: sistemi interattivi che aiutano **più decisori** a risolvere insieme problemi **non strutturati**; tecnologie hardware/software per riunioni e lavoro collettivo.

=== "GIS e GPS"
    - **GIS**: associa i dati a una **posizione** e li rappresenta su mappa, sovrapponendo più strati informativi. Serve per analizzare, fare report, monitorare cambiamenti, prendere **decisioni localizzate**.
    - **GPS**: sistema satellitare di posizionamento (USA). Il dispositivo è solo un **ricevitore**. Oggi si parla di **GNSS** (anche Galileo, GLONASS, BeiDou).

=== "KMS"
    **Knowledge Management Systems**: rendono disponibile a tutta l'organizzazione la conoscenza che già possiede: archiviano e recuperano documenti e soluzioni, individuano **chi sa che cosa**, estraggono conoscenza nascosta, favoriscono la collaborazione.

=== "ESS"
    **Executive Support Systems**: sintetizzano i dati per il **vertice aziendale**. Evidenziano tendenze delle variabili critiche, privilegiano grafici e interfacce semplici, forte reporting e **drill-down**, coprono l'**intera azienda**.

---

## Dai DSS alla Business Intelligence

L'uso dei DSS si è esteso dagli specialisti ai manager e poi a tutti, ovunque. Con OLAP, data warehouse, data mining e strumenti web nascono i termini **Business Intelligence (BI)** e **business analytics**.

**BI** = insieme di strumenti, applicazioni e metodologie che rendono **dati e modelli accessibili ai manager**. Obiettivo: *dati → informazioni → decisioni → azioni*.

**Architettura della BI** (4 componenti):

1. **data warehouse** con i dati sorgente;
2. **business analytics**: strumenti per manipolare, estrarre, analizzare i dati;
3. **Business Performance Management (BPM)**: monitorare le prestazioni rispetto agli obiettivi;
4. **interfaccia utente**, tipicamente un **cruscotto** (dashboard).

### DSS vs BI

| | DSS | BI |
|---|---|---|
| Tipo di supporto | supportano una **decisione specifica** | forniscono informazioni accurate e tempestive → supporto **indiretto** |
| Destinatari | **analisti** | **direzione**, orientamento strategico (BPM, cruscotti) |
| Realizzazione | spesso **su misura** | componenti **commerciali** già pronti |
| Origine | mondo **accademico** | **aziende di software** |
| In comune | data mining, analisi predittiva | |

Le architetture si somigliano perché la BI è **nata dall'evoluzione dei DSS**.

| Gradino | Domanda | Strumenti |
|---|---|---|
| Descriptive | che cosa è successo? | reporting, cruscotti, OLAP |
| Predictive | che cosa succederà? | previsione, data mining, ML |
| Prescriptive | che cosa conviene fare? | ottimizzazione, simulazione, analisi decisionale |

Gli assistenti basati su LLM **non sono un quarto gradino**: cambiano il modo di **accedere** ai tre.

---

## Model-Driven DSS

Detti anche *model-oriented*, *model-based*, sistemi quantitativi di supporto alle decisioni.

> Un model-driven DSS è progettato in modo che l'utente possa **manipolare i parametri** del modello per esaminare la **sensibilità degli output** o fare analisi **what-if**.

**Le due caratteristiche che lo distinguono da un normale studio di ricerca operativa:**

1. il modello è reso accessibile a un **utente non tecnico** (es. un manager) tramite un'**interfaccia facile**;
2. è pensato per un **uso ripetuto** in situazioni decisionali simili.

Il modello deve dare una **rappresentazione semplificata e comprensibile** della situazione.

**Tipi di modelli usati**: algebrici e a equazioni differenziali; strumenti di analisi decisionale (AHP, matrice decisionale, albero decisionale); modelli multi-attributo e multicriterio; previsione; **reti e ottimizzazione**; simulazione **Monte Carlo** e **a eventi discreti**; modelli comportamentali per simulazioni **multi-agente**.

### Costruire un Model-Driven DSS

Chi lo costruisce decide **a cosa serve**, **chi lo userà** e **quali modelli** includere (a volte più d'uno). Obiettivo: un modello da **manipolare e testare**:

- si cambiano le variabili chiave (domanda, costi, prezzi) per rappresentare l'incertezza → **what-if e sensibilità**;
- i risultati li valuta il **decisore**.

**Che cos'è un modello**: trasforma input e dati in informazioni utili; è una rappresentazione **astratta e semplificata** della realtà, scritta come formule, regole o programma.

**Due modi di usarlo**

- **illustrativo**: spiega che cosa ha prodotto i risultati attuali (*perché sono calate le vendite?*);
- **algebrico** (a ritroso): fisso il risultato desiderato (*profitto di 10.000 €*) e il modello dice quali variabili cambiare e di quanto.

### Il processo di modellazione

1. identificare il problema e analizzare i **requisiti**;
2. identificare le **variabili** e valutare se un modello è appropriato; definire variabili e relazioni con uno strumento adatto;
3. scegliere uno o più **metodi di soluzione**;
4. specificare le **assunzioni** e fare le **previsioni** necessarie (il forecasting dei parametri può far parte del modello); integrare modelli, dati e procedure nel sistema;
5. **validare**, valutare e gestire il modello. **Validazione** = confrontare l'output del modello con il **comportamento reale** del fenomeno.

### Categorie di modelli quantitativi (adattate da Power)

| Famiglia | Che cosa fa | Esempi |
|---|---|---|
| Contabili e finanziari | costi, ricavi, flussi di cassa | costi-benefici, investimenti |
| Analisi decisionale | confronta alternative con criteri e probabilità | alberi di decisione, multicriterio |
| Previsione (forecasting) | stima valori futuri da serie storiche | domanda, vendite |
| **Reti e ottimizzazione** | soluzione migliore dati obiettivi e vincoli | scorte, localizzazione, trasporti, turni, scheduling |
| Simulazione | riproduce il sistema nel tempo | code, affidabilità |

Le famiglie si combinano: ad esempio **prima prevedo la domanda, poi ottimizzo gli ordini**.

### Classi di problemi aziendali

1. analisi **costi-benefici**; 2. **previsione** della domanda; 3. **finanza e investimenti**; 4. **gestione scorte** e rotture di stock; 5. **localizzazione, allocazione, distribuzione, trasporti**; 6. **pricing e revenue management**; 7. **pianificazione della produzione**; 8. **pianificazione e assegnazione del personale**; 9. **pianificazione e controllo di progetti**; 10. **code e congestione**; 11. **affidabilità e sostituzione**; 12. **sequenziamento e scheduling**.

### Tre tecniche per costruire un Model-Driven DSS

| Tecnica | Quando | Strumenti |
|---|---|---|
| **Analisi decisionale** | scegliere tra **poche** alternative in condizioni di **incertezza** | probabilità + preferenze (utilità); albero decisionale, diagramma di influenza, matrice decisionale, AHP |
| **Ottimizzazione / programmazione matematica** | trovare la **soluzione migliore** rispettando i **vincoli** (costo minimo, profitto massimo) | AIMMS, CPLEX, Gurobi, OR-Tools, HiGHS, Pyomo, PuLP, SciPy |
| **Simulazione** | **imitare** il comportamento del sistema e provare scenari | Monte Carlo, eventi discreti, continua, ad agenti |

Applicazioni centrali dei DSS di ottimizzazione: **revenue management** (prezzi e disponibilità di posti/camere) e **supply chain management** (acquisti, scorte, distribuzione).

**Simulazione** — si ripete molte volte (**run**), poi si analizzano insieme i risultati. Famiglie:

- **Monte Carlo**: ripete il calcolo con valori estratti a caso per stimare il rischio;
- **a eventi discreti**: lo stato cambia solo quando accade un evento;
- **continua**: lo stato cambia con continuità, descritto da equazioni;
- **ad agenti**: molti individui con regole proprie, si osserva il comportamento d'insieme.

Dettagli sulla simulazione nella [lezione 4](../modelli/04-programmazione-matematica.md#cenni-alla-simulazione).

### L'interfaccia utente

Se l'utente non è un tecnico, l'interfaccia è **decisiva**: serve a inserire/modificare i dati e decide **come si vedono i risultati**, quindi come vengono capiti e quali scelte si fanno. Anche l'**ordine dei campi** e il modo di chiedere i dati possono **orientare** le risposte.

---

## LLM dentro l'architettura di un DSS

| Componente | Ruolo dell'LLM |
|---|---|
| Data management | domanda in linguaggio naturale → interrogazione (**text-to-SQL**); sui documenti risponde citando le fonti |
| Model management | **l'LLM non è il modello**: sceglie quale modello lanciare e con quali dati; il **calcolo resta al solver/simulatore** |
| User interface | dal menu al linguaggio naturale; spiega il risultato, permette domande "e se...?" |

!!! warning "Regola d'oro"
    Un LLM produce la risposta **più plausibile**, non quella **verificata**: i numeri devono venire da una query o da un modello di calcolo, **mai** dall'LLM.

**Skill, strumenti, agenti**: *skill* = procedure riutilizzabili in linguaggio naturale; *strumenti* = l'LLM può lanciare un solver, leggere file, chiamare servizi; *agente* = decide ed esegue la sequenza di passi (es. "quanto riordino la prossima settimana?" → recupera dati, lancia il modello, propone quantità e spiega).

**Limiti**: risposte **non deterministiche**; **allucinazioni**; **riservatezza** dei dati aziendali; **tracciabilità** (ricostruire come si è arrivati alla proposta); **responsabilità** di chi decide (persona nel ciclo, obblighi di trasparenza — AI Act).

---

## Verifica

??? exam "Definisci un DSS e descrivine componenti e caratteristiche."
    Sistema informatico interattivo che supporta (non sostituisce) il decisore integrando utenti, macchine e metodi di analisi. Caratteristiche: unisce tecniche analitiche e accesso ai dati; interattivo e facile da usare; flessibile e adattabile. Componenti: data management, model management, user interface.

??? exam "Quali sono i tipi di DSS secondo Power? Confronta data-driven e model-driven."
    Data-, document-, knowledge-, model-, communication-driven. Il data-driven lavora su grandi volumi di dati con analisi soprattutto descrittive per monitorare le prestazioni; il model-driven si basa su un modello (ottimizzazione, simulazione, analisi decisionale), usa pochi dati spesso inseriti dall'utente come parametri, e serve a provare alternative con what-if e sensibilità.

??? exam "Che cos'è un Model-Driven DSS e cosa lo distingue da uno studio di ricerca operativa?"
    Un DSS in cui l'utente manipola i parametri di un modello quantitativo per analisi what-if e di sensibilità. Lo distinguono: (1) accessibilità a utenti non tecnici tramite interfaccia semplice; (2) uso ripetuto in situazioni decisionali simili. Uno studio di RO, invece, è tipicamente un'analisi una tantum svolta da specialisti.

??? exam "Descrivi le tre tecniche per costruire un Model-Driven DSS."
    Analisi decisionale (poche alternative, incertezza, probabilità e utilità: alberi decisionali, AHP); ottimizzazione/programmazione matematica (soluzione migliore nel rispetto di vincoli; solver come CPLEX, Gurobi); simulazione (imitare il sistema, ripetere run, analizzare scenari: Monte Carlo, eventi discreti, agenti).

??? exam "Sistemi esperti: componenti, benefici e limiti."
    Base di conoscenza (fatti + euristiche), motore inferenziale, interfaccia, programmi di spiegazione. Benefici: rapidità, coerenza, unione di più esperti, persistenza della conoscenza. Limiti: dominio ristretto, non apprendono, manutenzione onerosa, costo di sviluppo, nessun buon senso fuori dominio.

??? exam "Differenze tra DSS e Business Intelligence."
    I DSS supportano una decisione specifica, sono rivolti ad analisti, spesso sviluppati su misura, con origine accademica. La BI fornisce informazioni tempestive (supporto indiretto), è orientata alla direzione (cruscotti, BPM), si costruisce con prodotti commerciali, nasce dalle aziende software. Si sovrappongono su data mining e analisi predittiva; la BI è un'evoluzione dei DSS.

??? exam "Che ruolo può avere un LLM in un DSS e quali sono i limiti?"
    Interfaccia in linguaggio naturale, text-to-SQL, orchestrazione (sceglie quale modello lanciare e con quali dati), spiegazione dei risultati. Non deve fare i calcoli: i numeri vengono da query o solver. Limiti: non determinismo, allucinazioni, riservatezza, tracciabilità, responsabilità umana.

??? exam "Descrivi il processo di modellazione e la validazione."
    Identificazione del problema e requisiti → variabili e relazioni → metodo di soluzione → assunzioni e previsioni, integrazione → validazione (confronto tra output del modello e comportamento reale), valutazione e gestione.
