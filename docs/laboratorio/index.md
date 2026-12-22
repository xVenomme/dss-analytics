# Laboratorio di Metodi Decisionali

!!! abstract "In breve"
    Il laboratorio insegna a portare a termine un **progetto di ricerca operativa**: dal problema reale al modello, dal modello al **software** (AMPL, CPLEX, Gurobi, Hexaly) e infine alla **valutazione sperimentale** degli algoritmi. **L'esame del laboratorio è un progetto**, discusso con una presentazione finale. Non c'è uno scritto.

*Lezioni del venerdì (dal 6/11/2026 il venerdì è dedicato al laboratorio)*

---

## Come funziona il modulo

| | |
|---|---|
| **Obiettivo** | saper concepire, sviluppare e concludere un progetto complesso di ricerca operativa |
| **Contenuti** | approccio modellistico, richiami di programmazione matematica, software (AMPL, CPLEX, Gurobi, Hexaly), valutazione delle prestazioni degli algoritmi, progetti |
| **Esame** | valutazione del **progetto** con **presentazione finale** |
| **Scadenze** | nessuna scadenza fissa. Chi sostiene le prove intermedie e segue il laboratorio come **secondo modulo** di DSS and Analytics discute il progetto **entro fine febbraio 2027** |
| **Ricevimento** | su appuntamento (vedi i canali ufficiali del corso) |

## Pagine del laboratorio

<div class="grid cards" markdown>

- **[AMPL — le basi](ampl-basi.md)**
  I tre file (`.mod`, `.dat`, `.run`), insiemi, parametri, variabili, vincoli, comandi, `amplpy` e Colab.
- **[AMPL — esercizi svolti](ampl-esercizi.md)**
  Trasporto con varianti, produzione, UFL, diagnosi dell'inammissibilità, catena di modelli con `printf`.
- **[TSP e generazione di vincoli](ampl-tsp.md)**
  Sottocicli, script dinamico in AMPL, schema generale *master / separazione / aggiungi*.
- **[CPLEX](cplex.md)**
  Formato LP, ottimizzatore interattivo, linguaggio OPL, facility location, cenni a Python.

</div>

---

## Il progetto d'esame

### Esempi di aree di progetto

Le idee proposte a lezione riguardano problemi realistici. Ecco le aree, riassunte:

- **Manutenzione preventiva** su una linea di produzione. Si modella come **open shop scheduling** con finestre di disponibilità delle macchine, precedenze, attività di gruppo e tempi di spostamento degli operatori. Ci sono più obiettivi: attività rinviate, inattività degli operatori, spostamenti.
- **Scheduling multi-agente**: più agenti con obiettivi propri condividono le stesse risorse (una macchina, sale operatorie, colonnine di ricarica). Si confrontano la soluzione centralizzata e quella equa, si cercano frontiere di Pareto.
- **Smart city**: irrigazione con acqua scarsa, raccolta rifiuti con cassonetti a sensori, ricarica di flotte elettriche nella smart grid, posizionamento e invio delle ambulanze.
- **Last-mile delivery**: flotte miste furgoni/cargo bike con finestre orarie, reti di parcel locker (localizzazione + assegnamento), furgone + drone, crowdshipping.
- **Carbon footprint ospedaliero**: scheduling delle sale operatorie (makespan + energia), raccolta dei rifiuti sanitari (routing), scorte farmaceutiche, impianti HVAC, manutenzione delle apparecchiature biomediche.
- **Trapianto di organi**: ridurre la durata di un progetto (grafo aciclico) "rimuovendo" archi; *sequential testing problem*; analisi descrittiva e predittiva di dati di processo.

### Workflow in 4 fasi

```mermaid
flowchart LR
  A["1 · Scelta e analisi<br/>del problema"] --> B["2 · Scelta di due<br/>approcci risolutivi"]
  B --> C["3 · Fase sperimentale<br/>implementazione · istanze · analisi"]
  C --> D["4 · Presentazione<br/>finale"]
```

1. **Scelta e analisi del problema**: descrivere il problema, il contesto, gli obiettivi e i vincoli.
2. **Scelta degli approcci risolutivi**: tipicamente **due** approcci, per esempio un modello di PLI risolto con un solver e un'euristica o metaeuristica. La scelta va **motivata** (applicabilità, efficacia).
3. **Fase sperimentale**: (a) implementazione, (b) generazione delle istanze di test, (c) analisi dei risultati.
4. **Presentazione finale**: problema, approccio e sua motivazione, prove sperimentali, analisi critica, conclusioni e sviluppi futuri. Servono grafici e tabelle.

