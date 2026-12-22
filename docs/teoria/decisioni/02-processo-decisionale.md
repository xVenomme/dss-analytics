# 2 · Il processo decisionale

!!! abstract "In breve"
    - Le decisioni si classificano per **livello** (strategiche, tattiche, operative), per **struttura** (strutturate, semistrutturate, non strutturate) e per **ricorrenza** (programmate / non programmate).
    - Il processo decisionale ha **7 passi**: dal capire il problema fino al monitoraggio dei risultati.
    - Un problema di decisione si scrive come sestupla \(P=(X,\Omega,F,f,D,\Pi)\).
    - I **tre fattori complicanti** (preferenze complesse, più scenari, più decisori) dicono quale famiglia di modelli usare.

*Lezione 2 — mer 23/9/2026*

---

## Perché usare metodi quantitativi

- Una volta si decideva con **esperienza, intuito e buon senso**.
- Oggi matematica e informatica permettono di **confrontare in modo sistematico le alternative** e trovare la migliore secondo un **criterio esplicito**, anche quando le opzioni sono tantissime e in conflitto.
- Nomi diversi (analytics, ricerca operativa, management science, programmazione matematica…), stesso scopo: **decidere meglio con metodi quantitativi**.

!!! tip "Frase da ricordare"
    I metodi quantitativi **non sostituiscono** esperienza e intuito: li rendono **espliciti, discutibili e verificabili**.

- Per decidere bene servono informazioni **pertinenti e adeguate**: dati storici o raccolti apposta (fatti, numeri, impressioni, grafici…), da più fonti, messi insieme e organizzati.
- **Modellizzazione** = organizzare ed esaminare le informazioni sulle opzioni per capire **cosa succede** scegliendo ciascuna alternativa. Un modello può essere informale oppure un insieme di relazioni matematiche anche complesse.

### Esempio: il problema della dieta

Cosa mangio? Posso prendere la prima cosa che mi piace, oppure usare la **Programmazione Lineare** per trovare la combinazione di cibi **più economica** che copre tutti i fabbisogni nutrizionali.

- \(n\) alimenti; l'alimento \(i\) costa \(c_i\) a unità;
- \(m\) nutrienti; del nutriente \(j\) ne servono almeno \(b_j\) unità al giorno;
- un'unità di alimento \(i\) contiene \(a_{ji}\) unità del nutriente \(j\);
- variabile \(x_i\) = quante unità dell'alimento \(i\) compro.

\[
\min \sum_{i=1}^{n} c_i x_i \quad \text{s.t.} \quad \sum_{i=1}^{n} a_{ji} x_i \ge b_j \;\; (j=1,\dots,m), \qquad x_i \ge 0
\]

In forma matriciale: \(\min\, c^T x\) con \(Ax \ge b,\ x\ge 0\).

!!! info "Un po' di storia"
    Uno dei primi problemi di ottimizzazione (anni '30–'40), nato per ridurre il costo del cibo dei soldati USA.

    - **Stigler** stima con un metodo euristico una dieta da circa 40 \$ l'anno (prezzi 1939).
    - Nel 1947 lo si risolve con il nuovissimo **metodo del simplesso**: 9 vincoli, 77 variabili, 9 persone con calcolatrici da tavolo, circa 120 giorni-uomo.
    - Risultato: l'euristica di Stigler sbagliava di appena **24 centesimi** l'anno. È il primo calcolo di ottimizzazione "su larga scala".

---

## Chi decide in azienda

Si decide **a tutti i livelli**. Tante decisioni operative sono piccole e ripetitive: migliorarne una rende poco, ma **migliorarne centinaia di migliaia** fa una bella differenza a fine anno.

Quattro livelli: (1) alta direzione, (2) quadri e team di progetto, (3) management operativo, (4) singoli dipendenti.

## Come si classificano le decisioni

### Per struttura del problema

| Tipo | Com'è |
|---|---|
| **strutturate** | ripetitive, di routine: c'è una **procedura** da seguire |
| **semistrutturate** | una parte si risolve con una procedura, il resto è **giudizio** del decisore |
| **non strutturate** | nessuna procedura: serve giudizio e intuito **già per definire il problema** |

