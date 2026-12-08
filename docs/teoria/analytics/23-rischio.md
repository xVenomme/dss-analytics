# 23 · Decisioni in condizioni di rischio e alberi decisionali

!!! abstract "In breve"
    Se si conoscono le **probabilità** degli scenari, l'impatto \(f(x,\omega)\) è una **variabile aleatoria** e lo si riassume in un indicatore scelto in base all'**atteggiamento verso il rischio**: **valore atteso** (neutrale), **utilità attesa** (funzione di utilità concava = avverso), **media–varianza** (Markowitz), **VaR/CVaR** (code), **vincoli probabilistici**, **programmazione stocastica a due stadi**. Il **valore dell'informazione perfetta** (EVPI) è il massimo che conviene pagare per conoscere lo scenario in anticipo e coincide con il **rammarico atteso minimo**. Le decisioni **in più fasi** si modellano con **alberi decisionali** risolti **all'indietro**.

*Lezione 25 — mar 1/12/2026*

---

## Il modello

Oltre a \(\Omega\) si conosce la **probabilità** \(\pi_\omega\) di ogni scenario (caso discreto) o la densità \(\pi(\omega)\) (caso continuo). Si riconduce il problema all'ottimizzazione di una funzione ausiliaria \(\varphi_\pi(x)\), ma, grazie all'ipotesi più forte, si possono costruire criteri con le proprietà che ci si aspettano da un decisore razionale.

