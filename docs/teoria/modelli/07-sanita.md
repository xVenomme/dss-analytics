# 7 · Applicazioni della PLI in sanità

!!! abstract "In breve"
    In sanità l'obiettivo è usare in modo **efficiente risorse costose** mantenendo o migliorando la **qualità dell'assistenza**. Tre modelli da sapere: (1) **dimensionamento dei posti letto** (PL/PLI, con analisi di sensibilità: colli di bottiglia e prezzi ombra); (2) **turni degli infermieri** 5+2 (PLI di copertura); (3) **turni delle guardie mediche** (Bruni & Detti, 2014): PLI con vincoli di copertura, riposo, indisponibilità e **bilanciamento** del carico tramite variabili min-max.

*Lezioni 8–9 — mer 7/10 e ven 9/10/2026*

---

## Health Care Management

Supporto alla pianificazione **a tutti i livelli**, dallo strategico all'operativo quotidiano. Ambiti: ospedali, studi medici, assistenza domiciliare e a lungo termine, emergenze, **logistica del sangue e degli organi**, politiche sanitarie, analisi economiche.

| Famiglia di problemi | Esempi |
|---|---|
| **Activity scheduling** — pianificazione giornaliera di attività diagnostiche/terapeutiche per paziente, ognuna con risorse e competenze | sale operatorie, appuntamenti per esami, cicli di terapia oncologica |
| **Pianificazione del personale** — assegnare lo staff ai turni rispettando leggi, contratti, competenze, **equità**, preferenze | nurse rostering, guardie mediche |
| **Gestione delle risorse / capacità** | posti letto, attrezzature |

---

## Caso 1 — Dimensionamento dei posti letto (hospital capacity planning)

Decidere quanti letti è un problema con variabili **multidimensionali, incerte e dinamiche**; metriche tipiche: capacità dei letti, **tasso di occupazione**, rapporto letti/popolazione; livelli strategico, tattico e operativo.

**Problema.** Un reparto deve dividere i letti tra \(n\) **percorsi di cura** programmati. Ogni paziente del percorso \(i\) consuma \(g_i\) giorni di degenza e \(a_{ri}\) ore della risorsa \(r\) (infermieri, radiologia, laboratorio, sale operatorie); di ogni risorsa ho \(R_r\) unità all'anno; i giorni-letto disponibili sono \(B\cdot 365\). Dai dati storici ogni percorso deve trattare tra \(m_i\) e \(M_i\) pazienti. **Obiettivo: massimizzare i pazienti trattati.**

\[
\begin{aligned}
\max\ & \sum_i x_i\\
\text{s.t. } & \sum_i g_i x_i \le 365\,B && \text{(giorni di degenza)}\\
& \sum_i a_{ri}x_i \le R_r && \forall r \ \text{(ore delle risorse)}\\
& m_i \le x_i\le M_i && \forall i\\
& x_i\in\mathbb{Z}_+
\end{aligned}
\]

**Da pazienti a letti**: il percorso \(i\) occupa in media \(g_i x_i/365\) letti al giorno → servono \(\lceil g_ix_i/365\rceil\) letti (si arrotonda **sempre per eccesso**: un letto non si divide).

### Lettura della soluzione e analisi di sensibilità

- **Colli di bottiglia** = vincoli **saturi** (usati al 100%). Se un percorso è già al suo massimo \(M_i\), il limite è la **domanda**, non le risorse. Le risorse con margine (es. letti usati al 50%) non limitano la crescita.
- **Prezzo ombra** (shadow price) di un vincolo: di quanto migliora l'obiettivo se aumento di 1 la disponibilità della risorsa. *Esempio di ragionamento*: se l'unica risorsa satura è la sala operatoria e l'unico percorso che può ancora crescere usa 3 h di sala per paziente, un'ora in più di sala vale \(1/3\) di paziente → prezzo ombra \(1/3\). Le risorse non sature hanno prezzo ombra **0**.
- **Costo ridotto** di una variabile: di quanto peggiora l'obiettivo forzando la variabile a muoversi dal suo bound.
- **Incremento/decremento consentito**: l'intervallo in cui prezzo ombra (o coefficiente) resta valido senza cambiare base ottima.

