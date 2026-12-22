# 8 · Localizzazione e catena del freddo

!!! abstract "In breve"
    - **Location/allocation** = decido **dove aprire** i centri di servizio (location) e **chi serve chi** (allocation).
    - Modelli classici: **p-mediana** (somma dei costi → efficienza), **p-centro** (costo massimo → equità), **facility location** non capacitata (con costi fissi di apertura) e **capacitata**. Varianti: hub, covering (MCLP/LSCP), stocastici/robusti, multi-periodo.
    - Caso reale (il "caso Sagit"): **allocazione dei centri di distribuzione** di un'azienda di gelati e surgelati (Nicosia & Pacifici, 2012) → MIP **capacitato, multi-periodo, multi-commodity**.

*Lezione 10 — mar 13/10/2026*

---

## Il problema di localizzazione

È uno strumento di **pianificazione del territorio**. Devo, tutto insieme:

- **localizzare** i centri di servizio (impianti, magazzini, ospedali...);
- soddisfare la **domanda** dei centri di domanda (punti vendita, clienti, cittadini);
- **allocare** la domanda di ogni cliente a uno (o più) centri.

**Obiettivi tipici**: minimizzare costi o distanze; massimizzare copertura, velocità di risposta, **equità**.

| Livello | Esempi | Orizzonte |
|---|---|---|
| strategico | sedi di fabbriche, ospedali, hub | anni |
| tattico | magazzini intermedi, punti di distribuzione mobili | mesi |
| operativo | assegnare al volo risorse mobili (ambulanza → utente) | giorni / tempo reale |

Occhio: lo **stesso problema** cambia natura a seconda dell'orizzonte e del tipo di risorse.

### I modelli classici

| Modello | Cosa fa | In pratica |
|---|---|---|
| **p-mediana** | apro \(p\) centri, **minimizzo la somma** dei costi di afferenza | efficienza media |
| **p-centro** | apro \(p\) centri, **minimizzo il costo massimo** | **equità**: nessuno troppo lontano |
| **facility location (non capacitata)** | apro un sottoinsieme, minimizzo afferenza + **costi di apertura** | decide anche **quanti** centri aprire |

Obiettivi diversi → il sistema si comporta in modo diverso.

--8<-- "fig/mediana-centro.svg"

**Varianti** (ognuna nasce da un vincolo pratico):

- **CFLP** (*capacitated*): ogni impianto ha una capacità massima → magazzini, server, ospedali;
- **hub location**: impianti collegati tra loro → reti aeree, postali, telecom;
- **covering** → emergenze, protezione civile:
    - **MCLP** (*maximal covering*) = con \(p\) centri copro più utenti possibile entro una distanza;
    - **LSCP** (*location set covering*) = minimo numero di centri per coprire tutti.

**Con incertezza** (domanda, costi, accessibilità possono cambiare):

- **stocastico** → scenari con probabilità note, minimizzo il costo **atteso** (miglior compromesso medio);
- **robusto** → niente probabilità affidabili, ottimizzo il **caso peggiore** (soluzione che regge anche agli shock).

Vedi [lezione 22](../analytics/22-incertezza.md).

**Dinamici / multi-periodo**: apro, chiudo, sposto i centri nel tempo; la domanda si sposta; investimenti a fasi. Tre approcci: **statico** (una decisione per sempre), **semi-dinamico** (pochi periodi), **dinamico** (aggiornamento continuo con feedback).

### Applicazioni: settori diversi, stessa struttura

| Settore | Domanda | Siti candidati | Costo del collegamento | Modello tipico |
|---|---|---|---|---|
| logistica / e-commerce | clienti, punti vendita | magazzini, locker | costo di trasporto | facility location, p-mediana |
| sanità | bacini di popolazione | ospedali, ambulanze, defibrillatori | tempo di percorrenza | p-mediana (distanza media), **MCLP** (copertura entro X min), **p-centro** (nessuno troppo lontano) |
| telecomunicazioni | utenti, aree | torri 4G/5G, data center | distanza, segnale | covering + capacità |
| energia e mobilità | veicoli, quartieri | colonnine di ricarica | distanza, attesa | copertura vs costi |
| emergenze | zone a rischio | basi, shelter | tempo di intervento | max copertura entro un tempo limite |
| smart city | cittadini | stazioni di sharing | distanza a piedi | copertura + sostenibilità |

**Astrazione**: domanda e siti diventano **nodi**, i collegamenti con il loro costo diventano **archi** → un grafo. Più precisamente un **grafo bipartito**: \(D\) (domanda) da una parte, \(S\) (siti) dall'altra, archi solo tra i due, con costo \(c_{ij}\) = quanto costa al centro \(j\) servire il cliente \(i\).

