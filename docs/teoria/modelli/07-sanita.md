# 7 · Applicazioni della PLI in sanità

!!! abstract "In breve"
    - In sanità l'obiettivo è usare bene **risorse costose** senza peggiorare (anzi migliorando) la **qualità dell'assistenza**.
    - Tre modelli da sapere:
        1. **posti letto** di un reparto (PL/PLI + analisi di sensibilità: colli di bottiglia, prezzi ombra);
        2. **turni degli infermieri** 5+2 (PLI di copertura);
        3. **turni delle guardie mediche** (Bruni & Detti, 2014): copertura, riposi, indisponibilità e **bilanciamento** del carico con variabili min-max.

*Lezioni 8–9 — mer 7/10 e ven 9/10/2026*

---

## Health Care Management

Supporto alle decisioni **a tutti i livelli**, dallo strategico al giorno per giorno. Dove nascono i problemi: ospedali, studi medici, assistenza (anche domiciliare e a lungo termine), emergenze, **logistica del sangue e degli organi**, politiche sanitarie, analisi economiche.

| Famiglia di problemi | Esempi |
|---|---|
| **activity scheduling** → pianificare ogni giorno esami, terapie e controlli dei singoli pazienti; ogni attività richiede risorse (persone e mezzi) con certe competenze | sale operatorie, appuntamenti per esami, cicli di terapia oncologica |
| **pianificazione del personale** → mettere lo staff nei turni rispettando leggi, contratti, competenze, **equità**, preferenze | nurse rostering, guardie mediche |
| **gestione delle risorse / capacità** | posti letto, attrezzature |

---

## Caso 1 — Quanti posti letto? (hospital capacity planning)

Decidere il numero di letti è difficile perché le variabili sono **tante, incerte e cambiano nel tempo**. Metriche tipiche: capacità dei letti, **tasso di occupazione**, letti per abitante. Si decide a livello strategico, tattico e operativo.

**Problema.** Un reparto deve dividere i letti tra \(n\) **percorsi di cura** programmati (in aula: 3 percorsi, caso di un'azienda ospedaliera).

- Ogni paziente del percorso \(i\) sta \(g_i\) giorni in reparto e usa \(a_{ri}\) ore della risorsa \(r\) (infermieri, radiologia, laboratorio, sale operatorie).
- Di ogni risorsa ho \(R_r\) ore all'anno; i giorni-letto disponibili sono \(365\cdot B\) (\(B\) letti occupati tutto l'anno).
- Dai dati storici ogni percorso deve trattare tra \(m_i\) e \(M_i\) pazienti.
- **Obiettivo: massimizzare i pazienti trattati** (e poi decidere i letti per percorso).

\[
\begin{aligned}
\max\ & \sum_i x_i\\
\text{s.t. } & \sum_i g_i x_i \le 365\,B && \text{(giorni di degenza)}\\
& \sum_i a_{ri}x_i \le R_r && \forall r \ \text{(ore delle risorse)}\\
& m_i \le x_i\le M_i && \forall i\\
& x_i\in\mathbb{Z}_+
\end{aligned}
\]

**Da pazienti a letti** (esempio mio): 500 pazienti × 3 giorni = 1.500 giorni-letto → 1.500 / 365 ≈ 4,1 letti occupati in media → servono **5 letti**. In generale \(\lceil g_ix_i/365\rceil\): si arrotonda **sempre per eccesso** (un letto non si divide).

### Leggere la soluzione (analisi di sensibilità)

- **Collo di bottiglia** = vincolo **saturo** (risorsa usata al 100%): è quello che blocca la crescita. In aula era la **sala operatoria**.
    - Se un percorso è già al suo massimo \(M_i\), il limite è la **domanda**, non le risorse.
    - Le risorse con margine (es. letti usati al 50%) non limitano niente.
