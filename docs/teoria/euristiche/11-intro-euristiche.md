# 11 · Introduzione agli algoritmi euristici

!!! abstract "In breve"
    - **Euristica** = algoritmo che **non garantisce** niente sulla qualità della soluzione (e a volte nemmeno sul tempo). Però in pratica spesso va **meglio** degli algoritmi approssimati.
    - Due famiglie: **costruttive** (costruisco una soluzione da zero; polinomiali, legate al problema) ed **enumerative / di miglioramento** (esploro più soluzioni: ricerca locale, metaeuristiche, B&B troncato).
    - Come si valutano: **analisi teorica a priori** (complessità, rapporto di approssimazione) e soprattutto **analisi sperimentale a posteriori** (qualità, tempi, robustezza) con esperimenti **riproducibili**.

*Lezione 13 — mar 20/10/2026*

---

## Come si affrontano i problemi difficili

| Approccio | Garanzia sulla qualità | Tempo |
|---|---|---|
| **esatto** (enumerazione implicita: B&B, B&C, PD) | l'ottimo | esponenziale nel caso peggiore |
| **approssimazione** | entro un fattore garantito dall'ottimo | polinomiale |
| **euristica** | **nessuna** | di solito polinomiale (non sempre) |

Nel caso peggiore un'euristica può dare soluzioni lontanissime dall'ottimo e/o metterci un tempo esponenziale. **Però** le buone euristiche, sulla maggior parte delle istanze vere, fanno meglio degli algoritmi approssimati → spesso si **preferiscono**.

!!! info "Da dove viene la parola"
    Dal greco *heurískō* = "trovo" (*héurēka* = "ho trovato", l'aneddoto di Archimede e la corona d'oro). Il termine moderno si diffonde dall'Ottocento.

## Classificazione

```mermaid
flowchart TB
  E[Algoritmi euristici] --> C[Costruttivi<br/>costruiscono una soluzione da zero]
  E --> En[Enumerativi<br/>esaminano più soluzioni, scelgono la migliore]
  En --> M1[Modificano un po' soluzioni già note<br/>→ ricerca locale, metaeuristiche]
  En --> M2[Risolvono sottoproblemi parziali più piccoli<br/>→ tecniche basate sulla PL, B&B troncato]
```

| | Costruttivi | Enumerativi |
|---|---|---|
| idea | parto da vuoto (o da una soluzione parziale) e aggiungo pezzi, sfruttando la struttura delle soluzioni | genero e confronto più soluzioni |
| legame col problema | **forte** | approcci generali, da **adattare** |
| tempo | di solito **polinomiale** | nel caso peggiore anche esponenziale |
| esempi | greedy per knapsack, nearest neighbor, insertion, savings | ricerca locale, tabu search, SA, GA, B&B troncato |

**B&B e B&C usati come euristiche**:

1. mi fermo dopo un tempo limite;
2. mi fermo quando il gap tra soluzione corrente e lower bound scende sotto una soglia;
3. nel branching genero solo alcuni sottoproblemi, buttando via apposta parte delle soluzioni.

---

## Come si valuta un'euristica

### Analisi teorica (a priori)

- **complessità** nel caso peggiore;
- eventuale **rapporto di approssimazione** (quanto può allontanarsi dall'ottimo nel caso peggiore).

### Analisi sperimentale (a posteriori)

Guarda come l'algoritmo **va davvero**:

- **tempo di calcolo** (al posto della complessità teorica);
- **qualità delle soluzioni** (al posto della garanzia di approssimazione);
- **robustezza** rispetto ai parametri delle **istanze** e a quelli dell'**algoritmo**;
- **confronto** tra algoritmi diversi per lo stesso problema;
- come **migliorare** l'algoritmo.

I due numeri che guardo: **valore della soluzione** e **tempo per trovarla**.

### Progettare gli esperimenti

Il **data set** deve avere istanze:

- di **dimensioni diverse**;
- con **caratteristiche** diverse (es. grafi con densità, grado, diametro diversi);
- di **tipi** diversi: per applicazione (logistica, telecomunicazioni, produzione...), per come sono generate (realistiche, artificiali, trasformate da altri problemi), per distribuzione (uniforme, normale, esponenziale...).

Meglio istanze con **ottimo noto**; se no, calcolo almeno un **bound**.

**Riproducibilità** (checklist):

- istanze pubbliche (benchmark noti) o generate e messe a disposizione;
- descrizione completa dell'algoritmo, **parametri compresi**;
- dettagli di implementazione (linguaggio, compilatore), **hardware**, sistema operativo, RAM.

### Analizzare i risultati

**Qualità**: un esperimento = (istanza, parametri, seme casuale) → valore della soluzione. Ripeto tanti esperimenti e uso la statistica. Indicatore tipico (problema di minimo):

\[
\text{errore relativo} = \frac{z_H - z^*}{z^*}
\]

(\(z_H\) = euristica, \(z^*\) = ottimo o bound) → ne guardo **media** e **varianza**.
Difetti: media e varianza si fanno influenzare da pochi **casi anomali**; senza l'ottimo l'errore è solo **stimato**.

**Tempo**: fissata la dimensione \(n\), le istanze sono lo spazio degli esiti e il tempo \(T_A(I)\) è una **variabile aleatoria** → ne studio valore atteso e varianza. Per algoritmi polinomiali, fissati i parametri importanti, la media è affidabile.

**Confronto**: confrontare algoritmi con tempi molto diversi è **scorretto** (a meno che il tempo non sia critico). A **domina** B se dà soluzioni **migliori** e ci mette **meno** tempo. Di solito però c'è un **compromesso precisione/velocità**.

**Grafici**: **SQD** (*Solution Quality Distribution*: come si distribuisce la qualità) e **RTD** (*Run Time Distribution*: come si distribuiscono i tempi).

---

## Verifica

??? exam "Che cos'è un algoritmo euristico? Perché si usa se non dà garanzie?"
    Un algoritmo che cerca buone soluzioni senza garantirne la qualità (e a volte il tempo). Si usa perché sui problemi NP-difficili gli esatti sono troppo lenti per istanze grandi, mentre in pratica le buone euristiche trovano soluzioni vicine all'ottimo in poco tempo, spesso meglio degli algoritmi approssimati.

??? exam "Classifica gli algoritmi euristici."
    Costruttivi (costruiscono una soluzione da zero, legati al problema, polinomiali) ed enumerativi (esplorano più soluzioni: modificando soluzioni note — ricerca locale e metaeuristiche — oppure risolvendo sottoproblemi — tecniche basate sulla PL, B&B troncato).

??? exam "Come si conduce l'analisi sperimentale di un'euristica?"
    Data set vario (dimensioni, caratteristiche, tipi), se possibile con ottimo noto o bound; esperimenti riproducibili (istanze pubbliche, parametri, hardware, software); misure: errore relativo (media, varianza), tempo come variabile aleatoria; confronto con dominanza e trade-off; grafici SQD e RTD.