Le fasi 1–2 si fanno **con la docente**, la 3 **sotto la sua supervisione**, la 4 **in autonomia**.

---

## Come si testa un algoritmo (fase sperimentale)

È la parte più "metodologica" del laboratorio e serve anche per la tesina implementativa. Lo schema è lo stesso per un'**euristica** e per un **modello di PLI**; cambia solo il punto 3.

| Passo | Euristica | Modello PLI |
|---|---|---|
| **1. Obiettivi del test** | **efficacia** (qualità della soluzione rispetto all'ottimo o a un benchmark) e/o **efficienza** (tempo, memoria, iterazioni) | idem |
| **2. Istanze** | piccole, medie e grandi; si variano i parametri significativi (robustezza); se possibile istanze reali o benchmark di letteratura | idem |
| **3. Esecuzione** | si eseguono **più run** se l'algoritmo è randomizzato; si registrano soluzione, tempo e iterazioni | si fissano i **criteri di arresto** del solver (tempo massimo, gap, nodi); si registrano obiettivo, variabili e tempo |
| **4. Efficacia** | confronto con l'ottimo (se noto) o con altri algoritmi; **gap %**, deviazione media, tasso di successo | gap rispetto all'ottimo o al miglior bound |
| **5. Efficienza** | tempi e **scalabilità** (come cresce il tempo con la dimensione) | idem |
| **6. Analisi** | legame tra caratteristiche delle istanze e prestazioni; punti di forza e limiti | sensibilità e robustezza delle soluzioni |
| **7. Documentazione** | parametri, generazione delle istanze, metriche | parametri del solver e delle istanze, metriche |

### Metriche da conoscere

- **Gap percentuale** di un'euristica su un problema di minimo:

    \[
    \text{gap}\% = 100\cdot\frac{z_H - z^*}{z^*}
    \]

    dove \(z^*\) è l'ottimo, oppure il miglior valore noto o il miglior *lower bound*. In quest'ultimo caso il gap è una **sovrastima** dell'errore vero.
- **MIP gap** del solver: \(\dfrac{|z_{\text{inc}} - z_{\text{bound}}|}{|z_{\text{inc}}|}\), cioè la distanza tra la migliore soluzione intera trovata (*incumbent*) e il miglior bound. Se un solver si ferma per limite di tempo, va **sempre** riportato.
- Per algoritmi randomizzati: **media, deviazione standard, migliore e peggiore** su \(k\) run, più la percentuale di run che trovano l'ottimo (*success rate*).
- Grafici tipici: **tempo vs dimensione** (scala log se esplode), **gap vs istanza**, box-plot dei gap per classe di istanze, **profili di prestazione** per confrontare più algoritmi.

!!! tip "Tabella dei risultati tipo"
    | Istanza | n | z* (solver) | tempo solver | z euristica (media su 10 run) | gap medio % | tempo euristica |
    |---|---|---|---|---|---|---|
    | piccola-1 | 20 | … | … | … | … | … |
    | media-1 | 100 | … (limite 600 s, gap …) | 600 | … | … | … |

    Una colonna "stato" (ottimo / limite di tempo) evita confronti scorretti.

---

??? exam "Verifica — domande tipo"
    **Come imposteresti la fase sperimentale per confrontare un modello PLI e una metaeuristica sullo stesso problema?**
    Prima si definiscono gli obiettivi (qualità e tempo). Poi si genera un insieme di istanze di dimensione crescente, variando i parametri chiave e includendo, se possibile, benchmark. Il solver gira con un limite di tempo e si registrano ottimo o incumbent, bound, gap e tempo. La metaeuristica, se randomizzata, gira più volte per istanza: si registrano media e migliore soluzione e il tempo. Si calcola il gap % rispetto all'ottimo, o al bound se l'ottimo non è noto. Infine si studia la scalabilità con grafici tempo–dimensione e si commenta per quali istanze conviene un approccio o l'altro.

    **Perché un'euristica randomizzata va eseguita più volte?**
    Perché un solo run può essere fortunato o sfortunato. Media, varianza e tasso di successo misurano la **robustezza**, non solo la qualità del caso migliore.

    **Che cosa significa che il solver termina con gap 3%?**
    La soluzione trovata è al più il 3% peggiore dell'ottimo, perché il bound garantisce che non esiste nulla di meglio oltre quella soglia. L'ottimalità non è però dimostrata.
