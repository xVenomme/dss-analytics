---
hide:
  - navigation
---

# DSS & Analytics — appunti di studio

Appunti **rielaborati** per l'esame di **Decision Support Systems and Analytics** (Laurea Magistrale, a.a. 2026/27): teoria, esempi svolti, domande d'esame con risposta, quiz, flashcard e formulario.

<div class="countdown" data-date="2026-12-14T18:00:00+01:00" data-label="Prova intermedia · lun 14/12/2026 ore 18 · aula N11"></div>

!!! info "L'esame in due righe"
    **Prova scritta** con domande prevalentemente **aperte** su tutto il programma, più una **tesina** (teorica o implementativa), le cui modalità sono state presentate a lezione il 9/12 (vedi [Tesine](esame/tesine.md)). Il **laboratorio** si valuta a parte, con un **progetto** e una presentazione finale. Dettagli: [Esame](esame/index.md).

## Teoria: tutti gli argomenti

Ogni pagina spiega l'argomento con definizioni, modelli ed esempi svolti, e finisce con le domande di verifica. Su schermi stretti l'intero menu del sito si apre con l'icona **☰** in alto a sinistra.

<div class="grid cards" markdown>

- **Decisioni e DSS**

    - 1 · [Introduzione a DSS e Business Analytics](teoria/decisioni/01-introduzione.md)
    - 2 · [Il processo decisionale](teoria/decisioni/02-processo-decisionale.md)
    - 3 · [I sistemi di supporto alle decisioni](teoria/decisioni/03-dss.md)

- **Modelli di programmazione matematica**

    - 4 · [Simulazione e programmazione matematica](teoria/modelli/04-programmazione-matematica.md)
    - 5 · [Esercizi di formulazione](teoria/modelli/05-esercizi-formulazione.md)
    - 6 · [Solutori e linguaggi di modellazione](teoria/modelli/06-solutori.md)
    - 7 · [Applicazioni in sanità](teoria/modelli/07-sanita.md)
    - 8 · [Localizzazione e catena del freddo](teoria/modelli/08-localizzazione.md)

- **Complessità e TSP**

    - 9 · [Complessità computazionale](teoria/complessita/09-complessita.md)
    - 10 · [Il problema del commesso viaggiatore](teoria/complessita/10-tsp.md)

- **Euristiche e metaeuristiche**

    - 11 · [Introduzione agli algoritmi euristici](teoria/euristiche/11-intro-euristiche.md)
    - 12 · [Euristiche costruttive](teoria/euristiche/12-costruttive.md)
    - 13 · [Ricerca locale](teoria/euristiche/13-ricerca-locale.md)
    - 14 · [Tabu Search](teoria/euristiche/14-tabu-search.md)
    - 15 · [Simulated Annealing](teoria/euristiche/15-simulated-annealing.md)
    - 16 · [Algoritmi genetici](teoria/euristiche/16-genetici.md)
    - 17 · [Quantum Annealing](teoria/euristiche/17-quantum-annealing.md)
    - 18 · [Altre metaeuristiche: ILS, VNS, GLS, GRASP, ALNS](teoria/euristiche/18-altre-metaeuristiche-1.md)
    - 19 · [Altre metaeuristiche: Scatter Search, Path Relinking, ACO, PSO](teoria/euristiche/19-altre-metaeuristiche-2.md)

- **Casi reali, incertezza e analytics**

    - 20 · [Caso: raccolta dei campioni biologici](teoria/analytics/20-caso-campioni.md)
    - 21 · [Caso: ordini in un magazzino](teoria/analytics/21-caso-magazzino.md)
    - 22 · [Scenari multipli e programmazione robusta](teoria/analytics/22-incertezza.md)
    - 23 · [Decisioni in condizioni di rischio](teoria/analytics/23-rischio.md)
    - 24 · [Predictive analytics](teoria/analytics/24-predictive.md)
    - 25 · [Alberi di classificazione ottimi](teoria/analytics/25-alberi-ottimi.md)
    - 26 · [Approssimazione e algoritmi online](teoria/analytics/26-approssimazione-online.md)
    - 27 · [Caso: donazione degli organi](teoria/analytics/27-caso-trapianti.md)
    - 28 · [Conclusioni: analytics, prescriptive e DSS](teoria/analytics/28-conclusioni.md)

