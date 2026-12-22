# L'esame

<div class="countdown" data-picker="1"></div>

!!! info "Formato"
    - **Prova scritta**, soprattutto domande **aperte**, su tutto il programma svolto.
    - **Tesina** teorica o implementativa: vedi [Tesine](tesine.md).
    - **Appelli**: mer **10/2/2027** oppure mer **24/2/2027** (orario e aula da confermare). La data scelta nel countdown vale anche per il piano di studio.
    - Il **laboratorio** si valuta a parte, con un progetto e una presentazione: vedi [Laboratorio](../laboratorio/index.md).

    Per regole e date ufficiali fanno fede le comunicazioni del corso.

## Come rispondere a una domanda aperta

1. **Definizione** precisa in 1–2 righe.
2. **Formalizzazione**: modello, formula o pseudocodice.
3. **Esempio** piccolo, anche numerico.
4. **Proprietà e limiti**: complessità, garanzie, pro e contro.
5. **Collegamento**: una frase che lega l'argomento al resto del corso (vedi [Confronti](confronti.md)).

Se la domanda chiede di **eseguire un algoritmo**, scrivi ogni passo: stato corrente, mosse valutate, scelta e motivo.

??? example "Una risposta costruita con lo schema: «Descrivi il Simulated Annealing»"
    1. *Definizione*: metaeuristica a traiettoria che accetta sempre le mosse migliorative e, con una certa probabilità, anche quelle peggiorative.
    2. *Formalizzazione*: una mossa che peggiora di \(\Delta>0\) si accetta con probabilità \(e^{-\Delta/\theta}\); dopo \(L\) mosse si raffredda, \(\theta:=\alpha\theta\).
    3. *Esempio*: con \(\theta=4\) e \(\Delta=4\) accetto con probabilità \(e^{-1}\approx0{,}37\); con \(\theta=1\) solo \(0{,}018\).
    4. *Proprietà e limiti*: converge all'ottimo solo con raffreddamento logaritmico, troppo lento; in pratica è un'euristica, semplice ma sensibile ai parametri.
    5. *Collegamento*: a differenza della Tabu Search non ha memoria; il Quantum Annealing sostituisce il calore con il tunneling.

## Strumenti

| Quando | Cosa usare |
|---|---|
| ogni giorno | [Piano di studio](piano-studio.md), [Flashcard](flashcard.md) |
| finita una pagina | *Verifica* e *Mettiti alla prova* in fondo alla pagina, [Quiz](quiz.md) |
| per gli algoritmi | [Palestra di esercizi](palestra.md) |
| per le domande teoriche | [Domande con risposta](domande.md), [Dimostrazioni](dimostrazioni.md), [Confronti](confronti.md) |
| ultime due settimane | [Simulazione d'esame](simulazione.md) |
| ultimi giorni | [Riassunto](riassunto.md), [Formulario](formulario.md), [Glossario](glossario.md) |