**Gorry e Scott Morton (1971)**: incrociano **struttura** del problema e **livello** organizzativo.

- decisioni **strutturate** → soprattutto ai livelli **bassi** (operativo, dipendenti);
- **semistrutturate** → quadri e team di progetto;
- **non strutturate** → **alta direzione**.

### Per livello: strategiche, tattiche, operative

| | **Strategiche** | **Tattiche** | **Operative** |
|---|---|---|---|
| di cosa parlano | direzione generale e politiche dell'impresa | trasformano la strategia in piani, risorse, obiettivi | attività di tutti i giorni |
| orizzonte | lungo (da 1 a più anni) | medio (mesi – 1 anno) | breve (giorno – settimana) |
| rischio | **alto**, effetti difficili da annullare | moderato, risultati più prevedibili | minimo, facili da correggere |
| quante | poche, non si ripetono | periodiche (mensili/trimestrali) | tantissime, ripetitive |
| chi decide | alta direzione | quadri (a volte alta direzione) | management operativo, dipendenti |
| esempi | fusioni e acquisizioni, nuove linee di prodotto, grandi impianti, struttura del capitale | prezzi, capacità produttiva, budget, contratti di acquisto | programmazione della produzione, manutenzione, riordino scorte, fido a un cliente |
| dati che servono | **esterni, aggregati, previsionali** (mercato, economia, leggi, tecnologia) | **interni, aggregati per periodo** (costi, vendite, budget vs consuntivo) | **interni, di dettaglio, in tempo reale** (ordini, KPI, credito, spedizioni) |

### Programmate vs non programmate

I manager hanno poco tempo: conviene distinguere le decisioni "di routine" da quelle che chiedono attenzione.

=== "Programmate"
    - si **ripetono** nel tempo;
    - si può scrivere un **insieme di regole**; i criteri sono noti o si stimano bene;
    - i manager si creano delle **euristiche** (scorciatoie mentali);
    - si **insegnano** facilmente a un nuovo decisore;
    - dette anche *di routine* o **a basso coinvolgimento**.

=== "Non programmate"
    - **nuove** e non strutturate;
    - criteri **poco definiti**, informazioni **ambigue o incomplete**;
    - servono **giudizio e creatività**;
    - dette anche *non di routine* o **ad alto coinvolgimento**.

**Alto vs basso coinvolgimento**

