# 8 · Localizzazione e catena del freddo

!!! abstract "In breve"
    Un problema di **location/allocation** decide **dove aprire** i centri di servizio (location) e **chi serve chi** (allocation). Modelli classici: **p-mediana** (somma dei costi → efficienza), **p-centro** (massimo costo → equità), **facility location** non capacitata (costi fissi di apertura) e **capacitata**; varianti: hub location, covering (MCLP/LSCP), stocastici/robusti, multi-periodo. Caso reale: **allocazione dei centri di distribuzione** di un'azienda di surgelati e gelati (Nicosia & Pacifici, 2012): MIP **capacitato, multi-periodo, multi-commodity**.

*Lezione 10 — mar 13/10/2026*

---

## Il problema di localizzazione

Strumento di **pianificazione territoriale**:

- **localizzare** centri di servizio (impianti, magazzini, ospedali...);
- soddisfare la **domanda** di centri di domanda (punti vendita, clienti, cittadini);
- **allocare** contemporaneamente la domanda di ogni cliente a uno (o più) centri.

**Obiettivi tipici**: minimizzare costi operativi o distanze; massimizzare copertura, rapidità di risposta, **equità**.

| Livello | Esempi | Orizzonte |
|---|---|---|
| Strategico | sedi di fabbriche, ospedali, hub | anni |
| Tattico | magazzini intermedi, punti di distribuzione mobili | mesi |
| Operativo | assegnazione dinamica di risorse mobili (ambulanza → utente) | giorni / tempo reale |

Lo **stesso problema** cambia natura a seconda della scala temporale e del tipo di risorse.

### Modelli classici

| Modello | Obiettivo | Caratteristica |
|---|---|---|
| **p-mediana** | aprire \(p\) centri, **minimizzare la somma** dei costi di afferenza | efficienza media |
| **p-centro** | aprire \(p\) centri, **minimizzare il massimo** costo di afferenza | **equità**: nessuno troppo lontano |
| **Facility location (non capacitata)** | aprire un sottoinsieme, minimizzare afferenza + **costi di attivazione** | decide anche **quanti** centri aprire |

**Varianti**: **CFLP** (capacitated: capacità massima per impianto — magazzini, server, ospedali); **hub location** (impianti interconnessi — reti aeree, postali, telecom); **covering** — **MCLP** (*maximal covering*: max utenti coperti entro una distanza con \(p\) centri) e **LSCP** (*location set covering*: minimo numero di centri per coprire tutti) — emergenze, protezione civile.

**Con incertezza** (domanda, costi, accessibilità): approccio **stocastico** (scenari con probabilità note → costo **atteso**) o **robusto** (senza probabilità affidabili → **caso peggiore**). Vedi [lezione 22](../analytics/22-incertezza.md).

**Dinamici / multi-periodo**: aprire, chiudere, rilocalizzare nel tempo; investimenti a fasi. Statico (una decisione per sempre), semi-dinamico (pochi periodi), completamente dinamico (aggiornamento continuo).

### Applicazioni: stessa struttura

| Settore | Domanda | Siti candidati | Costo del collegamento | Modello tipico |
|---|---|---|---|---|
| Logistica / e-commerce | clienti, punti vendita | magazzini, locker | costo di trasporto | facility location, p-mediana |
| Sanità | bacini di popolazione | ospedali, ambulanze, defibrillatori | tempo di percorrenza | p-mediana, **MCLP**, **p-centro** |
| Telecomunicazioni | utenti, aree | torri 4G/5G, data center | distanza, segnale | covering + capacità |
| Energia e mobilità | veicoli, quartieri | colonnine di ricarica | distanza, attesa | copertura vs costi |
| Emergenze | zone a rischio | basi, shelter | tempo di intervento | max copertura entro tempo limite |
| Smart city | cittadini | stazioni di sharing | distanza a piedi | copertura + sostenibilità |

**Astrazione**: domanda e siti diventano **nodi**, i collegamenti con il loro costo **archi** → un **grafo bipartito** \(D\) (domanda) – \(S\) (siti), con costo \(c_{ij}\) sull'arco.

Le due decisioni: (1) **location**: scegliere \(T\subseteq S\); (2) **allocation**: assegnare ogni \(i\in D\) a un centro aperto. Nel caso **non capacitato**, scelto \(T\) l'allocazione è banale (il centro aperto più conveniente): **la parte difficile è scegliere \(T\)**. Nel caso **capacitato** la domanda può dover essere divisa o mandata a un centro non vicino.

