/* Strumenti di studio. Tutto è salvato in localStorage con prefisso "dssa:". */
(function () {
  "use strict";
  var ROOT = new URL("../", document.currentScript.src).href;
  var DAY = 86400000;

  /* ---------- utilità ---------- */
  function el(tag, at, ch) {
    var e = document.createElement(tag);
    Object.keys(at || {}).forEach(function (k) {
      if (k === "class") e.className = at[k]; else if (k === "html") e.innerHTML = at[k]; else if (k === "text") e.textContent = at[k];
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), at[k]); else if (at[k] !== undefined && at[k] !== false) e.setAttribute(k, at[k]);
    });
    (ch || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function btn(t, f, c) { return el("button", { type: "button", class: "md-button " + (c || ""), text: t, onclick: f }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function typeset(n) { if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([n]).catch(function () {}); }
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem("dssa:" + k)); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem("dssa:" + k, JSON.stringify(v)); } catch (e) { /* salvataggio non disponibile */ } }
  function day0(t) { var d = t ? new Date(t) : new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return x; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function fmt(d) { return d.toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" }); }
  function pl(k, s, p) { return k + " " + (k === 1 ? s : p); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ---------- pagine del corso (w = peso nello studio) ---------- */
  var D = "teoria/decisioni/", M = "teoria/modelli/", C = "teoria/complessita/", H = "teoria/euristiche/", A = "teoria/analytics/";
  var PAGES = [
    [D + "01-introduzione", "Introduzione a DSS e Business Analytics", 1], [D + "02-processo-decisionale", "Il processo decisionale", 1.3], [D + "03-dss", "I sistemi di supporto alle decisioni", 1.5],
    [M + "04-programmazione-matematica", "Simulazione e programmazione matematica", 2], [M + "05-esercizi-formulazione", "Esercizi di formulazione", 2.2], [M + "06-solutori", "Solutori", .8], [M + "07-sanita", "Applicazioni in sanità", 1.6], [M + "08-localizzazione", "Localizzazione e catena del freddo", 1.7],
    [C + "09-complessita", "Complessità computazionale", 1.6], [C + "10-tsp", "Il problema del commesso viaggiatore", 1.6],
    [H + "11-intro-euristiche", "Introduzione alle euristiche", .7], [H + "12-costruttive", "Euristiche costruttive", 2], [H + "13-ricerca-locale", "Ricerca locale", 2], [H + "14-tabu-search", "Tabu Search", 1.5], [H + "15-simulated-annealing", "Simulated Annealing", 1.4], [H + "16-genetici", "Algoritmi genetici", 1.8], [H + "17-quantum-annealing", "Quantum Annealing", 1.4], [H + "18-altre-metaeuristiche-1", "ILS, VNS, GLS, GRASP, ALNS", 2.2], [H + "19-altre-metaeuristiche-2", "Scatter Search, Path Relinking, ACO, PSO", 1.8],
    [A + "20-caso-campioni", "Caso: campioni biologici", 1.2], [A + "21-caso-magazzino", "Caso: ordini in magazzino", .9], [A + "22-incertezza", "Scenari multipli e robustezza", 2.2], [A + "23-rischio", "Decisioni in condizioni di rischio", 1.2], [A + "24-predictive", "Predictive analytics", 1.4], [A + "25-alberi-ottimi", "Alberi di classificazione ottimi", 1.3], [A + "26-approssimazione-online", "Approssimazione e algoritmi online", 2], [A + "27-caso-trapianti", "Caso: donazione degli organi", 1.8], [A + "28-conclusioni", "Conclusioni", 1]
  ].map(function (x, i) { return { n: i + 1, u: ROOT + x[0] + "/", t: x[1], w: x[2] }; });
  function pg(n) { return PAGES[n - 1]; }
  function plink(n) { return el("a", { href: pg(n).u, text: n + " · " + pg(n).t }); }
  var LV = [{ t: "da leggere", c: "l0" }, { t: "da rifare", c: "l1", d: 2 }, { t: "così così", c: "l2", d: 6 }, { t: "la so", c: "l3", d: 16 }];
  function level(n) { return (get("pages", {})[n] || {}).s || 0; }
  function setLevel(n, s) { var p = get("pages", {}); if (s) p[n] = { s: s, ts: Date.now() }; else delete p[n]; set("pages", p); touch(); }
  function dueReview() { var p = get("pages", {}), t = Date.now(); return Object.keys(p).filter(function (n) { return p[n].s && t - p[n].ts > LV[p[n].s].d * DAY; }).map(Number).sort(function (a, b) { return p[a].s - p[b].s || p[a].ts - p[b].ts; }); }
  function touch() { var d = get("days", {}); d[iso(new Date())] = 1; set("days", d); }
  function streak() { var d = get("days", {}), k = 0, t = day0(); if (!d[iso(t)]) t = addDays(t, -1); while (d[iso(t)]) { k++; t = addDays(t, -1); } return k; }

  /* ---------- countdown ---------- */
  var EXAMS = [
    { id: "feb10", short: "Appello del 10/2", date: "2027-02-10T00:00:00+01:00", label: "Esame · mercoledì 10 febbraio 2027 (orario e aula da confermare)" },
    { id: "feb24", short: "Appello del 24/2", date: "2027-02-24T00:00:00+01:00", label: "Esame · mercoledì 24 febbraio 2027 (orario e aula da confermare)" }
  ];
  function exam() { var s = get("countdown"); return EXAMS.filter(function (x) { return x.id === s; })[0] || EXAMS.filter(function (x) { return new Date(x.date) > new Date(); })[0] || EXAMS[1]; }
  function countdown() {
    document.querySelectorAll(".countdown[data-picker]").forEach(function (box) {
      var cur = exam(), left = Math.round((day0(cur.date) - day0()) / DAY);
      box.innerHTML = "";
      box.appendChild(el("div", { class: "cd-main" }, left > 0 ? [el("span", { class: "cd-num", text: left }), el("span", { class: "cd-unit", text: left === 1 ? "giorno all'esame" : "giorni all'esame" })] : [el("span", { class: "cd-unit", text: left === 0 ? "L'esame è oggi. In bocca al lupo!" : "Questo appello è passato." })]));
      box.appendChild(el("div", { class: "cd-label", text: cur.label }));
      box.appendChild(el("div", { class: "cd-choices", role: "group", "aria-label": "Scegli l'appello" }, EXAMS.map(function (x) {
        return el("button", { type: "button", class: "cd-choice" + (x.id === cur.id ? " is-active" : ""), "aria-pressed": x.id === cur.id ? "true" : "false", text: x.short, onclick: function () { set("countdown", x.id); countdown(); planner(); today(); } });
      })));
    });
  }

  /* ---------- checklist delle pagine ---------- */
  function checklists() {
    document.querySelectorAll(".task-list-item input[type=checkbox]").forEach(function (cb, i) {
      var k = "check:" + location.pathname + ":" + i; cb.disabled = false; cb.checked = get(k, cb.checked);
      cb.addEventListener("change", function () { set(k, cb.checked); });
    });
  }

  /* ---------- flashcard a ripetizione (Leitner) ---------- */
  var BOX = [0, 1, 3, 7, 16, 35];
  function fcState() { var s = get("fc", null); if (!s) { s = {}; var old = get("fc-known", {}) || {}; Object.keys(old).forEach(function (k) { s[k] = { b: 3, d: iso(addDays(day0(), 7)) }; }); set("fc", s); } return s; }
  function fcDue(filter) { var s = fcState(), t = iso(new Date()); return (window.FLASHCARDS || []).filter(function (c) { return (!filter || filter(c)) && s[c.f] && s[c.f].d <= t; }); }
  function fcNew(filter) { var s = fcState(); return (window.FLASHCARDS || []).filter(function (c) { return (!filter || filter(c)) && !s[c.f]; }); }
  function flashcards() {
    var root = document.getElementById("flashcard-app"); if (!root) return;
    root.innerHTML = "";
    var param = new URLSearchParams(location.search).get("p"), deck = [], back = false, done = 0, ok = 0;
    var src = select([["due", "In scadenza + 15 nuove"], ["read", "Solo dalle pagine già studiate"], ["all", "Tutte, mescolate"]].concat(PAGES.map(function (p) { return ["p" + p.n, "Pagina " + p.n + " · " + p.t]; })).concat([["p0", "Laboratorio"]]), param ? "p" + param : "due");
    var card = el("div", { class: "fc-card", tabindex: "0", role: "button", "aria-live": "polite" }), info = el("div", { class: "fc-info" }), row = el("div", { class: "fc-buttons" });
    [el("div", { class: "quiz-controls" }, [src]), info, card, row].forEach(function (x) { root.appendChild(x); });
    function build() {
      var v = src.value, f = v[0] === "p" ? function (c) { return c.p === +v.slice(1); } : v === "read" ? function (c) { return level(c.p) > 0; } : null;
      deck = v === "all" ? shuffle(window.FLASHCARDS) : v === "due" ? shuffle(fcDue()).concat(fcNew().slice(0, 15)) : v === "read" ? shuffle(fcDue(f)).concat(shuffle(fcNew(f))) : shuffle(window.FLASHCARDS.filter(f));
      done = ok = 0; back = false; draw();
    }
    function draw() {
      row.innerHTML = "";
      if (!deck.length) {
        card.className = "fc-card fc-end"; info.textContent = "";
        card.innerHTML = "<div class='fc-front'>" + (done ? "Mazzo finito: " + ok + " su " + done + " al primo colpo." : src.value === "read" ? "Nessuna carta: segna almeno una pagina come studiata." : "Per oggi hai finito.") + "</div>"; row.appendChild(btn("Ricomincia", build)); return;
      }
      var c = deck[0], s = fcState()[c.f];
      card.className = "fc-card" + (back ? " fc-back" : "");
      card.innerHTML = '<div class="fc-topic">' + (c.p ? "pagina " + c.p + " · " : "") + c.t + (s ? " · livello " + s.b + " di 5" : " · nuova") + '</div><div class="fc-front">' + esc(c.f) + "</div>" + (back ? '<div class="fc-text">' + c.b + "</div>" : '<div class="fc-hint">rispondi a voce, poi gira</div>');
      info.textContent = pl(deck.length, "carta rimasta", "carte rimaste");
      if (!back) row.appendChild(btn("Gira la carta", flip, "md-button--primary"));
      else { row.appendChild(btn("Non la so", function () { grade(false); }, "b-ko")); row.appendChild(btn("La so", function () { grade(true); }, "b-ok")); if (c.p) row.appendChild(el("a", { class: "fc-link", href: pg(c.p).u, text: "apri la pagina" })); }
      typeset(card);
    }
    function flip() { if (deck.length) { back = !back; draw(); } }
    function grade(g) { var c = deck.shift(), s = fcState(), b = s[c.f] ? s[c.f].b : 0; b = g ? Math.min(5, b + 1) : 1; if (!c._again) { done++; if (g) ok++; } s[c.f] = { b: b, d: iso(addDays(day0(), BOX[b])) }; set("fc", s); touch(); if (!g) deck.splice(Math.min(4, deck.length), 0, Object.assign({}, c, { _again: 1 })); back = false; draw(); }
    card.addEventListener("click", flip); src.addEventListener("change", build);
    document.addEventListener("keydown", function (e) { if (/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return; if (e.code === "Space") { e.preventDefault(); flip(); } else if (back && e.key === "1") grade(false); else if (back && e.key === "2") grade(true); });
    build();
  }
  function select(opts, val) { var s = el("select", { class: "quiz-select" }, opts.map(function (o) { return el("option", { value: o[0], text: o[1] }); })); if (val !== undefined) s.value = val; return s; }

  /* ---------- quiz ---------- */
  function qErr() { return get("quiz-err", {}); }
  function runQuiz(area, pool, again) {
    var i = 0, score = 0, wrong = [];
    function show() {
      area.innerHTML = ""; if (i >= pool.length) return end();
      var q = pool[i], ord = shuffle(q.o.map(function (_, k) { return k; })), done = false;
      var ex = el("div", { class: "quiz-expl" }), nx = btn(i + 1 < pool.length ? "Prossima" : "Vedi il risultato", function () { i++; show(); }, "md-button--primary"), opts = el("div", { class: "quiz-opts" }); nx.hidden = true;
      ord.forEach(function (k) {
        opts.appendChild(el("button", { type: "button", class: "quiz-opt", html: q.o[k], "data-k": k, onclick: function (e) {
          if (done) return; done = true; var good = k === q.a, err = qErr(), st = get("quiz-stat", {}); st[q.p] = st[q.p] || [0, 0]; st[q.p][1]++; if (good) { score++; st[q.p][0]++; delete err[q.q]; } else { wrong.push(q); err[q.q] = 1; } set("quiz-err", err); set("quiz-stat", st); touch();
          e.currentTarget.classList.add(good ? "ok" : "ko"); opts.querySelector('[data-k="' + q.a + '"]').classList.add("ok"); opts.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
          ex.innerHTML = "<strong>" + (good ? "Giusto." : "Sbagliato.") + "</strong> " + q.e + (q.p ? ' <a href="' + pg(q.p).u + '">Pagina ' + q.p + "</a>" : ""); ex.style.display = "block"; nx.hidden = false; nx.focus(); typeset(ex);
        } }));
      });
      [el("div", { class: "quiz-head" }, [el("span", { text: "Domanda " + (i + 1) + " di " + pool.length }), el("span", { text: q.t }), el("span", { text: pl(score, "giusta", "giuste") })]), el("div", { class: "quiz-q", html: q.q }), opts, ex, nx].forEach(function (x) { area.appendChild(x); }); typeset(area);
    }
    function end() {
      area.appendChild(el("p", { class: "quiz-result", html: "<strong>" + score + " su " + pool.length + "</strong>" + (wrong.length ? ". Da ripassare:" : ". Tutto giusto!") }));
      wrong.forEach(function (q) { area.appendChild(el("div", { class: "quiz-review-item", html: "<p><strong>" + q.q + "</strong></p><p>" + q.o[q.a] + ". " + q.e + (q.p ? ' <a href="' + pg(q.p).u + '">Pagina ' + q.p + "</a>" : "") + "</p>" })); });
      area.appendChild(btn(wrong.length ? "Ripeti le sbagliate" : "Ancora", function () { wrong.length ? runQuiz(area, shuffle(wrong), again) : again(); }, "md-button--primary")); typeset(area);
    }
    show();
  }
  function quiz() {
    var root = document.getElementById("quiz-app"); if (!root) return;
    var topics = []; QUIZ_DATA.forEach(function (q) { if (topics.indexOf(q.t) < 0) topics.push(q.t); });
    var s = select([["", "Tutti gli argomenti (" + QUIZ_DATA.length + ")"], ["err", "Solo i miei errori"], ["read", "Solo pagine già studiate"]].concat(topics.map(function (t) { return ["t" + t, t]; })).concat(PAGES.map(function (p) { return ["p" + p.n, "Pagina " + p.n + " · " + p.t]; }))), k = select([[10, "10 domande"], [20, "20 domande"], [40, "40 domande"], [999, "tutte"]]), area = el("div", { class: "quiz-area" });
    function go() { var v = s.value, e = qErr(), P = shuffle(QUIZ_DATA.filter(function (q) { return !v || (v === "err" ? e[q.q] : v === "read" ? level(q.p) > 0 : v[0] === "t" ? q.t === v.slice(1) : q.p === +v.slice(1)); })).slice(0, +k.value); if (!P.length) { area.innerHTML = "<p>" + (v === "err" ? "Nessun errore in sospeso." : "Nessuna domanda: segna prima qualche pagina come studiata.") + "</p>"; return; } runQuiz(area, P, go); }
    root.appendChild(el("div", { class: "quiz-controls" }, [s, k, btn("Inizia il quiz", go, "md-button--primary")])); root.appendChild(area);
  }

  /* ---------- palestra ---------- */
  function palestra() {
    var root = document.getElementById("palestra-app"); if (!root) return;
    var L = ESERCIZI.list, s = el("select", { class: "quiz-select" }), cur = null, area = el("div", { class: "gym" }), st = el("span", { class: "gym-stat" });
    L.forEach(function (g) { s.appendChild(el("option", { value: g.id, text: g.p + " · " + g.t })); });
    root.appendChild(el("div", { class: "quiz-controls" }, [s, btn("Nuovo esercizio", function () { make(); }, "md-button--primary"), btn("A sorpresa", function () { s.value = L[Math.floor(Math.random() * L.length)].id; make(); }), st])); root.appendChild(area);
    function stat() { var x = get("gym", {})[s.value] || [0, 0]; st.textContent = x[1] ? "Riusciti: " + x[0] + " su " + x[1] : ""; }
    function make(seed) {
      var g = L.filter(function (x) { return x.id === s.value; })[0], counted = false; seed = seed || Math.floor(Math.random() * 1e9); cur = g.gen(ESERCIZI.rng(seed)); area.innerHTML = ""; try { history.replaceState(null, "", "#" + g.id + "." + seed); } catch (e) { /* ignora */ }
      var sol = el("div", { class: "gym-sol", html: "<h3>Svolgimento</h3>" + cur.sol }); sol.hidden = true;
      var ins = cur.f.map(function (f, i) { var id = "g" + i, x = f.k === "sel" ? select([["", "scegli…"]].concat(f.o.map(function (o) { return [o, o]; }))) : el("input", { type: "text", inputmode: f.k === "num" ? "decimal" : "text", autocomplete: "off", placeholder: f.ph || "", class: "gym-in" }); x.id = id; return { f: f, x: x, m: el("span", { class: "gym-mark", "aria-live": "polite" }), id: id }; });
      var form = el("form", { class: "gym-form", onsubmit: function (e) { e.preventDefault(); test(); } }, ins.map(function (r) { return el("div", { class: "gym-row" }, [el("label", { for: r.id, text: r.f.l }), r.x, r.m]); }).concat([el("div", { class: "fc-buttons" }, [el("button", { type: "submit", class: "md-button md-button--primary", text: "Controlla" }), btn("Mostra lo svolgimento", function () { count(false); reveal(); })])]));
      function count(ok) { if (counted) return; counted = true; var a = get("gym", {}), x = a[g.id] || [0, 0]; x[1]++; if (ok) x[0]++; a[g.id] = x; set("gym", a); touch(); stat(); }
      function test() { var all = true, empty = true; ins.forEach(function (r) { var c = ESERCIZI.check(r.f, r.x.value); if (c !== null) empty = false; if (!c) all = false; r.m.textContent = c === null ? "" : c ? "giusto" : "no"; r.m.className = "gym-mark " + (c ? "ok" : "ko"); }); if (empty) return; if (all) { count(true); reveal(); } }
      function reveal() { sol.hidden = false; ins.forEach(function (r) { if (!ESERCIZI.check(r.f, r.x.value)) { r.m.textContent = "→ " + (r.f.k === "num" ? String(Math.round(r.f.a * 100) / 100).replace(".", ",").replace("-", "−") : r.f.a); r.m.className = "gym-mark ko"; } }); }
      [el("h2", { class: "gym-title", text: g.t }), el("p", { class: "gym-ref" }, ["Teoria: ", plink(g.p)]), el("div", { class: "gym-q", html: cur.q }), form, sol].forEach(function (x) { area.appendChild(x); }); area.querySelectorAll("table").forEach(function (t) { var w = el("div", { class: "gym-scroll" }); t.parentNode.insertBefore(w, t); w.appendChild(t); }); stat();
    }
    s.addEventListener("change", function () { make(); });
    function fromHash() { var h = location.hash.slice(1).split("."), g = L.filter(function (x) { return x.id === h[0]; })[0]; if (g) { s.value = g.id; make(+h[1] || 0); } else make(); }
    window.addEventListener("hashchange", fromHash); fromHash();
  }

  /* ---------- simulazione ---------- */
  function simulazione() {
    var root = document.getElementById("simulazione-app"); if (!root) return;
    var bank = null, timer = null;
    function home() {
      root.innerHTML = ""; clearInterval(timer);
      var draft = get("sim-draft"), nq = select([[3, "3 domande"], [4, "4 domande"], [5, "5 domande"], [6, "6 domande"]], 4), tm = select([[45, "45 minuti"], [60, "60 minuti"], [90, "90 minuti"], [120, "120 minuti"]], 90), sc = select([["all", "Tutto il programma"], ["read", "Solo pagine già studiate"], ["weak", "Solo pagine rosse e gialle"]]);
      root.appendChild(el("div", { class: "quiz-controls" }, [nq, tm, sc, btn("Inizia la prova", function () { start(+nq.value, +tm.value, sc.value); }, "md-button--primary")]));
      if (draft) root.appendChild(el("p", {}, ["C'è una prova iniziata il " + new Date(draft.t0).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + ". ", btn("Riprendi", function () { run(draft); }), " ", btn("Butta via", function () { set("sim-draft", null); home(); })]));
      var h = get("sim", []); if (h.length) { root.appendChild(el("h2", { text: "Prove fatte" })); root.appendChild(el("div", { class: "gym-scroll", html: "<table><thead><tr><th>data</th><th>domande</th><th>tempo</th><th>voto indicativo</th></tr></thead><tbody>" + h.slice().reverse().map(function (x) { return "<tr><td>" + new Date(x.t).toLocaleDateString("it-IT") + "</td><td>" + x.n + "</td><td>" + x.min + " min</td><td><b>" + x.v + "/30</b></td></tr>"; }).join("") + "</tbody></table>" })); }
    }
    function start(k, min, scope) {
      if (!bank) return;
      var P = bank.filter(function (q) { return scope === "all" ? true : scope === "read" ? level(q.p) > 0 : level(q.p) === 1 || level(q.p) === 2; });
      if (P.length < k) { root.appendChild(el("p", { class: "sim-msg", text: "Non ci sono abbastanza domande con questo filtro: segna prima qualche pagina come studiata." })); return; }
      /* una domanda per sezione, a rotazione, così la prova copre il programma */
      var by = {}; shuffle(P).forEach(function (q) { (by[q.s] = by[q.s] || []).push(q); }); var ks = shuffle(Object.keys(by)), out = [], i = 0; while (out.length < k) { var b = by[ks[i++ % ks.length]]; if (b.length) out.push(b.pop()); }
      var d = { t0: Date.now(), min: min, q: out, r: out.map(function () { return ""; }) }; set("sim-draft", d); run(d);
    }
    function run(d) {
      root.innerHTML = ""; clearInterval(timer); var clock = el("div", { class: "sim-clock", role: "timer" }); root.appendChild(clock);
      function tick() { var s = Math.round((d.t0 + d.min * 60000 - Date.now()) / 1000), a = Math.abs(s); clock.textContent = (s < 0 ? "Tempo scaduto da " : "Restano ") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0"); clock.classList.toggle("over", s < 0); } tick(); timer = setInterval(tick, 1000);
      d.q.forEach(function (q, i) { root.appendChild(el("div", { class: "sim-q" }, [el("h3", { html: (i + 1) + ". " + q.q }), el("textarea", { rows: "9", "aria-label": "Risposta " + (i + 1), placeholder: "Definizione, formula o modello, esempio, limiti. Se preferisci scrivi su carta e lascia vuoto.", oninput: function (e) { d.r[i] = e.target.value; set("sim-draft", d); } })])); root.lastChild.querySelector("textarea").value = d.r[i]; });
      root.appendChild(el("div", { class: "fc-buttons" }, [btn("Consegna e correggi", function () { fix(d); }, "md-button--primary"), btn("Esci (resta salvata)", home)])); typeset(root); root.scrollIntoView();
    }
    function fix(d) {
      clearInterval(timer); root.innerHTML = ""; var used = Math.max(1, Math.round((Date.now() - d.t0) / 60000)), G = d.q.map(function () { return null; }), CR = [["def", "Definizione precisa"], ["for", "Formula, modello o pseudocodice"], ["ese", "Esempio"], ["lim", "Proprietà, limiti o confronto"]], out = el("div", { class: "sim-out" });
      root.appendChild(el("p", { text: "Per ogni risposta spunta quello che c'era davvero." }));
      d.q.forEach(function (q, i) {
        G[i] = {}; root.appendChild(el("div", { class: "sim-q" }, [el("h3", { html: (i + 1) + ". " + q.q }), d.r[i] ? el("div", { class: "sim-mine", text: d.r[i] }) : null, el("div", { class: "sim-ans", html: "<strong>Traccia</strong>" + q.a + (q.p ? '<p><a href="' + pg(q.p).u + '">Pagina ' + q.p + " · " + pg(q.p).t + "</a></p>" : "") }), el("div", { class: "sim-crit" }, CR.map(function (c) { return el("label", {}, [el("input", { type: "checkbox", onchange: function (e) { G[i][c[0]] = e.target.checked; vote(); } }), " " + c[1]]); }))]));
      });
      function v() { return Math.round(30 * G.reduce(function (s, g) { return s + (g.def ? .3 : 0) + (g.for ? .3 : 0) + (g.ese ? .2 : 0) + (g.lim ? .2 : 0); }, 0) / G.length); }
      function vote() { out.textContent = "Voto indicativo: " + v() + "/30"; } vote(); root.appendChild(out);
      root.appendChild(el("div", { class: "fc-buttons" }, [btn("Salva la prova", function () { var h = get("sim", []); h.push({ t: Date.now(), n: G.length, min: used, v: v() }); set("sim", h.slice(-30)); set("sim-draft", null); touch(); home(); root.scrollIntoView(); }, "md-button--primary")])); typeset(root); root.scrollIntoView();
    }
    root.textContent = "Carico le domande…";
    fetch(ROOT + "assets/domande.json").then(function (r) { return r.json(); }).then(function (j) { bank = j.map(function (q) { q.a = q.a.replace(/(href|src)="(?![a-z]+:|#|\/)([^"]*)"/g, '$1="' + ROOT + '$2"'); return q; }); home(); }).catch(function () { root.textContent = "Non riesco a caricare le domande. Controlla la connessione e ricarica la pagina."; });
  }

  /* ---------- piano di studio ---------- */
  function plan() {
    var c = get("plan", { wd: [1, 2, 3, 4, 5], from: iso(day0()) }), ex = day0(exam().date), t = day0(c.from), days = [];
    for (var d = new Date(t); d < ex; d = addDays(d, 1)) if (c.wd.indexOf(d.getDay()) >= 0 && !/-(12-2[456]|12-31|01-0[16])$/.test(iso(d))) days.push(new Date(d));
    var todo = (c.pages || PAGES.map(function (p) { return p.n; })), rev = Math.min(12, Math.max(2, Math.round(days.length * .28))), sd = days.slice(0, Math.max(1, days.length - rev)), W = todo.reduce(function (s, n) { return s + pg(n).w; }, 0), out = days.map(function (d) { return { d: d, p: [], r: false }; }), acc = 0;
    if (days.length) todo.forEach(function (n) { var i = Math.min(sd.length - 1, Math.floor((acc + pg(n).w / 2) / W * sd.length)); out[i].p.push(n); acc += pg(n).w; });
    out.forEach(function (o, i) { o.r = i >= sd.length; }); var R = out.filter(function (o) { return o.r; });
    R.forEach(function (o, i) { var l = R.length - 1 - i; o.x = l === 0 ? ["riassunto", "Riassunto e formulario, poi basta così"] : i % 3 === 0 ? ["simulazione", "Simulazione d'esame completa"] : i % 3 === 1 ? ["dimostrazioni", "Dimostrazioni e confronti, più le pagine rosse e gialle"] : ["palestra", "Palestra: 6 esercizi a sorpresa, più le domande sbagliate nella simulazione"]; });
    return { c: c, days: out };
  }
  function planner() {
    var root = document.getElementById("piano-app"); if (!root) return; root.innerHTML = "";
    var P = plan(), c = P.c, N = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"], today = iso(day0());
    root.appendChild(el("div", { class: "plan-ctl" }, [el("span", { text: "Studio il:" })].concat([1, 2, 3, 4, 5, 6, 0].map(function (w) { var on = c.wd.indexOf(w) >= 0; return el("button", { type: "button", class: "chip" + (on ? " is-active" : ""), "aria-pressed": on ? "true" : "false", text: N[w], onclick: function () { var x = on ? c.wd.filter(function (y) { return y !== w; }) : c.wd.concat(w); if (!x.length) return; c.wd = x; set("plan", c); planner(); } }); }), [btn("Ricalcola da oggi", function () { c.from = today; c.pages = PAGES.filter(function (p) { return level(p.n) === 0; }).map(function (p) { return p.n; }); set("plan", c); planner(); })])));
    if (!get("plan")) set("plan", c);
    var dn = PAGES.filter(function (p) { return level(p.n) > 0; }).length; root.appendChild(bar(dn, 28, pl(dn, "pagina studiata", "pagine studiate") + " su 28"));
    if (!P.days.length) { root.appendChild(el("p", { text: "Non restano giorni di studio prima di questo appello." })); return; }
    var wk = null, box; P.days.forEach(function (o) {
      var m = addDays(o.d, -((o.d.getDay() + 6) % 7)), k = iso(m); if (k !== wk) { wk = k; root.appendChild(el("h3", { class: "plan-week", text: "Settimana del " + m.toLocaleDateString("it-IT", { day: "numeric", month: "long" }) })); box = el("div", { class: "plan" }); root.appendChild(box); }
      if (!o.p.length && !o.r) o.free = true;
      var late = iso(o.d) < today && o.p.some(function (n) { return !level(n); });
      box.appendChild(el("div", { class: "plan-day" + (iso(o.d) === today ? " today" : "") + (o.r ? " rev" : "") + (late ? " late" : "") }, [el("div", { class: "plan-date", text: fmt(o.d) }), el("div", { class: "plan-what" }, o.r ? [el("a", { href: ROOT + "esame/" + o.x[0] + "/", text: o.x[1] })] : o.free ? ["Recupero: flashcard, palestra, pagine rosse"] : o.p.map(function (n) { return el("div", {}, [el("span", { class: "dot " + LV[level(n)].c, title: LV[level(n)].t }), plink(n)]); }))]));
    });
  }
  function bar(a, b, t) { return el("div", { class: "study-progress" }, [el("div", { class: "sp-bar" }, [el("div", { class: "sp-fill", style: "width:" + Math.round(a / b * 100) + "%" })]), el("div", { class: "sp-text", text: t })]); }

  /* ---------- home: oggi ---------- */
  function today() {
    var root = document.getElementById("oggi-app"); if (!root) return; root.innerHTML = "";
    var P = plan(), t = iso(day0()), next = PAGES.filter(function (p) { return !level(p.n); })[0], planned = []; P.days.forEach(function (o) { if (iso(o.d) <= t) o.p.forEach(function (n) { if (!level(n)) planned.push(n); }); });
    var rv = dueReview(), fd = fcDue().length, dn = PAGES.filter(function (p) { return level(p.n) > 0; }).length, er = Object.keys(qErr()).length, sk = streak();
    var show = planned.length ? planned.slice(0, 3) : next ? [next.n] : [];
    root.appendChild(el("h2", { text: "Oggi" }));
    root.appendChild(el("div", { class: "oggi" }, [
      el("div", { class: "oggi-main" }, [el("strong", { text: show.length ? "Da studiare" : "Teoria finita: è il momento delle simulazioni" })].concat(show.map(function (n) { return el("div", {}, [plink(n)]); }), planned.length > 3 ? [el("small", { text: "e altre " + (planned.length - 3) + " in arretrato: ricalcola il piano" })] : [], [el("a", { class: "md-button md-button--primary", href: show.length ? pg(show[0]).u : ROOT + "esame/simulazione/", text: show.length ? "Apri la pagina " + show[0] : "Fai una simulazione" })])),
      el("div", {}, [el("strong", { text: "Da ripassare" }), el("div", {}, [el("a", { href: ROOT + "esame/flashcard/", text: fd ? pl(fd, "flashcard in scadenza", "flashcard in scadenza") : "Flashcard: 15 nuove pronte" })]), er ? el("div", {}, [el("a", { href: ROOT + "esame/quiz/", text: pl(er, "errore nei quiz", "errori nei quiz") })]) : null].concat(rv.slice(0, 3).map(function (n) { return el("div", {}, [el("span", { class: "dot " + LV[level(n)].c }), plink(n)]); }))),
    ]));
    root.appendChild(bar(dn, 28, pl(dn, "pagina studiata", "pagine studiate") + " su 28" + (sk > 1 ? " · " + sk + " giorni di fila" : "")));
    document.querySelectorAll(".md-content .grid a[href]").forEach(function (a) { var p = PAGES.filter(function (x) { return a.href.split("#")[0] === x.u; })[0]; if (p) { var o = a.parentNode.querySelector(".dot"); if (o) o.remove(); a.parentNode.classList.add("has-dot"); a.parentNode.insertBefore(el("span", { class: "dot " + LV[level(p.n)].c, title: LV[level(p.n)].t }), a.parentNode.firstChild); } });
  }

  /* ---------- in cima e in fondo alle pagine di teoria ---------- */
  function pageTools() {
    var m = document.querySelector(".page-meta");
    if (m) { m.appendChild(el("span", { text: "circa " + m.dataset.min + " minuti di studio" })); m.appendChild(el("span", { class: "dot " + LV[level(+m.dataset.page)].c })); m.appendChild(el("span", { text: LV[level(+m.dataset.page)].t })); }
    var box = document.querySelector(".page-tools"); if (!box) return; var n = +box.dataset.page, area = el("div", { class: "quiz-area" }), qs = QUIZ_DATA.filter(function (q) { return q.p === n; }), ex = ESERCIZI.list.filter(function (g) { return g.p === n; }), lv = el("div", { class: "lv" });
    function go() { runQuiz(area, shuffle(qs), go); }
    function lvl() { lv.innerHTML = ""; lv.appendChild(el("strong", { text: "Com'è andata?" })); [1, 2, 3].forEach(function (s) { lv.appendChild(el("button", { type: "button", class: "chip " + LV[s].c + (level(n) === s ? " is-active" : ""), "aria-pressed": level(n) === s ? "true" : "false", text: LV[s].t, onclick: function () { setLevel(n, level(n) === s ? 0 : s); lvl(); } })); }); if (level(n)) lv.appendChild(el("span", { class: "lv-next", text: "la rivedi tra " + LV[level(n)].d + " giorni" })); }
    box.appendChild(el("div", { class: "fc-buttons" }, [btn("Mini quiz: " + qs.length + " domande", go, "md-button--primary"), el("a", { class: "md-button", href: ROOT + "esame/flashcard/?p=" + n, text: "Flashcard della pagina" })]));
    if (ex.length) box.appendChild(el("p", {}, ["Esercizi con numeri nuovi: "].concat(ex.reduce(function (a, g, i) { return a.concat(i ? [" · "] : [], [el("a", { href: ROOT + "esame/palestra/#" + g.id, text: g.t })]); }, []))));
    box.appendChild(area); box.appendChild(lv); lvl();
  }
  function openAll() {
    var ds = document.querySelectorAll(".md-content details"), h = document.querySelector(".md-content h1"); if (ds.length < 3 || !h) return;
    var b = el("button", { type: "button", class: "open-all", text: "Apri tutto", onclick: function () { var o = b.textContent === "Apri tutto"; ds.forEach(function (d) { d.open = o; }); b.textContent = o ? "Chiudi tutto" : "Apri tutto"; } }); h.insertAdjacentElement("afterend", b);
  }
  window.addEventListener("beforeprint", function () { document.querySelectorAll(".md-content details").forEach(function (d) { d.open = true; }); });

  /* ---------- progressi ---------- */
  function progressi() {
    var root = document.getElementById("progressi-app"); if (!root) return; root.innerHTML = "";
    var qs = get("quiz-stat", {}), fs = fcState(), gy = get("gym", {}), dn = PAGES.filter(function (p) { return level(p.n) > 0; }).length; root.appendChild(bar(dn, 28, pl(dn, "pagina studiata", "pagine studiate") + " su 28"));
    root.appendChild(el("div", { class: "gym-scroll", html: "<table><thead><tr><th>Pagina</th><th>Livello</th><th>Quiz</th><th>Flashcard imparate</th><th>Esercizi riusciti</th></tr></thead><tbody>" + PAGES.map(function (p) { var q = qs[p.n], c = FLASHCARDS.filter(function (x) { return x.p === p.n; }), k = c.filter(function (x) { return fs[x.f] && fs[x.f].b >= 3; }).length, g = ESERCIZI.list.filter(function (x) { return x.p === p.n; }), a = 0, b = 0; g.forEach(function (x) { var y = gy[x.id]; if (y) { a += y[0]; b += y[1]; } }); return '<tr><td><a href="' + p.u + '">' + p.n + " · " + p.t + '</a></td><td><span class="dot ' + LV[level(p.n)].c + '"></span>' + LV[level(p.n)].t + "</td><td>" + (q ? Math.round(q[0] / q[1] * 100) + "%" : "–") + "</td><td>" + k + " / " + c.length + "</td><td>" + (g.length ? (b ? a + " / " + b : "–") : "") + "</td></tr>"; }).join("") + "</tbody></table>" }));
    var file = el("input", { type: "file", accept: "application/json,.json", hidden: "hidden", onchange: function (e) { var r = new FileReader(); r.onload = function () { try { var j = JSON.parse(r.result), ok = 0; Object.keys(j).forEach(function (k) { if (k.indexOf("dssa:") === 0) { localStorage.setItem(k, j[k]); ok++; } }); if (!ok) throw 0; msg.textContent = "Progressi importati."; progressi(); } catch (x) { msg.textContent = "Questo file non contiene progressi del sito."; } }; r.readAsText(e.target.files[0]); } }), msg = el("p", { role: "status" });
    root.appendChild(el("div", { class: "fc-buttons" }, [btn("Esporta", function () { var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf("dssa:") === 0) o[k] = localStorage.getItem(k); } el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" })), download: "progressi-dss-" + iso(new Date()) + ".json" }).click(); }, "md-button--primary"), btn("Importa", function () { file.click(); }), btn("Azzera tutto", function () { if (confirm("Cancello tutti i progressi salvati in questo browser?")) { Object.keys(localStorage).filter(function (k) { return k.indexOf("dssa:") === 0; }).forEach(function (k) { localStorage.removeItem(k); }); progressi(); } }), file])); root.appendChild(msg);
  }

  /* formule in linea più larghe dello schermo: scorrono da sole, non la pagina */
  function wideMath() { document.querySelectorAll('.md-content mjx-container:not([display="true"])').forEach(function (m) { if (m.closest("table")) return; m.classList.remove("largo"); if (m.offsetParent && m.getBoundingClientRect().width > m.offsetParent.clientWidth - 30 || m.getBoundingClientRect().right > document.documentElement.clientWidth) m.classList.add("largo"); }); }
  window.addEventListener("load", function () { if (window.MathJax && MathJax.startup) MathJax.startup.promise.then(wideMath); document.querySelectorAll(".md-content details").forEach(function (d) { d.addEventListener("toggle", wideMath); }); });

  function init() {
    [countdown, checklists, flashcards, quiz, palestra, simulazione, planner, today, openAll, pageTools, progressi].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register(ROOT + "sw.js").catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
