# DSS & Analytics — appunti di studio

Sito di studio (MkDocs Material) per l'esame di **Decision Support Systems and Analytics**, Laurea Magistrale, a.a. 2026/27.

Contiene appunti rielaborati e scritti da zero, figure, esempi numerici originali, domande con traccia di risposta, quiz, flashcard a ripetizione, esercizi generati con svolgimento, simulazione d'esame, piano di studio e le pagine del laboratorio (AMPL, CPLEX).

Non sostituisce il materiale ufficiale del corso.

## Uso in locale

```bash
pip install -r requirements.txt
mkdocs serve
```

Il sito si pubblica automaticamente su GitHub Pages a ogni push su `main` (workflow in `.github/workflows`).

## Com'è fatto

| Cosa | Dove |
|---|---|
| pagine | `docs/` |
| figure SVG (generate) | `strumenti/figure.py` → `includes/fig/` |
| quiz e flashcard | `docs/javascripts/quiz-data.js`, `flashcards-data.js` |
| generatori di esercizi | `docs/javascripts/esercizi.js` |
| piano, progressi, simulazione | `docs/javascripts/study.js` |
| riassunto e banca delle domande | creati a ogni build da `hooks/studio.py` |
