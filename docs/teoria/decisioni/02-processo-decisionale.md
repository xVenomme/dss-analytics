# 2 · Il processo decisionale

!!! abstract "In breve"
    Le decisioni si classificano per **livello** (strategiche, tattiche, operative), per **struttura** (strutturate, semistrutturate, non strutturate) e per **ricorrenza** (programmate / non programmate). Il processo decisionale si articola in **7 passi**, dall'identificazione del problema al monitoraggio. Un problema decisionale si formalizza con la sestupla \(P=(X,\Omega,F,f,D,\Pi)\); i **tre fattori complicanti** (preferenze complesse, scenari molteplici, decisori molteplici) determinano la famiglia di modelli da usare.

*Lezione 2 — mer 23/9/2026*

---

## Perché i metodi quantitativi

Un tempo le decisioni complesse si prendevano con **esperienza, intuizione e buon senso**. Matematica e informatica permettono oggi di **valutare sistematicamente le alternative** e trovare la migliore rispetto a un **criterio esplicito**, anche con moltissime opzioni in conflitto. Il settore ha molti nomi (analytics, ricerca operativa, management science, programmazione matematica...) ma lo scopo è lo stesso.

!!! tip "Frase chiave"
    I metodi quantitativi **non sostituiscono** esperienza e intuizione: le rendono **esplicite, discutibili e verificabili**.

**Modellizzazione** = organizzare ed esaminare le informazioni sulle opzioni per capire le **conseguenze** di ogni alternativa. I modelli vanno da rappresentazioni informali a relazioni matematiche complesse.

### Esempio: il problema della dieta

Scegliere cosa mangiare: posso prendere la prima opzione che mi piace, oppure usare la **Programmazione Lineare** per trovare la combinazione di alimenti più economica che soddisfa tutti i fabbisogni nutrizionali.

- \(n\) alimenti, l'alimento \(i\) costa \(c_i\) per unità;
- \(m\) nutrienti, del nutriente \(j\) servono almeno \(b_j\) unità al giorno;
- un'unità dell'alimento \(i\) contiene \(a_{ji}\) unità del nutriente \(j\).

\[
\min \sum_{i=1}^{n} c_i x_i \quad \text{s.t.} \quad \sum_{i=1}^{n} a_{ji} x_i \ge b_j \;\; (j=1,\dots,m), \qquad x_i \ge 0
\]

In forma matriciale: \(\min\, c^T x\) con \(Ax \ge b,\ x\ge 0\).

!!! info "Un po' di storia"
    È uno dei primi problemi di ottimizzazione (anni '30–'40), motivato dall'esercito USA. **Stigler** stimò con un metodo euristico una dieta ottima di circa 40 \$/anno; nel 1947 il modello fu risolto con il neonato **metodo del simplesso** (9 vincoli, 77 variabili, calcolato a mano in ~120 giorni-uomo): l'euristica di Stigler sbagliava di pochi centesimi. Primo esempio di calcolo di ottimizzazione "su larga scala".

---

## Livelli decisionali in azienda

Le decisioni si prendono **a tutti i livelli**. Molte decisioni operative sono piccole e ripetitive: migliorarne una porta poco, **migliorarne centinaia di migliaia** porta un beneficio enorme.

Quattro livelli: (1) alta direzione, (2) quadri e team di progetto, (3) management operativo, (4) singoli dipendenti.

## Tassonomie delle decisioni

### Per struttura del problema

| Tipo | Caratteristiche |
|---|---|
| **Strutturate** | ripetitive, di routine; esiste una **procedura definita** |
| **Semistrutturate** | solo una parte si risolve con una procedura; il resto è lasciato al **giudizio** |
| **Non strutturate** | nessuna procedura consolidata; servono giudizio e intuizione **già nel definire il problema** |

**Classificazione di Gorry e Scott Morton (1971)**: incrocia la **struttura** del problema con il **livello organizzativo**. Le decisioni **strutturate** prevalgono ai livelli **bassi** (operativo), quelle **non strutturate** ai livelli **alti** (alta direzione).

