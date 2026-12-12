# 3 · I sistemi di supporto alle decisioni

!!! abstract "In breve"
    - **DSS** = sistema informatico **interattivo** che mette insieme **dati**, **modelli** e **interfaccia** per aiutare (non sostituire) chi decide.
    - **Power (2002)**: 5 tipi di DSS → data-, document-, knowledge-, **model**- e communication-driven.
    - **Model-driven DSS** = un modello quantitativo (ottimizzazione, simulazione, analisi decisionale) messo in mano a un utente **non tecnico** per fare **what-if** e **sensibilità**, pensato per essere **usato tante volte**.
    - La **BI** nasce dall'evoluzione dei DSS. Gli LLM possono fare da interfaccia, ma **i numeri li calcola il modello**.

*Lezione 3 — ven 25/9/2026*

---

## Decision · Support · System

**DSS** = **qualsiasi sistema informatico che aiuta a prendere decisioni** in un'organizzazione. Le tre parole del nome:

- **Decision** → al centro ci sono le decisioni e i problemi della direzione;
- **Support** → la tecnologia **aiuta**, ma il protagonista resta il **decisore**;
- **System** → mette insieme **persone, macchine e metodi** di analisi.

Cosa fa in pratica un DSS:

- raccoglie informazioni da fonti diverse e aiuta a organizzarle e analizzarle;
- permette di **controllare le ipotesi** su cui si basano i modelli;
- dà accesso ai dati giusti quando servono (anche quelli dei sistemi transazionali);
- dà un **supporto interattivo** per quella decisione specifica.

### Caratteristiche (le 3 da ricordare)

1. unisce **tecniche di analisi** e **accesso ai dati**;
2. è **interattivo** e facile da usare;
3. è **flessibile e adattabile**.

### Componenti

```mermaid
flowchart TB
  U[Utente / decisore] <--> UI[User interface subsystem<br/>GUI, dashboard, portali, mobile]
  UI <--> DM[Data management subsystem<br/>database, DBMS, directory, query]
  UI <--> MM[Model management subsystem<br/>modelli finanziari, statistici, quantitativi]
  DM <--> MM
```

1. **Data management** → raccoglie i dati da più fonti (database, DBMS, directory, sistema di query);
2. **Model management** → i modelli (finanziari, statistici, quantitativi): danno al sistema la **capacità di analisi**;
3. **User interface** → come l'utente arriva a dati e modelli (grafica, dashboard, portali; PC, telefono, tablet).

---

## I 5 tipi di DSS (Power, 2002)

| Tipo | Si basa su | Esempio |
|---|---|---|
| **data-driven** | tanti dati; analisi soprattutto descrittive (aggregazioni, confronti, serie storiche) | cruscotto delle vendite |
| **document-driven** | documenti non strutturati: testi, trascrizioni, video, audio, immagini | ricerca nella documentazione tecnica o legale |
| **knowledge-driven** | conoscenza ed esperienza (regole, sistemi esperti) | diagnosi dei guasti |
| **model-driven** | **modelli** di ottimizzazione o simulazione per confrontare alternative su uno o più obiettivi | turni, scorte, percorsi |
| **communication-driven** | collaborazione e lavoro di gruppo | piattaforme per riunioni e decisioni di gruppo |

!!! tip "Data-driven vs Model-driven: il confronto che chiede"
    | | Data-driven (e BI) | Model-driven |
    |---|---|---|
    | gradino | descriptive (in parte predictive) | **prescriptive** |
    | domanda | che cosa è successo? | che cosa conviene fare? |
    | al centro | i **dati** (data warehouse, OLAP, cruscotti) | un **modello** (statistico, finanziario, simulazione, ottimizzazione, multicriterio) |
    | dati | tanti, dai sistemi aziendali | **pochi**, spesso messi dal decisore come parametri |
    | a cosa serve | **monitorare** le prestazioni | **provare alternative**: what-if e sensibilità |

---

