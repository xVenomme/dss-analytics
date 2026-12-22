# 23 · Decisioni in condizioni di rischio e alberi decisionali

!!! abstract "In breve"
    - **Rischio** = conosco le **probabilità** degli scenari → l'impatto \(f(x,\omega)\) è una **variabile aleatoria**.
    - La riassumo in un solo numero, scelto in base a come mi pongo verso il rischio: **valore atteso** (neutrale), **utilità attesa** (utilità concava = avverso), **media–varianza** (Markowitz), **VaR/CVaR** (guardo le code), **vincoli probabilistici**, **programmazione stocastica a due stadi**.
    - **EVPI** (valore dell'informazione perfetta) = il massimo che mi conviene pagare per sapere prima lo scenario; è uguale al **rammarico atteso minimo**.
    - Decisioni **in più fasi** → **alberi decisionali**, risolti **all'indietro**.

*Lezione 25 — mar 1/12/2026*

---

## Il modello

Rispetto all'ignoranza so una cosa in più: la **probabilità** \(\pi_\omega\) di ogni scenario (caso discreto) o la densità \(\pi(\omega)\) (caso continuo).
Anche qui sostituisco \(f(x,\omega)\) con una funzione \(\varphi_\pi(x)\), ma ora, avendo più informazione, posso costruire criteri che si comportano come ci si aspetta da un decisore razionale.

| Approccio | Cosa ottimizzo | Atteggiamento verso il rischio |
|---|---|---|
| **valore atteso** | \(\max E[f(x,\omega)]=\sum_\omega\pi_\omega f(x,\omega)\) | **neutrale** |
| **utilità attesa** | \(\max E[u(f(x,\omega))]\), con \(u\) = funzione di utilità del decisore | lo descrive \(u\) (concava = **avverso**) |
| **media–varianza** (Markowitz) | \(\max E[f]-\lambda\,\mathrm{Var}[f]\) | avversione regolata da \(\lambda\) |
| **misure di coda** | **VaR** = risultato superato con probabilità \(1-\alpha\); **CVaR** = valore atteso nell'\(\alpha\%\) degli scenari peggiori | avverso alle perdite estreme |
| **vincoli probabilistici** (*chance constraints*) | i vincoli devono valere con probabilità \(\ge 1-\alpha\) | accetto di violarli con probabilità \(\alpha\) |
| **stocastica a due stadi** | decido ora (1° stadio), **correggo** dopo aver visto \(\omega\) (2° stadio, *recourse*); minimizzo il costo atteso totale | decisioni in più fasi |

--8<-- "fig/var-cvar.svg"

!!! note "Due cose da ricordare sul valore atteso"
    - con probabilità **tutte uguali** è proprio il criterio di **Laplace**;
    - **non** è il risultato che otterrò: è una media su tante ripetizioni. In un singolo caso otterrò uno dei valori possibili.

---

## Esempio: scegliere la capacità di un impianto

*(esempio mio)* Un'azienda sceglie la capacità produttiva: **piccola (P)**, **media (M)** o **grande (G)**. Il profitto (migliaia di €) dipende dalla domanda futura:

| Decisione | Domanda bassa (\(\pi=0.3\)) | media (\(\pi=0.5\)) | alta (\(\pi=0.2\)) | **valore atteso** |
|---|---|---|---|---|
| P | 20 | 25 | 28 | 24.1 |
| M | 10 | 35 | 45 | **29.5** |
| G | −20 | 30 | 70 | 23.0 |

Con il valore atteso scelgo **M**.
Senza probabilità i criteri non sarebbero d'accordo (qui \(f\) è un **profitto**, quindi max e min si scambiano):

- Wald (max del minimo) → **P** (20);
- ottimismo → **G** (70);
- Savage → **M** (rammarico massimo: P 42, M 25, G 40).

### Valore dell'informazione perfetta (EVPI)

Se sapessi in anticipo lo scenario, sceglierei sempre la decisione migliore: bassa → P (20), media → M (35), alta → G (70).

\[
E[\text{con informazione perfetta}] = 0.3\cdot20+0.5\cdot35+0.2\cdot70 = 37.5
\]

\[
\text{EVPI} = 37.5 - 29.5 = 8
\]

In pratica: è il **massimo** che mi conviene pagare per una previsione (es. un'indagine di mercato).
Da ricordare: è uguale al **rammarico atteso minimo**. Per M il rammarico è \((10, 0, 25)\) → \(0.3\cdot10+0.5\cdot0+0.2\cdot25=8\).

---

## Decisioni in più fasi: alberi decisionali

Finora: prima decido tutto, poi si rivelano gli scenari. Ma spesso le decisioni sono **distribuite nel tempo**: alcune le prendo **dopo** aver visto una parte dell'incertezza.

I pezzi dell'albero:

- \(\square\) **nodo decisionale**: scelgo io il ramo;
- \(\bigcirc\) **nodo aleatorio**: il ramo dipende dallo scenario, con la sua probabilità;
- **foglie**: il risultato finale.

**Risoluzione all'indietro** (*rollback*), da destra verso sinistra:

- nei nodi aleatori calcolo il **valore atteso**;
- nei nodi decisionali scelgo il **ramo migliore**.

```mermaid
flowchart LR
  D0[["Capacità?"]] -->|P| C1(("domanda"))
  D0 -->|M| C2(("domanda"))
  D0 -->|G| C3(("domanda"))
  C1 -->|"bassa 0.3"| a1[20]
  C1 -->|"media 0.5"| a2[25]
  C1 -->|"alta 0.2"| a3[28]
  C2 -->|"bassa 0.3"| b1[10]
  C2 -->|"media 0.5"| b2[35]
  C2 -->|"alta 0.2"| b3[45]
  C3 -->|"bassa 0.3"| D1[["campagna?"]]
  C3 -->|"media 0.5"| c2[30]
  C3 -->|"alta 0.2"| c3[70]
  D1 -->|no| c1[-20]
  D1 -->|sì, costo 10| C4(("esito"))
  C4 -->|"successo 0.7"| e1["40 − 10 = 30"]
  C4 -->|"fallimento 0.3"| e2["−20 − 10 = −30"]
```

??? example "Risoluzione all'indietro con la seconda decisione"
    Nuova possibilità: se ho scelto G e la domanda è **bassa**, posso lanciare una **campagna pubblicitaria** che costa 10 e riesce con probabilità 0.7 (profitto lordo 40); se fallisce il profitto resta −20.

    1. nodo "esito": \(0.7\cdot30+0.3\cdot(-30)=12\);
    2. nodo "campagna?": \(\max(12,\,-20)=12\) → se la domanda è bassa **lancio** la campagna;
    3. nodo "domanda" di G: \(0.3\cdot12+0.5\cdot30+0.2\cdot70=32.6\);
    4. nodo iniziale: \(\max(24.1,\ 29.5,\ 32.6)\) → adesso conviene **G**.

    Morale: **poter decidere più tardi cambia la decisione di oggi** → la flessibilità ha un valore.

(In aula l'esempio era il lancio di un prodotto, con la scelta di fare o no una campagna di marketing: stesso procedimento.)

---

## Riepilogo: che cosa si sa e come si decide

| Situazione | Cosa conosco | Criteri |
|---|---|---|
| **ignoranza** | solo \(\Omega\) | Wald, ottimismo, Hurwicz, Laplace, Savage, eccedenze |
| **programmazione robusta** | \(\Omega\), con moltissime soluzioni (problemi combinatori) | robustezza assoluta, deviazione robusta, robustezza relativa |
| **rischio** | \(\Omega\) e le probabilità \(\pi_\omega\) | valore atteso, utilità attesa, media–varianza, VaR, CVaR, vincoli probabilistici |
| **decisioni in più fasi** | \(\Omega\), \(\pi\) e l'ordine tra decisioni ed eventi | albero decisionale, risoluzione all'indietro, valore dell'informazione |

---

## Verifica

??? exam "Quali criteri si usano in condizioni di rischio e quale atteggiamento verso il rischio rappresentano?"
    Valore atteso (neutrale), utilità attesa con u concava (avverso), media-varianza con λ (avversione regolabile), VaR/CVaR (avverso alle perdite estreme), vincoli probabilistici (accetto una probabilità α di violarli), programmazione stocastica a due stadi (decisioni correttive dopo aver visto lo scenario).

??? exam "Che cos'è l'EVPI e come si calcola? Che relazione ha con il rammarico?"
    È la differenza tra il valore atteso con informazione perfetta (per ogni scenario prendo la decisione migliore e faccio la media con le probabilità) e il miglior valore atteso senza informazione. È il massimo che conviene pagare per una previsione perfetta ed è uguale al rammarico atteso minimo.

??? exam "Come si costruisce e si risolve un albero decisionale?"
    Alterno nodi decisionali (scelte) e nodi aleatori (eventi con probabilità), con i risultati sulle foglie. Lo risolvo all'indietro: valore atteso nei nodi aleatori, massimo (o minimo) nei nodi decisionali. Serve per le decisioni in più fasi, dove alcune scelte le faccio dopo aver visto una parte dell'incertezza.

??? exam "Perché il valore atteso può non bastare?"
    Perché è neutrale al rischio: due alternative con lo stesso valore atteso possono essere molto più o meno variabili, e chi è avverso al rischio preferisce la meno variabile. Inoltre in una singola decisione non ottengo il valore atteso ma uno dei risultati possibili. Per questo si usano utilità attesa, media-varianza o misure di coda.