### Per livello: strategiche, tattiche, operative

| | **Strategiche** | **Tattiche** | **Operative** |
|---|---|---|---|
| Oggetto | indirizzo generale e politiche dell'impresa | tradurre la strategia in piani, risorse, obiettivi | svolgimento quotidiano delle attività |
| Orizzonte | lungo (≥ 1 anno, più anni) | medio (mesi – 1 anno) | breve (giorno – settimana) |
| Rischio | **elevato**, effetti difficilmente reversibili | moderato, risultati più prevedibili | minimo, facilmente reversibili |
| Frequenza | poche, non ricorrenti | periodiche (mensili/trimestrali) | numerosissime, ripetitive |
| Chi decide | alta direzione | quadri (a volte alta direzione) | management operativo, dipendenti |
| Esempi | fusioni/acquisizioni, nuove linee di prodotto, grandi impianti, struttura del capitale | politiche di prezzo, capacità produttiva, budget, contratti di acquisto | programmazione produzione, manutenzione, riordino scorte, fido a un cliente |
| Dati | soprattutto **esterni, aggregati, previsionali** (mercato, economia, leggi, tecnologia) | **interni, aggregati per periodo** (costi, vendite, budget vs consuntivo) | **interni, di dettaglio, in tempo reale** (ordini, KPI, stato credito, spedizioni) |

### Programmate vs non programmate

=== "Programmate"
    - si **ripetono** nel tempo;
    - si può definire un **insieme di regole**; i criteri sono noti o stimabili con buona accuratezza;
    - i manager sviluppano **euristiche** (scorciatoie mentali);
    - si possono **insegnare** facilmente;
    - dette anche *di routine* o **a basso coinvolgimento**.

=== "Non programmate"
    - **nuove** e non strutturate;
    - criteri **non ben definiti**, informazioni **ambigue o incomplete**;
    - richiedono **giudizio e pensiero creativo**;
    - dette anche *non di routine* o **ad alto coinvolgimento**.

**Alto vs basso coinvolgimento**: alto = rare, complesse, costose, richiedono tempo (comprare casa, assumere una figura chiave); basso = frequenti, semplici, economiche, veloci (comprare un pacchetto di gomme, ordinare cancelleria).

### Le due classificazioni insieme

| | Non programmate (una tantum) | Programmate (ricorrenti) |
|---|---|---|
| **Strategiche** — ridefiniscono la rotta, impatto forte, effetti per anni | investire in un nuovo stabilimento | revisione annuale del portafoglio prodotti |
| **Tattiche** — correggono la rotta, impattano singoli reparti, effetti per mesi | sostituire alcuni macchinari | quanto produrre il mese prossimo |
| **Operative** — tante piccole decisioni, decisive nel complesso | modificare il calendario di manutenzione | turni del personale della prossima settimana |

---

## I 7 passi del processo decisionale

```mermaid
flowchart LR
  S1[1. Identificare problema / opportunità] --> S2[2. Raccogliere informazioni]
  S2 --> S3[3. Generare alternative]
  S3 --> S4[4. Valutare alternative]
  S4 --> S5[5. Decidere]
  S5 --> S6[6. Strategie di attuazione]
  S6 --> S7[7. Monitoraggio e valutazione]
  S7 -.feedback.-> S1
```