!!! warning "Qualcosa non va?"
    La soluzione della PL può essere **frazionaria** (es. 313,33 pazienti): i pazienti sono **interi** → serve la **PLI**. L'arrotondamento a mano può violare i vincoli o non essere ottimo.

**Tasso di occupazione dei posti letto**

\[
\text{occupazione}=\frac{\text{giorni di degenza}}{\text{posti letto}\times 365}\times 100
\]

Se l'ultimo letto di un percorso è occupato poco (es. 40–50%), si può decidere di **toglierlo**: nel modello basta aggiungere \(x_i\le \lfloor (\text{letti}_i-1)\cdot 365/g_i\rfloor\) e risolvere di nuovo → è l'uso **what-if** tipico di un DSS.

### Raffinare il modello

Usare la **degenza media** è affidabile? Esistono ricoveri **fuori soglia** (durata statisticamente molto diversa da pazienti clinicamente simili) e la degenza dipende da **età e sesso**. Modello più realistico: si suddividono i pazienti in classi (sesso × fasce d'età) con degenze medie diverse:

\[
x_i=\sum_{s\in\{M,F\}}\ \sum_{e\in\text{fasce}} x_{ise},\qquad \text{degenza: }\sum_{i,s,e} g_{ise}\,x_{ise}\le 365\,B
\]

(serve che i dati per classe siano **disponibili**).

---

## Caso 2 — Turni degli infermieri (staff scheduling)

La turnazione del personale vale per call center, ospedali, fabbriche, trasporti: **riduce i costi** e **aumenta la soddisfazione** dei dipendenti, ma deve rispettare vincoli **sindacali** e **amministrativi**, bilanciare i carichi ed evitare tensioni.

- *Dati*: compiti giornalieri, ferie spettanti;
- *decisioni*: alternanza lavoro/riposo e tipo di turno (inizio/fine) per ogni dipendente;
- *considerazioni*: qualifiche e specializzazioni;
- *obiettivo tipico*: minimizzare il numero di dipendenti necessari.

Nel **Nurse Rostering Problem** ci sono vincoli **rigidi** (da rispettare sempre) e **flessibili** (misurano la qualità: preferenze); turni diurni, serali, notturni.

### Il modello 5+2

Ogni infermiere lavora **5 giorni consecutivi** e poi riposa **2**. Il reparto richiede almeno \(r_d\) infermieri il giorno \(d\). Minimizzare il numero di infermieri.

**Idea chiave**: in una settimana ogni infermiere **inizia il turno esattamente una volta** → il numero totale è la somma di chi inizia in ciascun giorno.

\(x_d\in\mathbb{Z}_+\) = infermieri che **iniziano** il giorno \(d\) (Lun, ..., Dom). Il giorno \(d\) è presente chi ha iniziato in \(d, d-1, d-2, d-3, d-4\) (ciclicamente):

\[
\min\sum_{d}x_d\quad\text{s.t.}\quad \sum_{k=0}^{4}x_{(d-k)\bmod 7}\ \ge r_d\ \ \forall d,\qquad x_d\in\mathbb{Z}_+
\]

Per esempio, il **lunedì** è presente chi ha iniziato lun, dom, sab, ven, gio: \(x_{Lun}+x_{Gio}+x_{Ven}+x_{Sab}+x_{Dom}\ge r_{Lun}\). In ogni vincolo mancano esattamente i **due giorni** che precedono di 5 e 6 il giorno (chi ha iniziato mar e mer è a riposo lunedì).

La realtà è molto più complicata: vedi il caso successivo.

---

## Caso 3 — Turni delle guardie mediche (Bruni & Detti, 2014)

*R. Bruni, P. Detti, "A flexible discrete optimization approach to the physician scheduling problem", Operations Research for Health Care 3 (2014). Caso di studio: un centro di ematologia di un policlinico romano.*

**Problema.** Assegnare i **turni di guardia** (tipicamente 12 h) dei medici a uno o più reparti su un orizzonte di **6–12 mesi**, con un piano **bilanciato** per carico di lavoro e obblighi contrattuali.

**Perché è diverso dal nurse rostering**: i medici hanno spesso **contratti individuali**; non si minimizzano costi ma conta la **soddisfazione** (e la permanenza) dei medici; è un processo in un solo passo. Il problema è **NP-difficile**.

### Elementi

- **Turni**: diurni feriali (*regolari*), notti feriali, sabato/domenica giorno e notte, festivi. **Turni indesiderati**: notti, weekend, festivi.
- **Medici** divisi in **gruppi omogenei** \(G_1,\dots,G_t\) per competenze e contratto (es. alcuni gruppi non fanno notti).
- **Reparti** \(d_h\): \(H_h\) = gruppi abilitati al reparto \(h\); \(c_{1h}\) medici richiesti nei turni regolari; \(c_2\) medici per l'intera struttura nei turni irregolari (notti, domeniche, festivi: i requisiti di competenza si allentano).

### Modello (struttura)

Variabili: \(x_{ij}\in\{0,1\}\) = 1 se il medico \(i\) copre il turno \(j\); \(y_k\) = **massimo numero di turni** di un medico del gruppo \(k\); \(z_k\) = **massimo peso dei turni indesiderati** di un medico del gruppo \(k\).

| # | Vincolo | Forma |
|---|---|---|
| 1 | copertura turni regolari, per reparto, solo gruppi abilitati | \(\sum_{i\in G_k,\,k\in H_h}x_{ij}=c_{1h}\quad \forall j\in S_d,\forall h\) |
| 2 | copertura turni irregolari | \(\sum_{i}x_{ij}=c_2\quad \forall j\in S_n\cup S_s\cup S_{ho}\) |
| 3 | **riposo** dopo ogni turno: nella finestra \(R(j,\rho_1)\) (turno \(j\) + \(\rho_1\) successivi) al più un turno | \(\sum_{r\in R(j,\rho_1)}x_{ir}\le 1\) |
| 4 | **weekend distanziati**: nella finestra \(W(j,\rho_2)\) al più un turno di weekend | \(\sum_{r\in W(j,\rho_2)}x_{ir}\le 1\) |
| 5 | **indisponibilità** (ferie, didattica, esenzioni contrattuali) | \(x_{ij}=0\ \ \forall j\in U_i\) |
| 6 | **carico massimo** per alcune categorie (es. senior) | \(\sum_{j\in S_t}x_{ij}\le a_t\) |
| 7 | bilanciamento numero di turni | \(\sum_j x_{ij}\le y_k\quad\forall i\in G_k\) |
| 8 | bilanciamento turni indesiderati **pesati** | \(\sum_{j}w_j x_{ij}\le z_k\quad\forall i\in G_k\) |

**Obiettivo**: \(\min\ b_1\sum_k y_k + b_2\sum_k z_k\) — minimizzando il **massimo** di ogni gruppo si abbassa il medico più carico e tutti si avvicinano alla stessa quota (tecnica **min-max**). Una coppia \((y_k,z_k)\) per gruppo perché i gruppi hanno dimensioni e obblighi diversi. Si possono aggiungere le **preferenze** (\(v_k\) = massima insoddisfazione del gruppo, termine \(b_3\sum v_k\)).

**Pesi dei turni**: invece di un limite separato per ogni tipo (notti, weekend, festivi), un **peso** per tipo e un limite sul **peso totale**: più soluzioni ammissibili e flessibilità (chi preferisce le notti ai weekend può farne di più a parità di carico). I pesi si ricavano **chiedendo ai medici**.

**Flessibilità**: cambiare le regole di riposo significa cambiare solo \(\rho_1,\rho_2\), non la struttura del modello. Con \(\rho_1\ge 1\) si rispettano le 11 h di riposo ogni 24 h della direttiva UE 2003/88.

**Risultati**: modello in AMPL risolto all'ottimo con CPLEX (anche orizzonti lunghi in minuti); rispetto al piano fatto **a mano** (rotazione) lo scarto tra medico più e meno carico si riduce drasticamente, alcuni gruppi diventano perfettamente bilanciati, e un medico prima sottoutilizzato viene impiegato meglio.

!!! warning "Infeasibility come informazione"
    Se una richiesta di ferie lascia scoperto un reparto, il modello **non ha soluzione**: è un segnale utile per il decisore (la richiesta va rivista).

### Modello semplificato (da saper scrivere)

7 medici, 20 turni a settimana (mattina, pomeriggio, notte nei feriali; giorno/notte nei festivi), \(x_{ij}\in\{0,1\}\), \(t_j\) ore e \(p_j\) peso del turno \(j\).

| Regola | Vincolo |
|---|---|
| mai 3 turni consecutivi | \(x_{ij}+x_{i,j+1}+x_{i,j+2}\le 2\) |
| dopo la notte \(j\), riposo mattina e pomeriggio successivi | \(x_{ij}+x_{i,j+1}\le 1,\quad x_{ij}+x_{i,j+2}\le 1\) |
| mai due notti consecutive | \(x_{ij}+x_{i,j'}\le 1\) (\(j'\) = notte successiva) |
| almeno 38 h a settimana | \(\sum_j t_jx_{ij}\ge 38\) |
| un medico di notte / nei festivi | \(\sum_{i \text{ abilitati}}x_{ij}=1\) |
| medico esentato dalle notti | \(x_{7j}=0\) per le notti \(j\) |
| almeno 2 medici la mattina, 1 il pomeriggio | \(\sum_i x_{ij}\ge 2\), \(\sum_i x_{ij}\ge 1\) |
| **obiettivo**: peso uniforme | \(\min V\) con \(\sum_j p_jx_{ij}\le V\ \forall i\) |

Le prime tre regole insieme implicano che dopo una notte il medico ha un'intera giornata di riposo.

---

## Verifica

??? exam "Formula il problema del dimensionamento dei posti letto e spiega come si leggono i risultati."
    Variabili: pazienti per percorso; obiettivo: max pazienti; vincoli: giorni di degenza ≤ 365 × letti, ore delle risorse ≤ disponibilità, bound min/max dai dati storici, interezza. I letti per percorso sono \(\lceil g_ix_i/365\rceil\). Dall'analisi di sensibilità si leggono i vincoli saturi (colli di bottiglia), i prezzi ombra (valore marginale di un'unità in più di risorsa) e i costi ridotti; il tasso di occupazione suggerisce dove togliere letti (what-if).