- **Laboratorio**

    - [Il modulo e il progetto d'esame](laboratorio/index.md)
    - [AMPL — le basi](laboratorio/ampl-basi.md)
    - [AMPL — esercizi svolti](laboratorio/ampl-esercizi.md)
    - [TSP e generazione di vincoli](laboratorio/ampl-tsp.md)
    - [CPLEX](laboratorio/cplex.md)

</div>

## Strumenti per l'esame

<div class="grid cards" markdown>

- :material-calendar-check: **[Piano di studio fino al 14/12](esame/piano-studio.md)**
  Un piano giorno per giorno con caselle da spuntare e barra di avanzamento.
- :material-comment-question: **[Domande d'esame con risposta](esame/domande.md)**
  Le domande aperte tipiche, con una traccia di risposta per ciascuna.
- :material-head-check: **[Quiz](esame/quiz.md)** e **[Flashcard](esame/flashcard.md)**
  Autoverifica rapida, filtrabile per argomento.
- :material-function-variant: **[Formulario](esame/formulario.md)** e **[Glossario](esame/glossario.md)**
  Formule, criteri e definizioni in una pagina.

</div>

## Mappa del corso

```mermaid
flowchart TB
  D["<b>Decisioni e DSS</b><br/>lezioni 1–3"] --> M["<b>Modelli di PM</b><br/>PL · PLI · PNL · formulazioni<br/>lezioni 4–10"]
  M --> C["<b>Complessità e TSP</b><br/>P, NP · formulazioni TSP<br/>lezioni 11–12"]
  C --> E["<b>Euristiche</b><br/>costruttive · ricerca locale<br/>lezioni 13–15"]
  E --> MH["<b>Metaeuristiche</b><br/>TS · SA · GA · QA · ILS · VNS<br/>GRASP · ALNS · ACO · PSO<br/>lezioni 16–21"]
  MH --> CR["<b>Casi reali</b><br/>campioni biologici · magazzino<br/>lezioni 22–23"]
  D --> U["<b>Incertezza e rischio</b><br/>criteri · robustezza · EVPI<br/>lezioni 23–25"]
  CR --> A["<b>Analytics</b><br/>predictive · alberi ottimi<br/>approssimazione · online<br/>trapianti · prescriptive<br/>lezioni 25–28"]
  U --> A
  M -.-> L["<b>Laboratorio</b><br/>AMPL · CPLEX · progetto"]
```

| Sezione | Contenuto | Lezioni |
|---|---|---|
| [Decisioni e DSS](teoria/decisioni/index.md) | DSS, business analytics, processo decisionale, formalizzazione | 1–3 |
| [Modelli](teoria/modelli/index.md) | simulazione, PL/PLI/PNL, esercizi di formulazione, solver, sanità, localizzazione | 4–10 |
| [Complessità e TSP](teoria/complessita/index.md) | P, NP, NP-completezza, TSP e formulazioni | 11–12 |
| [Euristiche](teoria/euristiche/index.md) | costruttive, ricerca locale, metaeuristiche, quantum annealing | 13–21 |
| [Casi reali e Analytics](teoria/analytics/index.md) | casi reali, incertezza, rischio, predictive, OCT, approssimazione e online, trapianti, conclusioni | 22–28 |
| [Laboratorio](laboratorio/index.md) | AMPL, TSP dinamico, CPLEX, progetto d'esame | venerdì |

!!! note "Cosa sono (e cosa non sono) questi appunti"
    Sono appunti personali **scritti da zero**: gli esempi numerici sono inventati e verificati, e i contenuti seguono il programma svolto a lezione. **Non sostituiscono** slide, articoli e comunicazioni ufficiali del corso, da consultare sui canali del docente.