1. **Identificazione delle opportunità e diagnosi dei problemi.** Definire il problema in modo **chiaro**: se è sbagliato o troppo generico, tutto il processo è compromesso. Fissare gli **obiettivi**, specificando **quantità e qualità** dei risultati desiderati.
2. **Raccolta delle informazioni.** Valutazione **interna** (dove l'organizzazione ha avuto successo/fallito) e fonti **esterne** (studi, ricerche di mercato, consulenti). Attenzione all'**eccesso di dati**.
3. **Generazione delle alternative.** Modi diversi di risolvere il problema: standard/ovvi oppure innovativi.
4. **Valutazione delle alternative.** Pro e contro, esperienze di altre aziende, ostacoli vs benefici; criteri prestabiliti: qualità, costi, benefici, **incertezze e rischi**.
5. **Giungere a una decisione.** La scelta raramente è netta e priva di ambiguità.
6. **Strategie di attuazione.** Collega decisione e risultati. Chiavi: **sensibilità verso le persone coinvolte** e **pianificazione delle risorse**.
7. **Monitoraggio e valutazione.** Il processo non è completo finché non si valuta l'**impatto**: problema risolto? obiettivi raggiunti? eventuali azioni correttive. Il momento della verifica va fissato già al passo 1.

!!! tip "Processo decisionale efficace"
    La qualità della decisione dipende da **qualità e adeguatezza delle informazioni**, **numero di alternative** considerate e **pertinenza dell'analisi**. Più informazioni non significa sempre meglio: servono informazioni e analisi **del tipo appropriato**.

---

## Formalizzazione dei problemi di decisione

### Terminologia

| Termine | Significato |
|---|---|
| **Sistema** | la porzione del mondo su cui la decisione influisce |
| **Alternativa / soluzione** | configurazione degli aspetti **controllabili** |
| **Scenario / esito** | insieme degli aspetti **non controllabili** |
| **Configurazione** | coppia (alternativa, scenario) |
| **Impatto** | tutto ciò che di una configurazione è **rilevante** per la decisione |
| **Decisore** | partecipa alla scelta |
| **Attore** | ha interessi in gioco e può influenzare indirettamente, senza scegliere |
| **Preferenza** | soddisfazione relativa tra impatti diversi (relazione tra coppie, non un punteggio) |

Un **problema decisionale** chiede di scegliere un'alternativa che porti il sistema in una configurazione con impatto **preferito** dai decisori, sapendo che la configurazione dipende anche dallo **scenario**.

??? example "Esempi da saper rifare (sistema / alternativa / scenario / impatto / decisore)"
    | Problema | Sistema | Alternativa | Scenario | Impatto | Decisore |
    |---|---|---|---|---|---|
    | Cercare parcheggio | rete stradale e parcheggi | traiettoria (percorso + orario) | distribuzione dei posti liberi nello spazio e nel tempo | tempo di guida + tempo a piedi | guidatore (e passeggeri?) |
    | Termostato in aula | l'aula | posizione del regolatore | temperatura esterna, sole | temperatura (e umidità) interna | gli occupanti (tutti o il docente?) |
    | Comprare un'auto | mercato auto, carburante, riparazioni | l'auto comprata | prezzi, incidenti, tariffe | caratteristiche lungo il ciclo di vita | acquirente (e famiglia) |
    | Turno di Risiko | mappa, armate, carte | attacchi (da/verso, quante armate) | esito dei dadi | armate distrutte per giocatore | i giocatori |

### Definizione formale

Un problema decisionale è la **sestupla**

\[
P = (X,\ \Omega,\ F,\ f,\ D,\ \Pi)
\]

- \(X\): **regione ammissibile** — alternative compatibili con i vincoli fisici, economici, legali, organizzativi;
- \(\Omega\): **spazio campionario** — scenari possibili;
- \(F\): **spazio degli indicatori** — impatti possibili;
- \(f : X \times \Omega \to F\): **funzione impatto** (o obiettivo), associa a ogni configurazione \((x,\omega)\) un impatto \(f(x,\omega)\);
- \(D\): insieme dei **decisori** (attori, agenti);
- \(\Pi : D \to 2^{F\times F}\): associa a ogni decisore \(d\) una **relazione di preferenza** \(\Pi(d)\subseteq F\times F\) (coppie di impatti).

**Scopo**: trovare \(x^*\in X\) (o un insieme \(X^*\subseteq X\)) che i decisori ritengono soddisfacente in base alle preferenze tra gli impatti \(f(x^*,\omega)\) e gli altri impatti.

### I tre fattori complicanti

Il caso "semplice" è: **una** preferenza esprimibile con un obiettivo, **uno** scenario, **un** decisore → **programmazione matematica**. Ogni fattore che si complica porta a una famiglia di modelli diversa:

| Fattore complicante | Caso | Famiglia di modelli |
|---|---|---|
| Nessuno | preferenza, scenario e decisore semplici | **Programmazione matematica** |
| **Preferenze complesse** | obiettivi molteplici | Programmazione **multi-obiettivo** |
| | preferenza non modellabile con obiettivi | **Analisi gerarchica** (AHP) |
| | preferenza non transitiva | Metodi **Electre** |
| **Scenari molteplici** | incertezza assoluta (non conosco le probabilità) | decisioni in condizioni di **ignoranza**, **programmazione robusta** |
| | incertezza descritta probabilisticamente | decisioni in condizioni di **rischio**, **programmazione stocastica** |
| **Decisori molteplici** | decisori indipendenti | **Teoria dei giochi** |
| | decisori costretti a coordinarsi | **Decisioni di gruppo** |

!!! note "Collegamenti"
    Gli scenari molteplici tornano nelle lezioni su [ottimizzazione robusta e a scenari](../analytics/22-incertezza.md) e [in condizioni di rischio](../analytics/23-rischio.md).

---

## Verifica

??? exam "Confronta decisioni strategiche, tattiche e operative (orizzonte, rischio, frequenza, dati)."
    Vedi la tabella sopra. Strategiche: lungo periodo, rischio alto e poco reversibili, poche, alta direzione, dati esterni/aggregati/previsionali. Tattiche: medio periodo, rischio moderato, periodiche, quadri, dati interni aggregati per periodo. Operative: breve periodo, rischio minimo e reversibili, numerosissime, management operativo/dipendenti, dati interni di dettaglio in tempo reale.

??? exam "Cosa dice la classificazione di Gorry e Scott Morton?"
    Incrocia il grado di **struttura** del problema (strutturato, semistrutturato, non strutturato) con il **livello organizzativo** (operativo, tattico, strategico). Le decisioni strutturate si concentrano ai livelli bassi, quelle non strutturate ai livelli alti. È la base per capire **dove** un DSS è più utile: soprattutto nei problemi **semistrutturati**, dove una parte è automatizzabile e una parte resta al giudizio umano.

??? exam "Elenca e descrivi i passi del processo decisionale."
    1) Identificazione del problema/opportunità e degli obiettivi; 2) raccolta informazioni interne ed esterne; 3) generazione alternative; 4) valutazione delle alternative con criteri (costi, benefici, rischi); 5) scelta; 6) attuazione (persone, risorse); 7) monitoraggio e valutazione dell'impatto, con eventuali correzioni.

