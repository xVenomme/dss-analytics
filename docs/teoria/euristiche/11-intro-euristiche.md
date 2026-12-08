# 11 · Introduzione agli algoritmi euristici

!!! abstract "In breve"
    Un'**euristica** è un algoritmo che **non garantisce** la qualità della soluzione (né, a volte, il tempo), ma in pratica spesso si comporta **meglio** degli algoritmi approssimati. Si dividono in **costruttive** (costruiscono una soluzione da zero, polinomiali, dipendenti dal problema) e **enumerative/di miglioramento** (esplorano più soluzioni: ricerca locale, metaeuristiche, B&B troncato). Si valutano con **analisi teorica a priori** (complessità, rapporto di approssimazione) e soprattutto con **analisi sperimentale a posteriori** (qualità, tempi, robustezza) su esperimenti **riproducibili**.

*Lezione 13 — mar 20/10/2026*

---

## Come si risolvono i problemi difficili

| Approccio | Garanzia sulla qualità | Tempo |
|---|---|---|
| **Esatto** (enumerazione implicita: B&B, B&C, PD) | ottimo | esponenziale nel caso peggiore |
| **Approssimazione** | soluzione entro un fattore garantito dall'ottimo | polinomiale |
| **Euristica** | **nessuna** | di solito polinomiale (non sempre) |

Nel caso peggiore un'euristica può dare soluzioni molto lontane dall'ottimo e/o richiedere tempo esponenziale. **Ma** le buone euristiche, sulla maggior parte delle istanze reali, fanno meglio degli algoritmi approssimati → spesso sono **preferite**.

!!! info "Etimologia"
    Dal greco *heurískō* = "trovo" (*héurēka*, "ho trovato", l'esclamazione attribuita ad Archimede).

## Classificazione

```mermaid
flowchart TB
  E[Algoritmi euristici] --> C[Costruttivi<br/>costruiscono una soluzione da zero]
  E --> En[Enumerativi<br/>esaminano più soluzioni, scelgono la migliore]
  En --> M1[Modificano leggermente soluzioni note<br/>→ ricerca locale, metaeuristiche]
  En --> M2[Risolvono sottoproblemi parziali più piccoli<br/>→ tecniche basate sulla PL, B&B troncato]
```

| | Costruttivi | Enumerativi |
|---|---|---|
| Idea | si parte da una soluzione vuota/parziale e si aggiungono elementi | si generano e confrontano più soluzioni |
| Dipendenza dal problema | **forte** | approcci generali, da **adattare** |
| Tempo | di solito **polinomiale** | può essere esponenziale |
| Esempi | greedy per knapsack, nearest neighbor, insertion, savings | ricerca locale, tabu search, SA, GA, B&B troncato |

**B&B e B&C come euristiche**: (1) fermarsi dopo un tempo limite; (2) fermarsi quando il gap tra soluzione corrente e lower bound scende sotto una soglia; (3) nel branching generare solo alcuni sottoproblemi, scartando deliberatamente parte delle soluzioni.

---

## Valutare un'euristica

### Analisi teorica (a priori)

- **complessità** nel caso peggiore;
- eventuale **rapporto di approssimazione** (quanto può allontanarsi dall'ottimo nel caso peggiore).

### Analisi sperimentale (a posteriori)

Studia come l'algoritmo **funziona davvero**:

- **tempo di calcolo** (invece della complessità teorica);
- **qualità delle soluzioni** (invece della garanzia di approssimazione);
- **robustezza** rispetto ai parametri delle **istanze** e ai **parametri dell'algoritmo**;
- **confronto** tra algoritmi diversi;
- come **migliorare** l'algoritmo.

Due indicatori principali: **valore della soluzione** e **tempo per ottenerla**.

### Progettare gli esperimenti

Il **data set** deve contenere istanze:

- di **diverse dimensioni**;
- con **caratteristiche parametrizzate** diverse (es. densità, grado, diametro del grafo);
- di **tipi** diversi: per applicazione (logistica, telecomunicazioni, produzione...), per generazione (realistiche, artificiali, trasformate da altri problemi), per distribuzione (uniforme, normale, esponenziale...).

Usare se possibile istanze con **ottimo noto**; altrimenti calcolare almeno un **bound**.

**Riproducibilità**: istanze pubbliche (benchmark) o rese disponibili; descrizione completa dell'algoritmo **con i parametri**; dettagli di implementazione (linguaggio, compilatore), **hardware**, sistema operativo, RAM.

### Analizzare i risultati

**Qualità**: un esperimento = (istanza, parametri, seme casuale) → valore della soluzione. Si ripetono gli esperimenti e si usano strumenti statistici. Indicatori tipici:

\[
\text{errore relativo} = \frac{z_H - z^*}{z^*}
\]

(per un problema di minimo; \(z_H\) euristica, \(z^*\) ottimo o bound) → **media** e **varianza** dell'errore relativo.
*Svantaggi*: media e varianza sono sensibili ai **casi anomali**; senza ottimo l'errore è solo **stimato**.

**Tempo**: il tempo \(T_A(I)\) su istanze \(I\) di dimensione \(n\) fissata è una **variabile aleatoria**; se ne studiano valore atteso e varianza. Per algoritmi polinomiali, fissati i parametri rilevanti, la media è un indice affidabile.

**Confronto**: confrontare algoritmi con tempi molto diversi è **ingiusto** (a meno che il tempo non sia critico). A **domina** B se dà soluzioni **migliori** in **meno** tempo; di solito c'è un **trade-off precisione/velocità**.

**Diagrammi**: **SQD** (*Solution Quality Distribution*: distribuzione della qualità) e **RTD** (*Run Time Distribution*: distribuzione dei tempi).

---

## Verifica

??? exam "Che cos'è un algoritmo euristico? Perché si usa se non dà garanzie?"
    Un algoritmo che cerca buone soluzioni senza garantirne la qualità (e talvolta il tempo). Si usa perché per problemi NP-difficili gli esatti sono troppo lenti su istanze grandi, e nella pratica le buone euristiche trovano soluzioni vicine all'ottimo in tempi brevi, spesso meglio degli algoritmi approssimati.

??? exam "Classifica gli algoritmi euristici."
    Costruttivi (costruiscono una soluzione da zero, dipendenti dal problema, polinomiali) ed enumerativi (esplorano più soluzioni: per modifica di soluzioni note — ricerca locale e metaeuristiche — o per soluzione di sottoproblemi — tecniche basate sulla PL, B&B troncato).

??? exam "Come si conduce l'analisi sperimentale di un'euristica?"
    Data set vario (dimensioni, caratteristiche, tipi), possibilmente con ottimo noto o bound; esperimenti riproducibili (istanze pubbliche, parametri, hardware, software); misure: errore relativo (media, varianza), tempo come variabile aleatoria; confronto con dominanza e trade-off; grafici SQD e RTD.