??? exam "Come si modella il problema dei turni 5 giorni su 7?"
    Variabili = numero di infermieri che iniziano in ciascun giorno; obiettivo = somma; un vincolo di copertura per giorno che somma chi ha iniziato nei 5 giorni precedenti (incluso). Variabili intere.

??? exam "Descrivi il modello di Bruni e Detti per i turni delle guardie mediche."
    Binarie medico-turno; vincoli di copertura (regolari per reparto con gruppi abilitati, irregolari per l'intera struttura), riposo con finestre scorrevoli, weekend distanziati, indisponibilità, carichi massimi; bilanciamento tramite variabili \(y_k\) e \(z_k\) (massimo per gruppo di turni e di peso dei turni indesiderati) minimizzate nell'obiettivo. È flessibile (cambiano solo i parametri), risolvibile all'ottimo, e migliora molto l'equità rispetto alla pianificazione manuale.

??? exam "Che cos'è un prezzo ombra e come si usa in un DSS?"
    È la variazione dell'obiettivo ottimo per un'unità in più di termine noto di un vincolo (valido in un intervallo). Nel DSS indica quale risorsa conviene potenziare (quella con prezzo ombra più alto rispetto al costo) e quali risorse sono in eccesso (prezzo ombra zero).

??? exam "Perché usare la degenza media può rendere il modello poco realistico? Come si migliora?"
    La degenza varia molto tra pazienti (età, sesso, casi fuori soglia): la media nasconde la variabilità. Si può disaggregare per classi (sesso × fasce d'età) con degenze diverse, o passare a modelli che trattano l'incertezza (scenari, robustezza, simulazione).