- **alto**: scelte rare, complesse, costose, che richiedono tempo (comprare casa, assumere una figura chiave);
- **basso**: scelte frequenti, semplici, economiche, veloci (un pacchetto di gomme, la cancelleria per l'ufficio).

### Le due classificazioni insieme

| | Non programmate (una tantum) | Programmate (ricorrenti) |
|---|---|---|
| **strategiche**: cambiano la rotta, effetti per anni | investire in un nuovo stabilimento | revisione annuale del portafoglio prodotti |
| **tattiche**: correggono la rotta, toccano singoli reparti, effetti per mesi | sostituire alcuni macchinari | quanto produrre il mese prossimo |
| **operative**: tante piccole decisioni, decisive tutte insieme | cambiare il calendario di manutenzione | turni del personale della settimana prossima |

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

1. **Identificare opportunità e problemi.** Il problema va definito in modo **chiaro**: se lo sbaglio o resto troppo generico, tutto il resto è compromesso. Qui fisso anche gli **obiettivi**, dicendo **quanto** e **che qualità** di risultato voglio.
2. **Raccogliere le informazioni.** Guardo **dentro** l'azienda (dove è andata bene e dove male) e **fuori** (studi, ricerche di mercato, consulenti). Occhio a non affogare nei dati.
3. **Generare le alternative.** Modi diversi di risolvere il problema: ovvi oppure innovativi.
4. **Valutare le alternative.** Pro e contro, cosa hanno fatto altre aziende, ostacoli contro benefici. Criteri fissati prima: qualità, costi, benefici, **incertezze e rischi**.
5. **Decidere.** Sembra facile, ma la scelta quasi mai è netta e senza dubbi.
6. **Attuare.** È il ponte tra decisione e risultati. Serve **attenzione alle persone coinvolte** e una buona **pianificazione delle risorse**.
7. **Monitorare e valutare.** Finché non guardo l'**impatto** il processo non è finito: problema risolto? obiettivi raggiunti? servono correzioni? Il momento della verifica lo fisso già al passo 1.

!!! tip "Quando un processo decisionale è efficace"
    La qualità della decisione dipende da **qualità e adeguatezza delle informazioni**, **quante alternative** considero e **quanto è pertinente l'analisi**. Più informazioni non vuol dire per forza meglio: servono informazioni e analisi **del tipo giusto**.

---

### Il ciclo di Simon

Herbert **Simon** (1982) vede la decisione come un **ciclo** in poche fasi. È lo stesso processo dei 7 passi, raccontato in modo più compatto:

--8<-- "fig/simon.svg"

| Fase di Simon | Passi corrispondenti |
|---|---|
| **Intelligence**: capisco che c'è un problema e raccolgo dati | 1, 2 |
| **Design**: costruisco le alternative e il modello | 3 |
| **Choice**: valuto e scelgo | 4, 5 |
| **Implementation**: attuo e controllo | 6, 7 |

Da ricordare: è **ciclico**. Se in una fase mi accorgo che qualcosa non va, torno indietro.

---

## Formalizzare un problema di decisione

### Le parole da usare

| Termine | Significato |
|---|---|
| **sistema** | la parte di mondo su cui la decisione ha effetto |
| **alternativa / soluzione** | come fisso gli aspetti **controllabili** |
| **scenario / esito** | gli aspetti **non controllabili** |
| **configurazione** | coppia (alternativa, scenario) |
| **impatto** | tutto ciò che di una configurazione conta per decidere |
| **decisore** | chi partecipa alla scelta |
| **attore** | ha interessi in gioco e può influenzare indirettamente, ma non sceglie |
| **preferenza** | quanto preferisco un impatto rispetto a un altro: è una relazione tra **coppie** di impatti, non un punteggio |

**Problema decisionale** = scegliere un'alternativa che porti il sistema in una configurazione con impatto **preferito** dai decisori. Il problema è che la configurazione dipende anche dallo **scenario**, che non controllo.

??? example "Esempi da saper rifare (sistema / alternativa / scenario / impatto / decisore)"
    | Problema | Sistema | Alternativa | Scenario | Impatto | Decisore |
    |---|---|---|---|---|---|
    | cercare parcheggio | strade e parcheggi della zona | traiettoria (percorso + orario) | dove e quando si liberano i posti | tempo di guida + tempo a piedi | guidatore (e passeggeri?) |
    | termostato in aula | l'aula | posizione del regolatore | temperatura esterna, sole | temperatura (e umidità) interna | chi sta in aula (tutti o il docente?) |
    | comprare un'auto | mercato auto, carburante, riparazioni | l'auto scelta | prezzi, incidenti, tariffe | caratteristiche lungo tutta la vita dell'auto | acquirente (e famiglia) |
    | turno di Risiko | mappa, armate, carte | attacchi (da dove, verso dove, quante armate) | risultato dei dadi | armate distrutte per giocatore | i giocatori |

### Definizione formale

Un problema decisionale è la **sestupla**

\[
P = (X,\ \Omega,\ F,\ f,\ D,\ \Pi)
\]

- \(X\) = **regione ammissibile**: le alternative che rispettano i vincoli fisici, economici, legali, organizzativi;
- \(\Omega\) = **spazio campionario**: gli scenari possibili;
- \(F\) = **spazio degli indicatori**: gli impatti possibili;
- \(f : X \times \Omega \to F\) = **funzione impatto** (o obiettivo): a ogni configurazione \((x,\omega)\) associa il suo impatto \(f(x,\omega)\);
- \(D\) = **decisori** (attori, agenti);
- \(\Pi : D \to 2^{F\times F}\): a ogni decisore \(d\) associa la sua **relazione di preferenza** \(\Pi(d)\subseteq F\times F\), cioè un insieme di coppie di impatti.

**Obiettivo**: trovare \(x^*\in X\) (o un insieme \(X^*\subseteq X\)) che i decisori trovano soddisfacente, confrontando gli impatti \(f(x^*,\omega)\) con gli altri impatti possibili.

Preferire un impatto a un altro = accettare di sostituire il secondo con il primo.

### I tre fattori complicanti

Caso "facile": **una** preferenza esprimibile con un obiettivo, **uno** scenario, **un** decisore → **programmazione matematica**. Ogni volta che una di queste cose si complica, cambia la famiglia di modelli:

| Fattore complicante | Caso | Famiglia di modelli |
|---|---|---|
| nessuno | preferenza, scenario e decisore semplici | **programmazione matematica** |
| **preferenze complesse** | più obiettivi | programmazione **multi-obiettivo** |
| | preferenza non esprimibile con obiettivi | **analisi gerarchica** (AHP) |
| | preferenza non transitiva | metodi **Electre** |
| **più scenari** | incertezza totale (non conosco le probabilità) | decisioni in condizioni di **ignoranza**, **programmazione robusta** |
| | incertezza con probabilità note | decisioni in condizioni di **rischio**, **programmazione stocastica** |
| **più decisori** | decisori indipendenti | **teoria dei giochi** |
| | decisori che devono coordinarsi | **decisioni di gruppo** |

!!! note "Collegamenti"
    Gli scenari multipli tornano nelle lezioni su [ottimizzazione robusta e a scenari](../analytics/22-incertezza.md) e [in condizioni di rischio](../analytics/23-rischio.md).

---

## Verifica

??? exam "Confronta decisioni strategiche, tattiche e operative (orizzonte, rischio, frequenza, dati)."
    Strategiche: lungo periodo, rischio alto e poco reversibili, poche, alta direzione, dati esterni/aggregati/previsionali. Tattiche: medio periodo, rischio moderato, periodiche, quadri, dati interni aggregati per periodo. Operative: breve periodo, rischio minimo e reversibili, tantissime, management operativo e dipendenti, dati interni di dettaglio in tempo reale.

??? exam "Cosa dice la classificazione di Gorry e Scott Morton?"
    Incrocia la **struttura** del problema (strutturato, semistrutturato, non strutturato) con il **livello organizzativo** (operativo, tattico, strategico). Le decisioni strutturate stanno ai livelli bassi, quelle non strutturate ai livelli alti. Serve a capire **dove** un DSS aiuta di più: nei problemi **semistrutturati**, dove una parte si automatizza e una parte resta al giudizio umano.

??? exam "Elenca e descrivi i passi del processo decisionale."
    1) Identificare problema/opportunità e obiettivi; 2) raccogliere informazioni interne ed esterne; 3) generare alternative; 4) valutarle con criteri (costi, benefici, rischi); 5) scegliere; 6) attuare (persone, risorse); 7) monitorare l'impatto e correggere se serve.

