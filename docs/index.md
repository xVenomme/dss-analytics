---
hide:
  - navigation
---

# DSS & Analytics — appunti di studio

Appunti **rielaborati** per l'esame di **Decision Support Systems and Analytics** (Laurea Magistrale, a.a. 2026/27): teoria, esempi svolti, domande d'esame con risposta, quiz, flashcard e formulario.

<div class="countdown" data-date="2026-12-14T18:00:00+01:00" data-label="Prova intermedia · lun 14/12/2026 ore 18 · aula N11"></div>

!!! info "L'esame in due righe"
    **Prova scritta** con domande prevalentemente **aperte** su tutto il programma, più una **tesina** (teorica o implementativa), le cui modalità vengono presentate a lezione il 9/12. Il **laboratorio** si valuta a parte, con un **progetto** e una presentazione finale. Dettagli: [Esame](esame/index.md).

## Da dove partire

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
  CR --> A["<b>Analytics</b><br/>predictive · alberi ottimi<br/>approssimazione · prescriptive<br/>lezioni 25–28"]
  U --> A
  M -.-> L["<b>Laboratorio</b><br/>AMPL · CPLEX · progetto"]
```

| Sezione | Contenuto | Lezioni |
|---|---|---|
| [Decisioni e DSS](teoria/decisioni/index.md) | DSS, business analytics, processo decisionale, formalizzazione | 1–3 |
| [Modelli](teoria/modelli/index.md) | simulazione, PL/PLI/PNL, esercizi di formulazione, solver, sanità, localizzazione | 4–10 |
| [Complessità e TSP](teoria/complessita/index.md) | P, NP, NP-completezza, TSP e formulazioni | 11–12 |
| [Euristiche](teoria/euristiche/index.md) | costruttive, ricerca locale, metaeuristiche, quantum annealing | 13–21 |
| [Casi reali e Analytics](teoria/analytics/index.md) | casi reali, incertezza, rischio, predictive, OCT, approssimazione e online | 22–28 |
| [Laboratorio](laboratorio/index.md) | AMPL, TSP dinamico, CPLEX, progetto d'esame | venerdì |

!!! note "Cosa sono (e cosa non sono) questi appunti"
    Sono appunti personali **scritti da zero**: gli esempi numerici sono inventati e verificati, e i contenuti seguono il programma svolto a lezione. **Non sostituiscono** slide, articoli e comunicazioni ufficiali del corso, da consultare sui canali del docente.