- **Prezzo ombra** di un vincolo = di quanto migliora l'obiettivo se ho **1 unità in più** di quella risorsa.
    - Ragionamento tipico: se l'unica risorsa satura è la sala operatoria e l'unico percorso che può ancora crescere usa 3 h di sala a paziente, un'ora in più di sala vale \(1/3\) di paziente → prezzo ombra \(1/3\).
    - Risorse non sature → prezzo ombra **0**.
- **Costo ridotto** di una variabile = quanto peggiora l'obiettivo se la costringo a muoversi dal suo limite.
- **Incremento/decremento consentito** = l'intervallo in cui il prezzo ombra (o il coefficiente) resta valido senza cambiare la soluzione di base.

!!! warning "Qualcosa non va?"
    La PL può dare una soluzione **frazionaria** (in aula: 313,33 pazienti). Ma i pazienti sono **interi** → serve la **PLI**. Arrotondare a mano può violare i vincoli o non essere ottimo.

**Tasso di occupazione dei posti letto**

\[
\text{occupazione}=\frac{\text{giorni di degenza}}{\text{posti letto}\times 365}\times 100
\]

Se l'**ultimo letto** di un percorso è occupato poco (es. 40–50% dell'anno) posso decidere di **toglierlo**. Nel modello basta aggiungere \(x_i\le \lfloor (\text{letti}_i-1)\cdot 365/g_i\rfloor\) e risolvere di nuovo → è il classico **what-if** di un DSS.

### Rendere il modello più realistico

Posso fidarmi della **degenza media**? Non del tutto:

- esistono ricoveri **fuori soglia** (durata molto diversa, in senso statistico, da quella di pazienti clinicamente simili);
- la degenza dipende da **età e sesso**.