---

## Formulazioni PLI

Dati: \(S\) siti, \(D\) clienti, \(c_{ij}\) costo se \(j\) serve \(i\), \(f_j\) costo di apertura di \(j\). Variabili: \(y_j=1\) se apro \(j\); \(x_{ij}=1\) se \(i\) è assegnato a \(j\).

=== "Facility location non capacitata (UFLP)"
    \[
    \begin{aligned}
    \min\ & \sum_{j\in S} f_j y_j + \sum_{i\in D}\sum_{j\in S} c_{ij}x_{ij}\\
    \text{s.t. } & \sum_{j\in S} x_{ij} = 1 && \forall i\in D \quad\text{(ogni cliente a un impianto)}\\
    & x_{ij}\le y_j && \forall i,j \quad\text{(solo a impianti aperti)}\\
    & x_{ij},y_j\in\{0,1\}
    \end{aligned}
    \]

    !!! tip "Formulazione debole vs forte"
        Al posto di \(x_{ij}\le y_j\ \forall i,j\) si potrebbe scrivere \(\sum_i x_{ij}\le |D|\,y_j\ \forall j\) (meno vincoli) ma il rilassamento continuo è **molto più debole**: la versione disaggregata è preferibile.

=== "Capacitata (CFLP)"
    Dati aggiuntivi: domanda \(d_i\), capacità \(Q_j\). Si sostituisce \(x_{ij}\le y_j\) con

    \[
    \sum_{i} d_i x_{ij}\le Q_j\,y_j\qquad\forall j
    \]

    (chiuso → non serve nessuno; aperto → non supera la capacità). Si aggiunge spesso anche \(x_{ij}\le y_j\) per rafforzare.

    - \(x_{ij}\in\{0,1\}\): **assegnamento singolo** (single sourcing);
    - \(x_{ij}\in[0,1]\): la domanda può essere **divisa** tra più impianti.

=== "p-mediana"
    \[
    \min\sum_{i,j}d_ic_{ij}x_{ij}\quad\text{s.t.}\quad \sum_j x_{ij}=1,\quad x_{ij}\le y_j,\quad \sum_j y_j = p
    \]

=== "p-centro"
    \[
    \min z\quad\text{s.t.}\quad \sum_j x_{ij}=1,\quad x_{ij}\le y_j,\quad \sum_j y_j=p,\quad z\ge \sum_j c_{ij}x_{ij}\ \ \forall i
    \]

=== "Covering (LSCP e MCLP)"
    \(N_i\) = siti che coprono il cliente \(i\) entro la distanza massima.

    **LSCP**: \(\min\sum_j y_j\) s.t. \(\sum_{j\in N_i}y_j\ge 1\ \forall i\).

    **MCLP**: \(u_i=1\) se \(i\) è coperto; \(\max\sum_i d_iu_i\) s.t. \(u_i\le\sum_{j\in N_i}y_j\), \(\sum_j y_j=p\).

### Dalla localizzazione all'allocazione dei flussi

| | Localizzazione + allocazione | Solo allocazione |
|---|---|---|
| Decisioni | dove aprire (\(y_j\)) e chi serve chi (\(x_{ij}\)) | impianti **già esistenti** (\(y_j\) fissate): chi serve chi, quanto, quando |
| Costi | fissi di apertura, investimenti | operativi |
| Orizzonte | strategico (anni) | tattico (mesi) |

Problemi di sola allocazione:

- domanda **divisibile** tra più impianti → **problema dei trasporti** (PL);
- ogni cliente servito da **un solo** impianto con capacità → **assegnamento generalizzato** (PLI, **NP-difficile**);
- più merci e più periodi → **flussi multi-prodotto e multi-periodo**.

---

## Caso reale: la catena del freddo

*G. Nicosia, A. Pacifici, "Optimal allocation plan for distribution centers of a frozen food company", International Journal of Applied Management Science 4(3), 2012. Studio svolto per l'azienda italiana di gelati e surgelati di un grande gruppo alimentare, alla fine degli anni '90.*

### Il contesto