Le due decisioni:

1. **location** → scelgo \(T\subseteq S\) (quali centri aprire);
2. **allocation** → assegno ogni \(i\in D\) a un centro aperto.

- **Non capacitato**: scelto \(T\), l'allocazione è banale (ogni cliente va al centro aperto più conveniente). → **La parte difficile è scegliere \(T\)**.
- **Capacitato**: un centro ha capacità limitata → la domanda di un cliente può dover essere divisa o mandata a un centro non vicinissimo.

---

## Formulazioni PLI

Dati: \(S\) siti, \(D\) clienti, \(c_{ij}\) costo se \(j\) serve \(i\), \(f_j\) costo di apertura di \(j\).
Variabili: \(y_j=1\) se apro \(j\); \(x_{ij}=1\) se \(i\) è assegnato a \(j\).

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
        Al posto di \(x_{ij}\le y_j\ \forall i,j\) potrei scrivere \(\sum_i x_{ij}\le |D|\,y_j\ \forall j\): meno vincoli, ma rilassamento continuo **molto più debole**. Meglio la versione "disaggregata".

=== "Capacitata (CFLP)"
    In più: domanda \(d_i\), capacità \(Q_j\). Al posto di \(x_{ij}\le y_j\) metto

    \[
    \sum_{i} d_i x_{ij}\le Q_j\,y_j\qquad\forall j
    \]

    (chiuso → non serve nessuno; aperto → non supera la capacità). Spesso si tiene anche \(x_{ij}\le y_j\) per rafforzare.

    - \(x_{ij}\in\{0,1\}\) → **assegnamento singolo** (single sourcing);
    - \(x_{ij}\in[0,1]\) → la domanda si può **dividere** tra più impianti.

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
| decido | dove aprire (\(y_j\)) e chi serve chi (\(x_{ij}\)) | impianti **già esistenti** (\(y_j\) fissate): chi serve chi, quanto, quando |
| costi | fissi di apertura, investimenti | operativi |
| orizzonte | strategico (anni) | tattico (mesi) |

Problemi di sola allocazione (la merce scorre da chi fornisce a chi chiede, rispettando le capacità):

- domanda **divisibile** tra più impianti → **problema dei trasporti** (PL);
- ogni cliente servito da **un solo** impianto con capacità → **assegnamento generalizzato** (PLI, **NP-difficile**);
- più merci e più periodi → **flussi multi-prodotto e multi-periodo**.

---

## Caso reale: la catena del freddo

*G. Nicosia, A. Pacifici, "Optimal allocation plan for distribution centers of a frozen food company", International Journal of Applied Management Science 4(3), 2012. Studio fatto alla fine degli anni '90 per Sagit, l'azienda italiana di gelati e surgelati di un grande gruppo alimentare.*

### Il contesto