## Come si sono evoluti: i Management Support Systems

Tutte queste applicazioni insieme si chiamano **Management Support Systems (MSS)**.

=== "Sistemi esperti (ES)"
    Programmi che contengono la **conoscenza di uno o più esperti** in un ambito **ristretto** e risolvono i problemi che quegli esperti risolvono di solito. Fanno da "consulente esperto" (sistema *knowledge-based*).

    **Componenti**

    - **base di conoscenza**: fatti sul dominio + **euristiche** (il modo di ragionare dell'esperto);
    - **motore inferenziale**: lavora sulla conoscenza e consiglia un'azione;
    - **interfaccia utente**;
    - **programmi di spiegazione**: fanno vedere all'utente il ragionamento seguito.

    | Pro | Contro |
    |---|---|
    | più veloci e coerenti di un esperto | funzionano solo nel loro dominio |
    | uniscono la conoscenza di più esperti | **non imparano**: le regole si aggiornano a mano |
    | non si stancano e non si distraggono | manutenzione pesante (le regole invecchiano) |
    | la conoscenza resta anche quando l'esperto se ne va | costano tanto da sviluppare (estrarre le regole) |
    | | zero buon senso fuori dal dominio |

=== "GSS"
    **Group Support Systems**: sistemi interattivi che aiutano **più decisori insieme** a risolvere problemi **non strutturati**. Hardware e software per riunioni e lavoro di gruppo.

=== "GIS e GPS"
    - **GIS**: lega i dati a una **posizione** e li mette su mappa, a strati sovrapposti. Serve a chi deve incrociare dati diversi sullo stesso territorio: analizzare, fare report, seguire i cambiamenti, prendere **decisioni legate al luogo**.
    - **GPS**: sistema satellitare (americano) per sapere dove si trova un oggetto. Il dispositivo che teniamo in mano è solo un **ricevitore**: ascolta i satelliti e calcola la posizione. Oggi si dice **GNSS**, che include anche Galileo (UE), GLONASS (Russia), BeiDou (Cina).

=== "KMS"
    **Knowledge Management Systems**: rendono disponibile a tutta l'organizzazione la conoscenza che ha già. Archiviano e ritrovano documenti e soluzioni, dicono **chi sa che cosa**, tirano fuori conoscenza nascosta negli archivi, aiutano a collaborare.

=== "ESS"
    **Executive Support Systems**: riassumono i dati per i **vertici**. Mostrano le tendenze delle variabili critiche, puntano su grafici e interfacce semplicissime, hanno forte reporting e **drill-down** (approfondire il dato passo passo), coprono **tutta l'azienda**, non una funzione.

---

## Dai DSS alla Business Intelligence

L'uso dei DSS è passato dagli specialisti ai manager e poi a chiunque, ovunque. Con OLAP, data warehouse, data mining e strumenti web nascono i termini **Business Intelligence (BI)** e **business analytics**.

**BI** = strumenti, applicazioni e metodi che rendono **dati e modelli accessibili ai manager**. Scopo: *dati → informazioni → decisioni → azioni*. (Come per "DSS", il termine vuol dire cose diverse a persone diverse.)

**Architettura della BI** (4 pezzi):

1. **data warehouse** con i dati di partenza;
2. **business analytics**: strumenti per manipolare, estrarre e analizzare i dati;
3. **Business Performance Management (BPM)**: controllare le prestazioni rispetto agli obiettivi;
4. **interfaccia**, di solito un **cruscotto** (dashboard).

### DSS vs BI

| | DSS | BI |
|---|---|---|
| supporto | a una **decisione specifica** | informazioni accurate e puntuali → supporto **indiretto** |
| per chi | **analisti** | **direzione**, visione strategica (BPM, cruscotti) |
| come si fa | spesso **su misura** | con prodotti **commerciali** già pronti |
| da dove arriva | mondo **accademico** | **aziende di software** |
| in comune | data mining, analisi predittiva | |

Le architetture si somigliano perché la BI è **figlia dei DSS**.

| Gradino | Domanda | Strumenti |
|---|---|---|
| descriptive | che cosa è successo? | reporting, cruscotti, OLAP |
| predictive | che cosa succederà? | previsione, data mining, ML |
| prescriptive | che cosa conviene fare? | ottimizzazione, simulazione, analisi decisionale |

Gli assistenti basati su LLM **non sono un quarto gradino**: cambiano il modo in cui si **accede** ai tre.

---

## Model-Driven DSS

Detti anche *model-oriented*, *model-based* o sistemi quantitativi di supporto alle decisioni.

**Definizione** (a parole mie): è un DSS fatto apposta perché l'utente possa **cambiare i parametri** del modello e vedere **come cambiano i risultati** (sensibilità) o fare analisi **what-if**.

**Cosa lo distingue da un normale studio di ricerca operativa** (domanda classica):

1. il modello lo usa un **utente non tecnico** (es. un manager) tramite un'**interfaccia semplice**;
2. è pensato per essere **usato più volte** in situazioni simili.

→ Uno studio di RO invece è di solito un'analisi una tantum fatta da specialisti.

Il modello deve essere una **rappresentazione semplificata e comprensibile** della situazione.

**Che modelli si usano**: algebrici e a equazioni differenziali; analisi decisionale (AHP, matrice decisionale, albero decisionale); modelli multi-attributo e multicriterio; previsione; **reti e ottimizzazione**; simulazione **Monte Carlo** e **a eventi discreti**; modelli di comportamento per simulazioni **multi-agente**.

### Come si costruisce

- Chi lo costruisce decide **a cosa serve**, **chi lo usa** e **quali modelli** metterci (a volte più d'uno).
- Obiettivo: un modello che si possa **manipolare e testare**:
    - cambio le variabili chiave (domanda, costi, prezzi) per rappresentare l'incertezza → **what-if e sensibilità**;
    - i risultati li valuta il **decisore**.
- Anche se uso un LLM come interfaccia, **il calcolo resta al modello**: l'LLM sceglie solo quale modello lanciare e con quali dati.

**Modello** = trasforma input e dati in informazioni utili per decidere. È una versione **astratta e semplificata** della realtà, scritta come formule, regole a parole o programma. Il manager cambia gli input e guarda come cambiano gli output.

**Due modi di usarlo**

- **illustrativo**: spiega cosa ha portato ai risultati attuali (*perché sono calate le vendite?*);
- **algebrico** (all'indietro): fisso il risultato che voglio (*10.000 € di profitto*) e il modello mi dice quali variabili cambiare e di quanto.

### Il processo di modellazione (5 passi)

1. capire il **problema** e analizzare i **requisiti**;
2. individuare le **variabili** e chiedersi se un modello ha senso; se sì, definire variabili e relazioni con uno strumento adatto;
3. scegliere uno o più **metodi di soluzione**;
4. fissare le **ipotesi** e fare le **previsioni** che servono (a volte prevedere i parametri fa parte del modello); integrare modelli, dati e procedure nel sistema;
5. **validare**, valutare e gestire il modello.

**Validazione** = confrontare quello che dice il modello con il **comportamento reale** del fenomeno.

### Famiglie di modelli quantitativi (adattate da Power)

| Famiglia | Cosa fa | Esempi |
|---|---|---|
| contabili e finanziari | costi, ricavi, flussi di cassa | costi-benefici, investimenti |
| analisi decisionale | confronta alternative con criteri e probabilità | alberi di decisione, multicriterio |
| previsione (forecasting) | stima valori futuri dalle serie storiche | domanda, vendite |
| **reti e ottimizzazione** | trova la soluzione migliore dati obiettivi e vincoli (anche su reti: cammini minimi, flussi) | scorte, localizzazione, trasporti, turni, scheduling |
| simulazione | riproduce il sistema nel tempo | code, affidabilità |

Spesso si combinano: **prima prevedo la domanda, poi ottimizzo gli ordini**.

### I 12 tipi di problemi aziendali

| # | Problema | Domanda tipica |
|---|---|---|
| 1 | costi-benefici | quale alternativa conviene? |
| 2 | previsione | quanta domanda ci sarà? |
| 3 | finanza e investimenti | quanto capitale serve e quanto costa? |
| 4 | scorte e rotture di stock | quanto tenere a magazzino, quando e quanto riordinare? |
| 5 | localizzazione, allocazione, distribuzione, trasporti | dove mettere un impianto, quanto grande, come portare la merce? |
| 6 | pricing e revenue management | a che prezzo vendere, quanta capacità riservare a ogni tipo di cliente? |
| 7 | pianificazione della produzione | quanto produrre e quando? |
| 8 | personale | quante persone, quando, su quali attività? |
| 9 | progetti | quanto dura, quali attività sono critiche? |
| 10 | code e congestione | quanto sono lunghe le code, quanti sportelli servono? |
| 11 | affidabilità e sostituzione | quando conviene sostituire un macchinario? |
| 12 | sequenziamento e scheduling | in che ordine fare i lavori? |

### Le tre tecniche per costruire un model-driven DSS

| Tecnica | Quando si usa | Strumenti |
|---|---|---|
| **analisi decisionale** | scegliere tra **poche** alternative in condizioni di **incertezza** | probabilità + preferenze (utilità); albero decisionale, diagramma di influenza, matrice decisionale, AHP |
| **ottimizzazione / programmazione matematica** | trovare la **soluzione migliore** rispettando i **vincoli** (costo minimo, profitto massimo; capacità, budget) | AIMMS, CPLEX, Gurobi, OR-Tools, HiGHS, Pyomo, PuLP, SciPy |
| **simulazione** | **imitare** il sistema e provare scenari | Monte Carlo, eventi discreti, continua, ad agenti |

- I DSS di ottimizzazione si usano in produzione, logistica, finanza, personale. Due applicazioni sono diventate centrali: **revenue management** (prezzi e disponibilità di posti e camere) e **supply chain management** (acquisti, scorte, distribuzione).
- **Simulazione**: non si lancia una volta sola, ma tante (**run**); poi si analizzano tutti i risultati insieme. Quanto dettaglio mettere dipende dallo scopo. Famiglie:
    - **Monte Carlo**: ripete il calcolo migliaia di volte con valori estratti a caso, per stimare il rischio;
    - **a eventi discreti**: lo stato cambia solo quando succede un evento (es. arriva un cliente);
    - **continua**: lo stato cambia con continuità, descritto da equazioni;
    - **ad agenti**: tanti individui con regole proprie, si guarda il comportamento d'insieme.
    - Termini come *probabilistic*, *real-time*, *visual* indicano una caratteristica, non una famiglia.

Più dettagli sulla simulazione nella [lezione 4](../modelli/04-programmazione-matematica.md#cenni-alla-simulazione).

### L'interfaccia utente

Se l'utente non è un tecnico, l'interfaccia è **decisiva**:

- serve a inserire e cambiare i dati del modello;
- decide **come si vedono i risultati**, quindi come vengono capiti e che scelte si fanno;
- anche l'**ordine dei campi** e il modo di chiedere i dati possono **orientare** le risposte.

---

## LLM dentro un DSS

| Componente | Cosa fa l'LLM |
|---|---|
| data management | traduce la domanda a parole in una query (**text-to-SQL**); sui documenti risponde citando le fonti |
| model management | **l'LLM non è il modello**: sceglie quale modello lanciare e con quali dati; **calcola il solver/simulatore** |
| user interface | dal menu al linguaggio naturale; spiega il risultato, permette domande "e se...?" |

!!! warning "Regola d'oro"
    Un LLM dà la risposta **più plausibile**, non quella **verificata**. I numeri devono arrivare da una query o da un modello di calcolo, **mai** dall'LLM.

- **Skill** = procedure aziendali riutilizzabili scritte in linguaggio naturale.
- **Strumenti** = l'LLM può lanciare un solver, leggere un file, chiamare un servizio.
- **Agente** = decide la sequenza di passi e la esegue. Esempio: "quanto riordino la settimana prossima?" → prende i dati, lancia il modello di ottimizzazione, propone le quantità e spiega perché.

**Limiti**: risposte **non deterministiche** (stessa domanda, risposte diverse); **allucinazioni** (plausibile ≠ corretto); **riservatezza** dei dati aziendali; **tracciabilità** (devo poter ricostruire come si è arrivati alla proposta); la **responsabilità** resta a chi decide (persona nel ciclo, trasparenza, AI Act).

---

## Verifica

??? exam "Definisci un DSS e descrivine componenti e caratteristiche."
    Sistema informatico interattivo che aiuta (non sostituisce) il decisore mettendo insieme persone, macchine e metodi di analisi. Caratteristiche: unisce tecniche di analisi e accesso ai dati; interattivo e facile da usare; flessibile e adattabile. Componenti: data management, model management, user interface.

??? exam "Quali sono i tipi di DSS secondo Power? Confronta data-driven e model-driven."
    Data-, document-, knowledge-, model-, communication-driven. Il data-driven lavora su tanti dati con analisi soprattutto descrittive, per monitorare le prestazioni. Il model-driven ha al centro un modello (ottimizzazione, simulazione, analisi decisionale), usa pochi dati spesso inseriti dall'utente come parametri e serve a provare alternative con what-if e sensibilità.

??? exam "Che cos'è un Model-Driven DSS e cosa lo distingue da uno studio di ricerca operativa?"
    È un DSS in cui l'utente cambia i parametri di un modello quantitativo per fare what-if e sensibilità. Lo distinguono: (1) lo usa un utente non tecnico tramite un'interfaccia semplice; (2) è pensato per un uso ripetuto in situazioni simili. Uno studio di RO è di solito un'analisi una tantum fatta da specialisti.

??? exam "Descrivi le tre tecniche per costruire un Model-Driven DSS."
    Analisi decisionale (poche alternative, incertezza, probabilità e utilità: alberi decisionali, AHP); ottimizzazione/programmazione matematica (soluzione migliore rispettando i vincoli; solver come CPLEX, Gurobi); simulazione (imitare il sistema con tanti run e analizzare gli scenari: Monte Carlo, eventi discreti, agenti).

??? exam "Sistemi esperti: componenti, benefici e limiti."
    Base di conoscenza (fatti + euristiche), motore inferenziale, interfaccia, programmi di spiegazione. Pro: veloci, coerenti, uniscono più esperti, conservano la conoscenza. Contro: dominio ristretto, non imparano, manutenzione pesante, costosi da sviluppare, niente buon senso fuori dominio.

??? exam "Differenze tra DSS e Business Intelligence."
    DSS: supporto a una decisione specifica, per analisti, spesso su misura, origine accademica. BI: informazioni tempestive (supporto indiretto), per la direzione (cruscotti, BPM), costruita con prodotti commerciali, nata nelle aziende di software. In comune data mining e analisi predittiva; la BI è un'evoluzione dei DSS.

??? exam "Che ruolo può avere un LLM in un DSS e quali sono i limiti?"
    Interfaccia in linguaggio naturale, text-to-SQL, orchestrazione (sceglie quale modello lanciare e con quali dati), spiegazione dei risultati. I calcoli no: i numeri arrivano da query o solver. Limiti: non determinismo, allucinazioni, riservatezza, tracciabilità, responsabilità umana.

??? exam "Descrivi il processo di modellazione e la validazione."
    Problema e requisiti → variabili e relazioni → metodo di soluzione → ipotesi, previsioni e integrazione nel sistema → validazione (confronto tra output del modello e comportamento reale), valutazione e gestione.