??? exam "Dai la definizione formale di problema decisionale e spiega ogni elemento."
    \(P=(X,\Omega,F,f,D,\Pi)\): regione ammissibile, scenari, impatti, funzione impatto \(f:X\times\Omega\to F\), decisori, relazioni di preferenza \(\Pi(d)\subseteq F\times F\). Lo scopo è trovare \(x^*\) o \(X^*\) soddisfacenti per i decisori.

??? exam "Quali sono i tre fattori complicanti e a quali modelli portano?"
    Preferenze complesse (multi-obiettivo, AHP, Electre), scenari molteplici (programmazione robusta se l'incertezza è assoluta, stocastica se è probabilistica), decisori molteplici (teoria dei giochi se indipendenti, decisioni di gruppo se devono coordinarsi). Senza fattori complicanti: programmazione matematica.

??? exam "Differenza tra decisioni programmate e non programmate."
    Le programmate sono ricorrenti, guidate da regole e criteri noti, insegnabili, a basso coinvolgimento. Le non programmate sono nuove, con criteri poco definiti e informazioni ambigue, richiedono giudizio e creatività, ad alto coinvolgimento.

??? exam "Formula il problema della dieta."
    \(\min \sum_i c_i x_i\) s.t. \(\sum_i a_{ji}x_i \ge b_j\ \forall j\), \(x_i\ge 0\). Variabili: quantità di ogni alimento; vincoli: fabbisogno minimo di ogni nutriente.