→ Divido i pazienti in classi (sesso × fasce d'età, es. 0-4, 5-14, 15-24, 25-44, 45-64, ≥65), ognuna con la sua degenza media:

\[
x_i=\sum_{s\in\{M,F\}}\ \sum_{e\in\text{fasce}} x_{ise},\qquad \text{degenza: }\sum_{i,s,e} g_{ise}\,x_{ise}\le 365\,B
\]

(serve però avere i dati per classe!).

---

## Caso 2 — Turni degli infermieri (staff scheduling)

I turni del personale servono ovunque (call center, ospedali, fabbriche, trasporti). Vantaggi: **meno costi** per l'azienda e **più soddisfazione** per i dipendenti. Bisogna però rispettare vincoli **sindacali** e **amministrativi**, bilanciare i carichi ed evitare tensioni.

- *dati*: compiti giornalieri, ferie spettanti a ciascuno;
- *decisioni*: alternanza lavoro/riposo e tipo di turno (inizio/fine) di ogni dipendente;
- *da considerare*: qualifiche e specializzazioni;
- *obiettivo tipico*: minimizzare il numero di dipendenti.

**Nurse rostering** = assegnare infermieri/medici ai turni (diurno, serale, notturno) per coprire i bisogni dei pazienti, rispettando contratti e orari di lavoro, con costi bassi ed **equità** alta.

- vincoli **rigidi** → vanno rispettati sempre;
- vincoli **flessibili** → misurano la qualità della soluzione (preferenze di personale e ospedale).

### Il modello 5+2

Ogni infermiere lavora **5 giorni di fila** e poi riposa **2**. Il giorno \(d\) servono almeno \(r_d\) infermieri. Quanti infermieri servono al minimo?

**Trucco**: in una settimana ogni infermiere **inizia il turno esattamente una volta** → il numero totale = somma di chi inizia in ciascun giorno.

\(x_d\in\mathbb{Z}_+\) = infermieri che **iniziano** il giorno \(d\). Il giorno \(d\) lavora chi ha iniziato in \(d, d-1, d-2, d-3, d-4\) (in modo ciclico):

\[
\min\sum_{d}x_d\quad\text{s.t.}\quad \sum_{k=0}^{4}x_{(d-k)\bmod 7}\ \ge r_d\ \ \forall d,\qquad x_d\in\mathbb{Z}_+
\]

??? example "Tutti i 7 vincoli scritti per esteso (richieste dell'esempio d'aula)"
    | Giorno | Chi lavora | ≥ |
    |---|---|---|
    | lun | Lun + Gio + Ven + Sab + Dom | 17 |
    | mar | Lun + Mar + Ven + Sab + Dom | 13 |
    | mer | Lun + Mar + Mer + Sab + Dom | 15 |
    | gio | Lun + Mar + Mer + Gio + Dom | 19 |
    | ven | Lun + Mar + Mer + Gio + Ven | 14 |
    | sab | Mar + Mer + Gio + Ven + Sab | 16 |
    | dom | Mer + Gio + Ven + Sab + Dom | 11 |

    Trucco per non sbagliare: in ogni riga mancano i **due giorni subito prima** dei 5 che lavorano (es. lunedì manca chi ha iniziato mar e mer: è a riposo).

--8<-- "fig/turni.svg"

**Soluzione** (calcolata per enumerazione): servono almeno **23 infermieri**. Una soluzione ottima è \(x=(0,2,4,6,2,2,7)\) da lunedì a domenica. Controllo sul lunedì: \(0+6+2+2+7=17\) ✓.

Perché più di 19 (il giorno più pesante)? Ogni infermiere copre 5 giorni, quindi servono almeno \(\lceil 105/5\rceil=21\) persone; i turni consecutivi e l'interezza alzano ancora il numero.

La realtà è molto più complicata → caso successivo.

---

## Caso 3 — Turni delle guardie mediche (Bruni & Detti, 2014)

*R. Bruni, P. Detti, "A flexible discrete optimization approach to the physician scheduling problem", Operations Research for Health Care 3 (2014). Caso reale: centro di ematologia di un policlinico romano, dove prima i turni si facevano a mano a rotazione.*

**Problema.** Decidere quale medico copre ogni **turno di guardia** (di solito 12 h) in uno o più reparti, su **6–12 mesi**, con un piano **equilibrato** per carico e obblighi contrattuali.

**Cosa cambia rispetto agli infermieri**

- i medici hanno spesso **contratti individuali**;
- non si minimizzano costi: conta la **soddisfazione** dei medici (e che restino);
- il problema è **NP-difficile** (riposi e bilanciamento obbligano a "contare" i turni di ognuno).

Un piano è accettabile se: divide **equamente** il lavoro, rispetta le **preferenze** (es. ferie), dà a medici della stessa categoria **più o meno gli stessi** turni regolari e indesiderati.

### Gli elementi

- **Turni**: diurni feriali (**regolari**), notti feriali, sabato e domenica (giorno/notte), festivi. **Indesiderati**: notti, weekend, festivi.
- **Medici** in **gruppi omogenei** \(G_1,\dots,G_t\) per competenze e contratto (es. alcuni gruppi non fanno notti). Nel caso reale: 32 medici in 4 gruppi, 2 reparti.
- **Reparti** \(d_h\): \(H_h\) = gruppi abilitati al reparto \(h\); \(c_{1h}\) medici richiesti nei turni regolari; \(c_2\) medici per **tutta la struttura** nei turni irregolari (notti, domeniche, festivi: lì le competenze richieste si allentano). Nel caso reale \(c_{1h}=c_2=1\).

### Il modello

**Variabili**

- \(x_{ij}\in\{0,1\}\) = 1 se il medico \(i\) copre il turno \(j\) (nel caso reale: 32 medici × 240 turni in 4 mesi = 7.680 binarie);
- \(y_k\) = **massimo numero di turni** di un medico del gruppo \(k\);
- \(z_k\) = **massimo peso dei turni indesiderati** di un medico del gruppo \(k\).

| # | Vincolo | Forma |
|---|---|---|
| 1 | copertura turni regolari, per reparto, solo gruppi abilitati | \(\sum_{i\in G_k,\,k\in H_h}x_{ij}=c_{1h}\quad \forall j\in S_d,\forall h\) |
| 2 | copertura turni irregolari | \(\sum_{i}x_{ij}=c_2\quad \forall j\in S_n\cup S_s\cup S_{ho}\) |
| 3 | **riposo** dopo ogni turno: nella finestra \(R(j,\rho_1)\) (turno \(j\) + i \(\rho_1\) successivi) al più un turno | \(\sum_{r\in R(j,\rho_1)}x_{ir}\le 1\) |
| 4 | **weekend distanziati**: nella finestra \(W(j,\rho_2)\) al più un turno di weekend | \(\sum_{r\in W(j,\rho_2)}x_{ir}\le 1\) |
| 5 | **indisponibilità** (ferie, didattica, incarichi, esenzioni da contratto) | \(x_{ij}=0\ \ \forall j\in U_i\) |
| 6 | **carico massimo** solo per alcune categorie (es. senior) | \(\sum_{j\in S_t}x_{ij}\le a_t\) |
| 7 | bilanciamento del numero di turni | \(\sum_j x_{ij}\le y_k\quad\forall i\in G_k\) |
| 8 | bilanciamento dei turni indesiderati **pesati** | \(\sum_{j}w_j x_{ij}\le z_k\quad\forall i\in G_k\) |

**Obiettivo**: \(\min\ b_1\sum_k y_k + b_2\sum_k z_k\).

- Perché il **massimo**? Abbassando il medico più carico, tutti si avvicinano alla stessa quota (tecnica **min-max**).
- Una coppia \((y_k,z_k)\) **per gruppo** perché i gruppi hanno dimensioni e obblighi diversi.
- Si possono aggiungere le **preferenze** (\(v_k\) = massima insoddisfazione del gruppo, termine \(b_3\sum v_k\)).

**Note da ricordare**

- **Numeri del caso reale**: \(\rho_1=4\) (4 turni da 12 h = 48 h di riposo); \(\rho_2=28\) (chi fa un weekend non ne fa un altro per 14 giorni); ferie circa 30 giorni l'anno, di cui almeno 15 di fila.
- **Direttiva UE 2003/88**: con \(\rho_1\ge 1\) rispetto le 11 h di riposo ogni 24 h; con \(\rho_1\ge 3\) anche il riposo settimanale di 24 h.
- **Pesi invece di limiti separati**: invece di un tetto per ogni tipo (notti, weekend, festivi) do un **peso** a ogni tipo e metto un tetto sul **peso totale**. → Più soluzioni ammissibili e più flessibilità: chi preferisce le notti ai weekend ne fa di più a parità di carico. I pesi si ottengono **chiedendo ai medici**.
- **Flessibilità**: cambiare le regole di riposo = cambiare solo \(\rho_1,\rho_2\), non il modello.
- Il **vincolo 6** vale solo per chi ne ha diritto: se tutti potessero fissarsi un tetto, il problema rischierebbe di non avere soluzione.

!!! warning "Inammissibilità = informazione"
    Se una richiesta di ferie lascia scoperto un reparto, il modello **non ha soluzione**: è un segnale utile per chi decide (quella richiesta va rivista).

**Risultati** (modello in AMPL, risolto all'ottimo con CPLEX):

- 4 mesi di turni risolti in pochi secondi, 24 mesi in circa 17 minuti;
- nel gruppo grande lo scarto tra il medico più carico e quello meno carico passa da 5 turni a 1; due gruppi diventano perfettamente bilanciati;
- il medico del gruppo che non fa notti, a mano sottoutilizzato, viene impiegato meglio.

### Modello semplificato (da saper scrivere)

7 medici (6 turnisti + 1 esentato dalle notti), 20 turni a settimana: mattina e pomeriggio (6,33 h, peso 1), notte (12 h, peso 3); festivo giorno (12 h, peso 2) e notte (12 h, peso 4). \(x_{ij}\in\{0,1\}\), \(t_j\) ore e \(p_j\) peso del turno \(j\).

| Regola | Vincolo |
|---|---|
| mai 3 turni di fila | \(x_{ij}+x_{i,j+1}+x_{i,j+2}\le 2\) |
| dopo la notte \(j\), riposo mattina e pomeriggio dopo | \(x_{ij}+x_{i,j+1}\le 1,\quad x_{ij}+x_{i,j+2}\le 1\) (se \(j\) è sabato notte: solo \(x_{ij}+x_{i,j+1}\le 1\)) |
| mai due notti di fila | \(x_{ij}+x_{i,j+3}\le 1\) (se \(j\) è sabato notte: \(x_{ij}+x_{i,j+2}\le 1\)) |
| almeno 38 h a settimana | \(\sum_j t_jx_{ij}\ge 38\) |
| un medico di notte (tra i 6 abilitati) / nei festivi (tra tutti e 7) | \(\sum_{i \text{ abilitati}}x_{ij}=1\) |
| medico esentato dalle notti | \(x_{7j}=0\) per le notti \(j\) |
| almeno 2 medici la mattina, 1 il pomeriggio | \(\sum_i x_{ij}\ge 2\), \(\sum_i x_{ij}\ge 1\) |
| **obiettivo**: peso più uniforme possibile | \(\min V\) con \(\sum_j p_jx_{ij}\le V\ \forall i\) |

Le prime tre regole insieme → dopo una notte il medico ha un'intera giornata di riposo. (La regola "un giorno intero di riposo a settimana" a lezione è stata omessa per semplicità.)

---

## Verifica

??? exam "Formula il problema del dimensionamento dei posti letto e spiega come si leggono i risultati."
    Variabili: pazienti per percorso; obiettivo: max pazienti; vincoli: giorni di degenza ≤ 365 × letti, ore delle risorse ≤ disponibilità, minimi e massimi dai dati storici, interezza. Letti per percorso = \(\lceil g_ix_i/365\rceil\). Dall'analisi di sensibilità leggo i vincoli saturi (colli di bottiglia), i prezzi ombra (quanto vale un'unità in più di risorsa) e i costi ridotti; il tasso di occupazione mi dice dove posso togliere letti (what-if).

??? exam "Come si modella il problema dei turni 5 giorni su 7?"
    Variabili = quanti infermieri iniziano in ciascun giorno; obiettivo = la loro somma; un vincolo di copertura per giorno che somma chi ha iniziato in quel giorno e nei 4 precedenti. Variabili intere.

??? exam "Descrivi il modello di Bruni e Detti per i turni delle guardie mediche."
    Binarie medico-turno; copertura (turni regolari per reparto con i soli gruppi abilitati, irregolari per tutta la struttura), riposo con finestre scorrevoli, weekend distanziati, indisponibilità, carichi massimi; bilanciamento con \(y_k\) e \(z_k\) (massimo per gruppo di turni e di peso dei turni indesiderati) minimizzate nell'obiettivo. È flessibile (cambiano solo i parametri), si risolve all'ottimo e migliora molto l'equità rispetto al piano fatto a mano.

??? exam "Che cos'è un prezzo ombra e come si usa in un DSS?"
    È di quanto cambia l'obiettivo ottimo se aumento di 1 il termine noto di un vincolo (vale in un certo intervallo). Nel DSS dice quale risorsa conviene potenziare (prezzo ombra alto rispetto al costo) e quali sono in eccesso (prezzo ombra zero).

??? exam "Perché usare la degenza media può rendere il modello poco realistico? Come si migliora?"
    La degenza cambia molto tra pazienti (età, sesso, casi fuori soglia): la media nasconde la variabilità. Si disaggrega per classi (sesso × fasce d'età) con degenze diverse, oppure si passa a modelli che trattano l'incertezza (scenari, robustezza, simulazione).