- **Due famiglie di prodotto** con stagionalità opposte: **gelati** (vendite molto stagionali, picco estivo; produzione relativamente uniforme) e **surgelati** (vendite più stabili; produzione stagionale). Esigenza comune: **assorbire la stagionalità** con le scorte. Vincolo comune: la **tecnologia del freddo** in stoccaggio e trasporto.
- **Barriere all'ingresso**: magazzini frigoriferi di proprietà (spesso già ammortizzati) o a noleggio (conveniente solo con grandi volumi).
- **Catena del freddo**: refrigerazione (0/+4 °C), congelamento (lento, cristalli grandi), **surgelazione** (rapida fino a −18 °C al cuore, cristalli piccoli). La **durata** del prodotto cresce al diminuire della temperatura; la **qualità** dipende dalla **costanza** della temperatura. Mai interrompere la catena.
- **4 commodity** = prodotto × canale: gelato per supermercati, gelato per bar/ristoranti, surgelati per supermercati, dessert surgelati per ristorazione (ogni canale ha formati e frequenze di consegna propri).

### La rete logistica

```mermaid
flowchart LR
  P[Stabilimenti e copacker<br/>nodi di sourcing] -- sourcing --> CPD[Centri Primari di Distribuzione<br/>grandi depositi]
  CPD -- flusso inter-polo --> CPD2[altro CPD]
  CPD -- flusso primario --> CSD[Centri Secondari<br/>vicini ai punti vendita]
  CSD -- flusso secondario --> PV[Punti vendita]
```

- **Sourcing**: i prodotti finiti vanno ai CPD appena pronti (produzione **make-to-stock**, logica **push**).
- **Flusso primario**: CPD → CSD; **ogni CSD è rifornito da un solo CPD**.
- **Flusso inter-polo**: un CPD trasferisce prodotto a un altro CPD.
- **Flusso secondario**: CSD → punti vendita (i CSD lavorano in **pull**, ordinano in base alla domanda).
- I **CPD sono l'interfaccia push/pull**: lì si formano le scorte che assorbono lo scarto tra produzione e domanda.
- Capacità effettiva dei magazzini ≈ 80% della nominale; costi di **storage** (capacità) e **handling** (movimentazione in/out); trasporto su gomma con tariffe regolamentate, triangolazioni, ritorni a vuoto.

**Criteri di gestione**: qualità (catena del freddo integra), costi (trasporto, stoccaggio, handling), servizio (prodotto disponibile quando serve). **Obiettivo: il minimo costo totale del flusso primario, non il minimo di ogni singola attività.**

### Dal problema al modello

1. **Analisi** di rete, flussi, domanda, costi;
2. **modello di riferimento**: ricondurre il caso a un problema noto → **localizzazione/allocazione**;
3. **delimitazione dello scenario**: cosa entra nel modello e con quali ipotesi;
4. **modello di PLI**;
5. **ottimizzazione e confronto di scenari**.

**Ipotesi → vincoli**

| Ipotesi | Nel modello |
|---|---|
| ogni CSD è servito da **un solo CPD** per tutte le commodity | vincolo di **assegnamento unico** |
| la capacità di un CPD non si supera | vincolo di **capacità** |
| nessun flusso diretto sourcing → CSD | tutto passa dai CPD |
| la produzione va smaltita per intero | vincolo di **offerta** |
| orizzonte di un anno, mese per mese | indice di periodo \(t\) |

### Il modello (MIP)

Insiemi: \(I\) commodity, \(J\) CPD, \(R\) CSD, \(F\) nodi di sourcing, \(t=1,\dots,\tau\) periodi. Dati: \(Q_j\) capacità, \(H_j\) costo di handling, \(S_j\) costo di stoccaggio, \(D_{hti}\) domanda, \(P_{pti}\) produzione, \(T^1_{pj},T^2_{jh},T^3_{jk}\) costi unitari di trasporto.

Variabili:

- \(x_{jh}\in\{0,1\}\): il CSD \(h\) è assegnato al CPD \(j\) (**flusso primario**);
- \(z_{jti}\ge 0\): scorta della commodity \(i\) nel CPD \(j\) al periodo \(t\);
- \(w_{pjti}\ge 0\): quantità inviata dal sourcing \(p\) al CPD \(j\);
- \(y_{jkti}\ge 0\): quantità inviata dal CPD \(j\) al CPD \(k\) (**inter-polo**).

Vincoli:

\[
\begin{aligned}
&z_{jti}=z_{j,t-1,i}+\sum_p w_{pjti}+\sum_k y_{kjti}-\sum_h D_{hti}\,x_{jh}-\sum_k y_{jkti} && \text{(bilancio scorte)}\\
&\sum_i z_{jti}\le Q_j && \text{(capacità)}\\
&\sum_j w_{pjti}=P_{pti} && \text{(offerta smaltita)}\\
&\sum_j x_{jh}=1 && \text{(assegnamento unico)}
\end{aligned}
\]

