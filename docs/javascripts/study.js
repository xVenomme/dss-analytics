/* Strumenti di studio: countdown, checklist persistenti, quiz, flashcard. */
(function () {
  "use strict";

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") e.className = attrs[k];
        else if (k === "html") e.innerHTML = attrs[k];
        else if (k === "text") e.textContent = attrs[k];
        else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
        else e.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }

  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function typeset(node) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([node]).catch(function () {});
    }
  }

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem("dssa:" + key));
      localStorage.setItem("dssa:" + key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  /* ---------- Countdown ---------- */
  /* Date d'esame tra cui scegliere (la scelta resta salvata nel browser). */
  var EXAM_DATES = [
    { id: "intermedia", short: "Prova intermedia · 14/12", date: "2026-12-14T18:00:00+01:00",
      label: "Prova intermedia · lun 14/12/2026 ore 18 · aula N11" },
    { id: "feb10", short: "Esame · 10/2", date: "2027-02-10T00:00:00+01:00",
      label: "Esame · mer 10/2/2027 (orario e aula da confermare)" },
    { id: "feb24", short: "Esame · 24/2", date: "2027-02-24T00:00:00+01:00",
      label: "Esame · mer 24/2/2027 (orario e aula da confermare)" }
  ];

  function defaultExam() {
    var saved = store("countdown");
    var found = EXAM_DATES.filter(function (x) { return x.id === saved; })[0];
    if (found) return found;
    var now = new Date();
    return EXAM_DATES.filter(function (x) { return new Date(x.date) > now; })[0] || EXAM_DATES[EXAM_DATES.length - 1];
  }

  function renderCountdown(box, target, label) {
    var out = box.querySelector(".cd-out") || box;
    var diff = target - new Date();
    if (diff <= 0) {
      out.innerHTML = '<span class="cd-label">' + label + "</span><span>È oggi o è già passata.</span>";
      return;
    }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    out.innerHTML =
      '<span class="cd-label">' + label + "</span>" +
      '<span class="cd-num">' + d + '</span><span class="cd-unit">giorni</span>' +
      '<span class="cd-num">' + h + '</span><span class="cd-unit">ore</span>' +
      '<span class="cd-num">' + m + '</span><span class="cd-unit">minuti</span>';
  }

  function initCountdowns() {
    /* countdown fisso: data-date + data-label */
    document.querySelectorAll(".countdown[data-date]").forEach(function (box) {
      var target = new Date(box.getAttribute("data-date"));
      var label = box.getAttribute("data-label") || "";
      renderCountdown(box, target, label);
      setInterval(function () { renderCountdown(box, target, label); }, 30000);
    });

    /* countdown a scelta: data-picker */
    var pickers = document.querySelectorAll(".countdown[data-picker]");
    if (!pickers.length) return;
    var current = defaultExam();
    function refreshAll() {
      pickers.forEach(function (box) {
        box.querySelectorAll(".cd-choice").forEach(function (b) {
          var on = b.getAttribute("data-id") === current.id;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderCountdown(box, new Date(current.date), current.label);
      });
    }
    pickers.forEach(function (box) {
      box.innerHTML = "";
      var choices = el("div", { class: "cd-choices", role: "group", "aria-label": "Scegli la data d'esame" });
      EXAM_DATES.forEach(function (x) {
        choices.appendChild(el("button", {
          type: "button", class: "cd-choice", "data-id": x.id, text: x.short,
          onclick: function () { current = x; store("countdown", x.id); refreshAll(); }
        }));
      });
      box.appendChild(choices);
      box.appendChild(el("div", { class: "cd-out" }));
    });
    refreshAll();
    setInterval(refreshAll, 30000);
  }

  /* ---------- Checklist persistenti ---------- */
  function initChecklists() {
    var page = location.pathname;
    document.querySelectorAll(".task-list-item input[type=checkbox]").forEach(function (cb, i) {
      var key = "check:" + page + ":" + i;
      cb.disabled = false;
      var saved = store(key);
      if (saved !== null) cb.checked = saved;
      cb.addEventListener("change", function () { store(key, cb.checked); updateProgress(); });
    });
    updateProgress();
  }

  function updateProgress() {
    var bar = document.querySelector(".study-progress");
    if (!bar) return;
    var all = document.querySelectorAll(".task-list-item input[type=checkbox]");
    var done = Array.prototype.filter.call(all, function (c) { return c.checked; }).length;
    var pct = all.length ? Math.round((done / all.length) * 100) : 0;
    bar.innerHTML = '<div class="sp-bar"><div class="sp-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="sp-text">' + done + " / " + all.length + " completati (" + pct + "%)</div>";
  }

  /* ---------- Quiz ---------- */
  function initQuiz() {
    var root = document.getElementById("quiz-app");
    if (!root || !window.QUIZ_DATA) return;
    var data = window.QUIZ_DATA;
    var topics = [];
    data.forEach(function (q) { if (topics.indexOf(q.t) < 0) topics.push(q.t); });

    var select = el("select", { class: "md-input quiz-select" }, [el("option", { value: "", text: "Tutti gli argomenti (" + data.length + " domande)" })]
      .concat(topics.map(function (t) {
        var n = data.filter(function (q) { return q.t === t; }).length;
        return el("option", { value: t, text: t + " (" + n + ")" });
      })));
    var nSel = el("select", { class: "md-input quiz-select" }, [10, 20, 40, 1000].map(function (n) {
      return el("option", { value: n, text: n === 1000 ? "tutte" : n + " domande" });
    }));
    var startBtn = el("button", { class: "md-button md-button--primary", text: "Inizia il quiz" });
    var area = el("div", { class: "quiz-area" });
    root.appendChild(el("div", { class: "quiz-controls" }, [select, nSel, startBtn]));
    root.appendChild(area);

    startBtn.addEventListener("click", function () {
      var pool = data.filter(function (q) { return !select.value || q.t === select.value; });
      pool = shuffle(pool).slice(0, parseInt(nSel.value, 10));
      run(pool);
    });

    function run(pool) {
      var idx = 0, score = 0, wrong = [];
      area.innerHTML = "";
      show();
      function show() {
        area.innerHTML = "";
        if (idx >= pool.length) return finish();
        var q = pool[idx];
        var order = shuffle(q.o.map(function (_, i) { return i; }));
        var answered = false;
        var head = el("div", { class: "quiz-head", text: "Domanda " + (idx + 1) + " di " + pool.length + " · " + q.t + " · punteggio " + score });
        var qtext = el("div", { class: "quiz-q", html: q.q });
        var opts = el("div", { class: "quiz-opts" });
        var expl = el("div", { class: "quiz-expl" });
        var next = el("button", { class: "md-button md-button--primary quiz-next", text: idx + 1 < pool.length ? "Prossima →" : "Vedi risultato" });
        next.style.display = "none";
        order.forEach(function (i) {
          var b = el("button", { class: "quiz-opt", html: q.o[i] });
          b.addEventListener("click", function () {
            if (answered) return;
            answered = true;
            if (i === q.a) { score++; b.classList.add("ok"); }
            else {
              b.classList.add("ko");
              wrong.push(q);
              opts.querySelectorAll(".quiz-opt")[order.indexOf(q.a)].classList.add("ok");
            }
            expl.innerHTML = (i === q.a ? "<strong>Corretto.</strong> " : "<strong>Sbagliato.</strong> ") + (q.e || "");
            expl.style.display = "block";
            next.style.display = "inline-block";
            typeset(expl);
          });
          opts.appendChild(b);
        });
        next.addEventListener("click", function () { idx++; show(); });
        area.appendChild(head); area.appendChild(qtext); area.appendChild(opts);
        area.appendChild(expl); area.appendChild(next);
        typeset(area);
      }
      function finish() {
        var pct = Math.round((score / pool.length) * 100);
        area.appendChild(el("div", { class: "quiz-result", html: "<h3>Risultato: " + score + " / " + pool.length + " (" + pct + "%)</h3>" }));
        if (wrong.length) {
          var list = el("div", { class: "quiz-review" }, [el("h4", { text: "Da ripassare" })]);
          wrong.forEach(function (q) {
            list.appendChild(el("div", { class: "quiz-review-item", html: "<p><strong>" + q.q + "</strong></p><p>Risposta: " + q.o[q.a] + "</p><p class='quiz-review-e'>" + (q.e || "") + "</p>" }));
          });
          area.appendChild(list);
        }
        area.appendChild(el("button", { class: "md-button md-button--primary", text: "Ricomincia", onclick: function () { run(shuffle(pool)); } }));
        var best = store("quiz-best") || {};
        var k = (select.value || "tutti");
        if (!best[k] || pct > best[k]) { best[k] = pct; store("quiz-best", best); }
        typeset(area);
      }
    }
  }

  /* ---------- Flashcard ---------- */
  function initFlashcards() {
    var root = document.getElementById("flashcard-app");
    if (!root || !window.FLASHCARDS) return;
    var data = window.FLASHCARDS;
    var topics = [];
    data.forEach(function (c) { if (topics.indexOf(c.t) < 0) topics.push(c.t); });
    var known = store("fc-known") || {};

    var select = el("select", { class: "md-input quiz-select" }, [el("option", { value: "", text: "Tutti gli argomenti (" + data.length + ")" })]
      .concat(topics.map(function (t) { return el("option", { value: t, text: t }); })));
    var onlyUnknown = el("input", { type: "checkbox", id: "fc-unknown" });
    var lbl = el("label", { for: "fc-unknown", class: "fc-lbl" }, [onlyUnknown, " solo quelle che non so ancora"]);
    var card = el("div", { class: "fc-card", tabindex: "0" });
    var info = el("div", { class: "fc-info" });
    var prev = el("button", { class: "md-button", text: "← Indietro" });
    var flip = el("button", { class: "md-button md-button--primary", text: "Gira (spazio)" });
    var nextB = el("button", { class: "md-button", text: "Avanti →" });
    var know = el("button", { class: "md-button fc-know", text: "La so ✓" });
    var shuf = el("button", { class: "md-button", text: "Mescola" });
    root.appendChild(el("div", { class: "quiz-controls" }, [select, lbl]));
    root.appendChild(card);
    root.appendChild(info);
    root.appendChild(el("div", { class: "fc-buttons" }, [prev, flip, nextB, know, shuf]));

    var deck = [], i = 0, back = false;
    function build() {
      deck = data.filter(function (c) {
        return (!select.value || c.t === select.value) && (!onlyUnknown.checked || !known[c.f]);
      });
      i = 0; back = false; render();
    }
    function render() {
      if (!deck.length) { card.innerHTML = "<p>Nessuna carta: le sai tutte!</p>"; info.textContent = ""; return; }
      var c = deck[i];
      card.className = "fc-card" + (back ? " fc-back" : "");
      card.innerHTML = '<div class="fc-topic">' + c.t + "</div>" + (back ? c.b : '<div class="fc-front">' + c.f + "</div>");
      var nk = data.filter(function (x) { return known[x.f]; }).length;
      info.textContent = "Carta " + (i + 1) + " di " + deck.length + " · sai già " + nk + " carte su " + data.length + (known[c.f] ? " · ✓ segnata come nota" : "");
      know.textContent = known[c.f] ? "Non la so più ✗" : "La so ✓";
      typeset(card);
    }
    flip.addEventListener("click", function () { back = !back; render(); });
    card.addEventListener("click", function () { back = !back; render(); });
    nextB.addEventListener("click", function () { if (deck.length) { i = (i + 1) % deck.length; back = false; render(); } });
    prev.addEventListener("click", function () { if (deck.length) { i = (i - 1 + deck.length) % deck.length; back = false; render(); } });
    know.addEventListener("click", function () {
      if (!deck.length) return;
      var c = deck[i];
      if (known[c.f]) delete known[c.f]; else known[c.f] = 1;
      store("fc-known", known);
      render();
    });
    shuf.addEventListener("click", function () { deck = shuffle(deck); i = 0; back = false; render(); });
    select.addEventListener("change", build);
    onlyUnknown.addEventListener("change", build);
    document.addEventListener("keydown", function (e) {
      if (!document.getElementById("flashcard-app")) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
      if (e.code === "Space") { e.preventDefault(); back = !back; render(); }
      if (e.code === "ArrowRight") nextB.click();
      if (e.code === "ArrowLeft") prev.click();
    });
    build();
  }

  function init() {
    initCountdowns();
    initChecklists();
    initQuiz();
    initFlashcards();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