??? exam "Dai la definizione formale di problema decisionale e spiega ogni elemento."
    \(P=(X,\Omega,F,f,D,\Pi)\): regione ammissibile, scenari, impatti, funzione impatto \(f:X\times\Omega\to F\), decisori, relazioni di preferenza \(\Pi(d)\subseteq F\times F\). Lo scopo è trovare \(x^*\) o \(X^*\) che soddisfano i decisori.

??? exam "Quali sono i tre fattori complicanti e a quali modelli portano?"
    Preferenze complesse (multi-obiettivo, AHP, Electre); più scenari (programmazione robusta se non conosco le probabilità, stocastica se le conosco); più decisori (teoria dei giochi se indipendenti, decisioni di gruppo se devono coordinarsi). Senza fattori complicanti: programmazione matematica.

??? exam "Differenza tra decisioni programmate e non programmate."
    Programmate: ricorrenti, guidate da regole e criteri noti, insegnabili, a basso coinvolgimento. Non programmate: nuove, criteri poco definiti e informazioni ambigue, servono giudizio e creatività, ad alto coinvolgimento.

??? exam "Formula il problema della dieta."
    \(\min \sum_i c_i x_i\) s.t. \(\sum_i a_{ji}x_i \ge b_j\ \forall j\), \(x_i\ge 0\). Variabili: quanto compro di ogni alimento. Vincoli: fabbisogno minimo di ogni nutriente.