Obiettivo: minimizzare costi di **stoccaggio** (\(\sum S_jz_{jti}\)) + **movimentazione** (\(H_j\) per i volumi in transito) + **trasporto** (sourcing \(T^1\), primario \(T^2 D x\), inter-polo \(T^3\)).

È un modello di allocazione **deterministico, capacitato, multi-periodo, multi-commodity**.

!!! tip "Contare variabili e vincoli (tipico esercizio)"
    Variabili: \(|J||R|\) binarie + \(|I||J|\tau\) scorte + \(|I||F||J|\tau\) sourcing + \(|I||J|^2\tau\) inter-polo. Vincoli: \(|I||J|\tau\) bilanci + \(|J|\tau\) capacità + \(|I||F|\tau\) offerta + \(|R|\) assegnamenti.
    Nel caso reale, **aggregando** i centri secondari per provincia e i depositi vicini, il modello scende a qualche migliaio di variabili (circa il 10% binarie): **aggregare è un compromesso** — si perde dettaglio ma si ottiene un modello risolvibile con il calcolo disponibile.

### Esperimenti e risultati (qualitativi)

- **Caso base**: il modello sui dati reali riassegna una parte dei centri secondari e ottiene un **risparmio di qualche punto percentuale** sul costo totale, con una forte **riduzione dei flussi inter-polo**.
- **Analisi di scenario** (uso tipico del DSS):
    - *aumento di domanda e produzione*: costi in crescita, molti più flussi inter-polo → **quale CPD conviene espandere?** (si prova con capacità infinita per vedere dove "vorrebbe" andare la domanda, poi si valuta un'espansione mirata);
    - *riduzione dei costi di trasporto*: risparmio complessivo ma più handling e inter-polo;
    - *chiusura di un CPD*: aumentano i costi (soprattutto movimentazione e trasporto) pur calando lo stoccaggio.

---

## Verifica

??? exam "Confronta p-mediana, p-centro e facility location."
    p-mediana: \(p\) centri, minimizza la somma (pesata) dei costi di afferenza → efficienza media. p-centro: \(p\) centri, minimizza il costo massimo → equità. Facility location: costi fissi di apertura nell'obiettivo, decide anche quanti centri aprire. Tutti hanno vincoli di assegnamento e di collegamento \(x_{ij}\le y_j\).

??? exam "Scrivi la formulazione della facility location capacitata e discuti single vs multiple sourcing."
    \(\min\sum f_jy_j+\sum c_{ij}x_{ij}\), \(\sum_jx_{ij}=1\), \(\sum_i d_ix_{ij}\le Q_jy_j\), \(y\) binarie; con \(x\) binarie ogni cliente è servito da un solo impianto (più difficile, NP-difficile anche fissate le \(y\): assegnamento generalizzato), con \(x\in[0,1]\) la domanda è divisibile (fissate le \(y\) diventa un problema dei trasporti, PL).

??? exam "Descrivi il caso della catena del freddo: rete, ipotesi, modello, uso."
    Rete sourcing → CPD → CSD → punti vendita, con flussi inter-polo; CPD come interfaccia push/pull dove si accumulano le scorte. Ipotesi: assegnamento unico CSD→CPD, capacità, nessun flusso diretto, produzione smaltita, 12 periodi. Modello MIP multi-periodo multi-commodity con binarie di assegnamento e variabili continue di scorta e flusso; obiettivo costo totale (stoccaggio + handling + trasporti). Usato per confrontare la situazione reale con l'ottimo e per analisi di scenario (aumento domanda, costi di trasporto, chiusura di un deposito).

??? exam "Perché nel caso reale si aggregano i nodi? Quali sono i rischi?"
    Per ridurre la dimensione del modello e renderlo risolvibile in tempi accettabili con il calcolo disponibile. Rischio: perdita di dettaglio, la soluzione ottima del modello aggregato può non essere implementabile esattamente e va validata/raffinata.

??? exam "Che differenza c'è tra approccio stocastico e robusto nella localizzazione?"
    Stocastico: scenari con probabilità note, si ottimizza il valore atteso (miglior compromesso medio). Robusto: scenari senza probabilità affidabili, si ottimizza il caso peggiore (soluzione stabile anche sotto shock).