- **Due famiglie di prodotto** con stagionalità opposte:

    | | Gelati | Surgelati |
    |---|---|---|
    | vendite | **molto stagionali** (picco a luglio) | abbastanza stabili (minimo d'estate) |
    | produzione | abbastanza uniforme | **stagionale** |

    Esigenza comune: **assorbire la stagionalità** con le scorte. Vincolo comune: la **tecnologia del freddo** in magazzino e nel trasporto. Le due domande si compensano: quando una cala l'altra sale.

- **Barriere all'ingresso**: magazzini frigoriferi di proprietà (spesso già ammortizzati, anche grazie a incentivi statali) o a noleggio (conveniente solo con grandi volumi) → un nuovo entrante non ha né gli uni né gli altri.
- **Catena del freddo** (in produzione, trasporto, stoccaggio e vendita):
    - refrigerazione → 0/+4 °C, rallenta il deterioramento per qualche giorno;
    - congelamento → lento, cristalli di ghiaccio grandi che rovinano il prodotto;
    - **surgelazione** → rapida fino a −18 °C al cuore, cristalli piccoli, qualità salva.
    - La **durata** cresce se la temperatura scende; la **qualità** dipende dalla **costanza** della temperatura. La catena non va mai interrotta.
- **4 commodity** = prodotto × canale: gelato per supermercati, gelato per bar/ristoranti, surgelati per supermercati, dessert surgelati per la ristorazione. Ogni canale ha formati, clienti e frequenze di consegna diversi → logistica propria.

### La rete logistica

```mermaid
flowchart LR
  P[Stabilimenti e copacker<br/>nodi di sourcing] -- sourcing --> CPD[Centri Primari di Distribuzione<br/>grandi depositi]
  CPD -- flusso inter-polo --> CPD2[altro CPD]
  CPD -- flusso primario --> CSD[Centri Secondari<br/>vicini ai punti vendita]
  CSD -- flusso secondario --> PV[Punti vendita]
```

- **Sourcing**: i prodotti finiti vanno ai CPD appena pronti (produzione **make-to-stock**, logica **push**); nei CPD si fanno controllo qualità e scorte.
- **Flusso primario**: CPD → CSD; **ogni CSD è rifornito da un solo CPD**.
- **Flusso inter-polo**: un CPD manda prodotto a un altro CPD (che va rifornito temporaneamente).
- **Flusso secondario**: CSD → punti vendita. I CSD lavorano in **pull** (ordinano in base alla domanda del territorio).
- → I **CPD sono l'interfaccia tra push e pull**: lì si formano le scorte che assorbono la differenza tra produzione e domanda.
- Magazzini: celle a temperatura bassa e costante; capacità **effettiva ≈ 80% della nominale**; costi di **storage** (capacità) e di **handling** (movimentazione in entrata e uscita).
- Trasporto: su gomma, piccoli autotrasportatori con contratti annuali, tariffe fissate per legge, **triangolazioni** (da un CPD si servono 2–3 CSD in un giorno), ritorni a vuoto.

**Criteri di gestione**: **qualità** (catena del freddo integra), **costi** (trasporto, stoccaggio, handling), **servizio** (prodotto disponibile quando serve). **Obiettivo: il minimo costo totale del flusso primario, non il minimo di ogni singola attività.**

### Dal problema al modello (5 passi)

1. **analisi** di rete, flussi, domanda, costi;
2. **modello di riferimento**: ricondurre il caso a un problema noto → **localizzazione/allocazione**;
3. **delimitazione dello scenario**: cosa entra nel modello e con quali ipotesi;
4. **modello di PLI**;
5. **ottimizzazione e confronto di scenari**.

Ogni passo restringe il campo: dal caso reale a un modello che si riesce a risolvere. Qui i CPD **esistono già**: il modello decide quali CSD assegnare a ciascun CPD.

**Ipotesi → vincoli**

| Ipotesi | Nel modello diventa |
|---|---|
| ogni CSD è servito da **un solo CPD** per tutte le commodity | vincolo di **assegnamento unico** |
| la capacità di un CPD non si supera | vincolo di **capacità** |
| nessun flusso diretto sourcing → CSD | tutto passa dai CPD |
| la produzione va smaltita per intero | vincolo di **offerta** |
| orizzonte di un anno, mese per mese | indice di periodo \(t\) (12 mesi) |

### Il modello (MIP)

Insiemi: \(I\) commodity, \(J\) CPD, \(R\) CSD, \(F\) nodi di sourcing, \(t=1,\dots,\tau\) periodi.
Dati: \(Q_j\) capacità, \(H_j\) costo di handling, \(S_j\) costo di stoccaggio, \(D_{hti}\) domanda, \(P_{pti}\) produzione, \(T^1_{pj},T^2_{jh},T^3_{jk}\) costi unitari di trasporto (sourcing→CPD, CPD→CSD, CPD→CPD).

Variabili:

- \(x_{jh}\in\{0,1\}\): il CSD \(h\) è assegnato al CPD \(j\) (**flusso primario**);
- \(z_{jti}\ge 0\): scorta della commodity \(i\) nel CPD \(j\) al periodo \(t\);
- \(w_{pjti}\ge 0\): quantità mandata dal sourcing \(p\) al CPD \(j\);
- \(y_{jkti}\ge 0\): quantità mandata dal CPD \(j\) al CPD \(k\) (**inter-polo**).

Vincoli:

\[
\begin{aligned}
&z_{jti}=z_{j,t-1,i}+\sum_p w_{pjti}+\sum_k y_{kjti}-\sum_h D_{hti}\,x_{jh}-\sum_k y_{jkti} && \text{(bilancio scorte)}\\
&\sum_i z_{jti}\le Q_j && \text{(capacità)}\\
&\sum_j w_{pjti}=P_{pti} && \text{(offerta smaltita)}\\
&\sum_j x_{jh}=1 && \text{(assegnamento unico)}
\end{aligned}
\]

A parole, il bilancio: **scorta di oggi = scorta di ieri + arrivi − consegne ai CSD − invii ad altri CPD**.

Obiettivo: minimizzare **stoccaggio** (\(\sum S_jz_{jti}\)) + **movimentazione** (\(H_j\) sui volumi in transito) + **trasporto** (sourcing \(T^1\), primario \(T^2 D x\), inter-polo \(T^3\)).

→ Modello di allocazione **deterministico, capacitato, multi-periodo, multi-commodity**.

!!! tip "Contare variabili e vincoli (esercizio tipico)"
    In generale: variabili = \(|J||R|\) binarie + \(|I||J|\tau\) scorte + \(|I||F||J|\tau\) sourcing + \(|I||J|^2\tau\) inter-polo; vincoli = \(|I||J|\tau\) bilanci + \(|J|\tau\) capacità + \(|I||F|\tau\) offerta + \(|R|\) assegnamenti.

    Con le dimensioni del caso (4 commodity, 13 nodi di sourcing, 4 CPD, 90 CSD uno per provincia, 12 mesi):

    | Variabili | Conto | Totale |
    |---|---|---|
    | \(x_{jh}\) binarie | 90 × 4 | 360 |
    | \(z_{jti}\) scorte | 4 × 4 × 12 | 192 |
    | \(w_{pjti}\) sourcing | 4 × 13 × 4 × 12 | 2.496 |
    | \(y_{jkti}\) inter-polo | 4 × 4 × 4 × 12 | 768 |
    | **totale** | | **3.816** (≈ 10% binarie) |

    | Vincoli | Conto | Totale |
    |---|---|---|
    | bilancio scorte | 4 × 4 × 12 | 192 |
    | capacità | 4 × 12 | 48 |
    | offerta | 4 × 13 × 12 | 624 |
    | assegnamento | 90 | 90 |
    | **totale** | | **954** |

    Senza **aggregare** (centinaia di centri secondari, depositi vicini separati) sarebbero circa 21.000 variabili di cui 2.800 binarie: troppe per i computer di fine anni '90. → **Aggregare è un compromesso**: perdo dettaglio, ma ottengo un modello che riesco a risolvere.

### Esperimenti e risultati (in sintesi)

- **Caso base**: sui dati reali il modello riassegna una parte dei centri secondari → **risparmio di qualche punto percentuale** sul costo totale e forte **calo dei flussi inter-polo**.
- **Analisi di scenario** (l'uso tipico del DSS):
    - *domanda e produzione in aumento*: i costi salgono e i flussi inter-polo esplodono → **quale CPD conviene espandere?** Trucco: provo con capacità infinita per vedere dove "vorrebbe" andare la domanda, poi valuto un'espansione mirata di quel deposito;
    - *costi di trasporto in calo*: risparmio complessivo, ma più handling e più inter-polo;
    - *chiusura di un CPD*: i costi totali salgono (soprattutto movimentazione e trasporto) anche se lo stoccaggio scende.

---

## Verifica

??? exam "Confronta p-mediana, p-centro e facility location."
    p-mediana: \(p\) centri, minimizza la somma (pesata) dei costi di afferenza → efficienza media. p-centro: \(p\) centri, minimizza il costo massimo → equità. Facility location: costi fissi di apertura nell'obiettivo, decide anche quanti centri aprire. Tutti hanno vincoli di assegnamento e di collegamento \(x_{ij}\le y_j\).

??? exam "Scrivi la formulazione della facility location capacitata e discuti single vs multiple sourcing."
    \(\min\sum f_jy_j+\sum c_{ij}x_{ij}\), \(\sum_jx_{ij}=1\), \(\sum_i d_ix_{ij}\le Q_jy_j\), \(y\) binarie. Con \(x\) binarie ogni cliente ha un solo impianto (più difficile: anche con le \(y\) fissate resta un assegnamento generalizzato, NP-difficile); con \(x\in[0,1]\) la domanda è divisibile (con le \(y\) fissate diventa un problema dei trasporti, PL).

??? exam "Descrivi il caso della catena del freddo: rete, ipotesi, modello, uso."
    Rete sourcing → CPD → CSD → punti vendita, più i flussi inter-polo; i CPD sono l'interfaccia push/pull dove si accumulano le scorte. Ipotesi: un solo CPD per CSD, capacità, nessun flusso diretto, produzione tutta smaltita, 12 periodi. Modello MIP multi-periodo multi-commodity con binarie di assegnamento e variabili continue di scorta e flusso; obiettivo costo totale (stoccaggio + handling + trasporti). Usato per confrontare la situazione reale con l'ottimo e per analisi di scenario (domanda in aumento, costi di trasporto, chiusura di un deposito).

??? exam "Perché nel caso reale si aggregano i nodi? Quali sono i rischi?"
    Per ridurre la dimensione del modello e risolverlo in tempi accettabili con il calcolo disponibile. Rischio: perdo dettaglio, e la soluzione ottima del modello aggregato può non essere applicabile così com'è: va controllata e raffinata.

??? exam "Che differenza c'è tra approccio stocastico e robusto nella localizzazione?"
    Stocastico: scenari con probabilità note, ottimizzo il valore atteso (miglior compromesso medio). Robusto: scenari senza probabilità affidabili, ottimizzo il caso peggiore (soluzione stabile anche sotto shock).