| Approccio | Cosa si ottimizza | Atteggiamento verso il rischio |
|---|---|---|
| **valore atteso** | \(\max E[f(x,\omega)]=\sum_\omega\pi_\omega f(x,\omega)\) | **neutrale** |
| **utilità attesa** | \(\max E[u(f(x,\omega))]\), \(u\) funzione di utilità del decisore | descritto da \(u\) (concava = **avverso**) |
| **media–varianza** (Markowitz) | \(\max E[f]-\lambda\,\mathrm{Var}[f]\) | avversione regolata da \(\lambda\) |
| **misure di coda** | **VaR** (risultato superato con probabilità \(1-\alpha\)), **CVaR** (valore atteso nell'\(\alpha\%\) degli scenari peggiori) | avverso alle perdite estreme |
| **vincoli probabilistici** (*chance constraints*) | i vincoli devono valere con probabilità \(\ge 1-\alpha\) | violazione accettata con probabilità \(\alpha\) |
| **stocastica a due stadi** | si decide ora (1° stadio), si **corregge** dopo aver visto \(\omega\) (2° stadio, *recourse*); si minimizza il costo atteso totale | decisioni in più fasi |

!!! note "Due osservazioni sul valore atteso"
    - con probabilità **tutte uguali** coincide con il criterio di **Laplace**;
    - **non** è il risultato che si otterrà: è una media su molte ripetizioni; in un singolo caso si ottiene uno dei valori possibili.

---

## Esempio: scegliere la capacità di un impianto

Un'azienda sceglie la capacità produttiva: **piccola (P)**, **media (M)** o **grande (G)**. Il profitto (migliaia di €) dipende dalla domanda futura:

| Decisione | Domanda bassa (\(\pi=0.3\)) | media (\(\pi=0.5\)) | alta (\(\pi=0.2\)) | **valore atteso** |
|---|---|---|---|---|
| P | 20 | 25 | 28 | 24.1 |
| M | 10 | 35 | 45 | **29.5** |
| G | −20 | 30 | 70 | 23.0 |

Con il valore atteso si sceglie **M**. Senza probabilità i criteri non sarebbero d'accordo (qui \(f\) è un **profitto**: si scambiano max e min): Wald (max del minimo) sceglie **P** (20), l'ottimismo **G** (70), Savage **M** (rammarico massimo: P 42, M 25, G 40).

### Valore dell'informazione perfetta (EVPI)

Se si sapesse in anticipo lo scenario, si sceglierebbe sempre la decisione migliore: bassa → P (20), media → M (35), alta → G (70).

\[
E[\text{con informazione perfetta}] = 0.3\cdot20+0.5\cdot35+0.2\cdot70 = 37.5
\]
\[
\text{EVPI} = 37.5 - 29.5 = 8
\]

È il **massimo** che conviene pagare per una previsione (es. un'indagine di mercato). Coincide con il **rammarico atteso minimo**: per M il rammarico è \((10, 0, 25)\) → \(0.3\cdot10+0.5\cdot0+0.2\cdot25=8\).

---

## Decisioni in più fasi: alberi decisionali

La teoria delle decisioni estende i concetti precedenti al caso in cui le decisioni sono **distribuite nel tempo**: alcune variabili si fissano **dopo** che parte dell'incertezza si è rivelata (prima si assumeva: tutte le decisioni prima, poi tutti gli scenari).

- \(\square\) **nodo decisionale**: si sceglie un ramo;
- \(\bigcirc\) **nodo aleatorio**: il ramo dipende dallo scenario, con la sua probabilità;
- **foglie**: risultato finale.

**Risoluzione all'indietro** (*rollback*): da destra a sinistra; nei nodi aleatori si calcola il **valore atteso**, nei nodi decisionali si sceglie il **ramo migliore**.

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
    Nuova possibilità: se si sceglie G e la domanda è **bassa**, si può lanciare una **campagna pubblicitaria** che costa 10 e riesce con probabilità 0.7 (profitto lordo 40), altrimenti il profitto resta −20.

    1. nodo "esito": \(0.7\cdot30+0.3\cdot(-30)=12\);
    2. nodo "campagna?": \(\max(12,\,-20)=12\) → se la domanda è bassa **si lancia** la campagna;
    3. nodo "domanda" di G: \(0.3\cdot12+0.5\cdot30+0.2\cdot70=32.6\);
    4. nodo iniziale: \(\max(24.1,\ 29.5,\ 32.6)\) → ora conviene **G**.

    **Poter decidere più tardi cambia la decisione di oggi**: la flessibilità ha un valore.

---

## Riepilogo: che cosa si sa e come si decide

| Situazione | Cosa si conosce | Criteri |
|---|---|---|
| **ignoranza** | solo \(\Omega\) | Wald, ottimismo, Hurwicz, Laplace, Savage, eccedenze |
| **programmazione robusta** | \(\Omega\), con moltissime soluzioni (problemi combinatori) | robustezza assoluta, deviazione robusta, robustezza relativa |
| **rischio** | \(\Omega\) e le probabilità \(\pi_\omega\) | valore atteso, utilità attesa, media–varianza, VaR, CVaR, vincoli probabilistici |
| **decisioni in più fasi** | \(\Omega\), \(\pi\) e l'ordine di decisioni ed eventi | albero decisionale, risoluzione all'indietro, valore dell'informazione |

---

## Verifica

??? exam "Quali criteri si usano in condizioni di rischio e quale atteggiamento verso il rischio rappresentano?"
    Valore atteso (neutrale), utilità attesa con u concava (avverso), media-varianza con λ (avversione regolabile), VaR/CVaR (avverso alle perdite estreme), vincoli probabilistici (si accetta una probabilità α di violazione), programmazione stocastica a due stadi (decisioni correttive dopo l'osservazione dello scenario).

??? exam "Che cos'è l'EVPI e come si calcola? Che relazione ha con il rammarico?"
    È la differenza tra il valore atteso con informazione perfetta (scegliendo per ogni scenario la decisione migliore e mediando con le probabilità) e il miglior valore atteso senza informazione. È il massimo da pagare per una previsione perfetta e coincide con il minimo rammarico atteso.

??? exam "Come si costruisce e si risolve un albero decisionale?"
    Si alternano nodi decisionali (scelte) e nodi aleatori (eventi con probabilità), con i risultati sulle foglie. Si risolve all'indietro: valore atteso nei nodi aleatori, massimo (o minimo) nei nodi decisionali. Permette di modellare decisioni in più fasi, in cui alcune scelte si fanno dopo aver osservato parte dell'incertezza.

??? exam "Perché il valore atteso può non bastare?"
    Perché è neutrale al rischio: due alternative con lo stesso valore atteso possono avere variabilità molto diverse, e un decisore avverso al rischio preferisce la meno variabile. Inoltre in una singola decisione non si ottiene il valore atteso ma uno dei risultati possibili. Si usano allora utilità attesa, media-varianza o misure di coda.
