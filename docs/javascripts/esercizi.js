/* Palestra: generatori di esercizi. Ogni gen(R) restituisce {q, f, sol}: testo, campi da compilare, svolgimento (HTML).
   Campi: {l: etichetta, a: risposta, k: "num" | "sel" | "seq", o: opzioni, tol: tolleranza}. Funziona anche in Node (test). */
(function (G) {
  "use strict";
  var AB = "ABCDEFGH";
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function shuf(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(n) { return Array.from({ length: n }, function (_, i) { return i; }); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function mx(a) { return Math.max.apply(null, a); }
  function mn(a) { return Math.min.apply(null, a); }
  function rd(x, d) { var k = Math.pow(10, d === undefined ? 2 : d); return Math.round((x + 1e-10) * k) / k; }
  function n(x, d) { return String(rd(x, d)).replace(".", ",").replace("-", "−"); }
  function tab(h, rows) { return "<table><thead><tr>" + h.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
  function ol(a) { return "<ol>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>"; }
  function ul(a) { return "<ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  function perms(a) { if (a.length < 2) return [a]; var o = []; a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { o.push([x].concat(p)); }); }); return o; }
  function uniq(a) { return a.filter(function (x) { return x === a[0]; }).length; }
  function argbest(a, max) { var b = max ? mx(a) : mn(a), i = []; a.forEach(function (x, k) { if (Math.abs(x - b) < 1e-9) i.push(k); }); return i; }
  function num(l, a, tol) { return { l: l, a: a, k: "num", tol: tol === undefined ? 0.011 : tol }; }
  function sel(l, a, o) { return { l: l, a: a, k: "sel", o: o }; }
  function seq(l, a, ph) { return { l: l, a: a, k: "seq", ph: ph }; }
  function again(R, f) { for (var i = 0; i < 5000; i++) { var r = f(R); if (r) return r; } throw new Error("nessuna istanza"); }

  /* ---------- istanze TSP ---------- */
  function tspInst(R, N) {
    var P = [], tries = 0;
    while (P.length < N && tries++ < 5000) { var p = [ri(R, 1, 19), ri(R, 1, 13)]; if (P.every(function (q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) > 3.2; })) P.push(p); }
    if (P.length < N) return tspInst(R, N);
    var D = P.map(function (a) { return P.map(function (b) { return Math.round(Math.hypot(a[0] - b[0], a[1] - b[1])); }); });
    /* arrotondando può saltare la disuguaglianza triangolare: la ripristino con i cammini minimi */
    for (var k = 0; k < N; k++) for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if (i !== j) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]);
    return { P: P, D: D, n: N };
  }
  function len(D, t) { return sum(t.map(function (x, i) { return D[x][t[(i + 1) % t.length]]; })); }
  function nm(t) { return t.map(function (i) { return AB[i]; }).join("–"); }
  function mat(D) { var N = D.length; return tab([""].concat(AB.slice(0, N).split("")), D.map(function (r, i) { return ["<b>" + AB[i] + "</b>"].concat(r.map(function (x, j) { return i === j ? "–" : x; })); })); }
  function map(I, edges, cls) {
    var X = function (p) { return 18 + p[0] * 14; }, Y = function (p) { return 200 - p[1] * 13; };
    return '<figure class="fig fig-map"><svg viewBox="0 0 310 210" style="max-width:310px" role="img" aria-label="mappa">' + (edges || []).map(function (e) { var a = I.P[e[0]], b = I.P[e[1]]; return '<line x1="' + X(a) + '" y1="' + Y(a) + '" x2="' + X(b) + '" y2="' + Y(b) + '" class="' + (e[2] || cls || "p") + '"/>'; }).join("") +
      I.P.map(function (p, i) { return '<circle cx="' + X(p) + '" cy="' + Y(p) + '" r="11" class="n"/><text x="' + X(p) + '" y="' + (Y(p) + 4) + '" class="t" text-anchor="middle">' + AB[i] + "</text>"; }).join("") + "</svg></figure>";
  }
  function te(t) { return t.map(function (x, i) { return [x, t[(i + 1) % t.length]]; }); }
  function optTour(D) { var b = null; perms(range(D.length).slice(1)).forEach(function (p) { var t = [0].concat(p), l = len(D, t); if (!b || l < b.l) b = { l: l, t: t }; }); return b; }
  function two(t) { var o = [], N = t.length; for (var i = 0; i < N - 1; i++) for (var j = i + 2; j < N; j++) { if (i === 0 && j === N - 1) continue; o.push({ t: t.slice(0, i + 1).concat(t.slice(i + 1, j + 1).reverse(), t.slice(j + 1)), del: [[t[i], t[i + 1]], [t[j], t[(j + 1) % N]]], add: [[t[i], t[j]], [t[i + 1], t[(j + 1) % N]]] }); } return o; }
  function ek(e) { return e.slice().sort().map(function (x) { return AB[x]; }).join(""); }

  var X = [];
  function add(id, p, t, g) { X.push({ id: id, p: p, t: t, gen: g }); }

  /* ---------- 4 · economie di scala ---------- */
  add("economie-scala", 4, "Economie di scala: trova le Kᵢ", function (R) {
    var c1 = ri(R, 6, 10), c2 = c1 - ri(R, 1, 3), c3 = c2 - ri(R, 1, 2), N1 = ri(R, 1, 4) * 10, N2 = N1 + ri(R, 2, 6) * 10, N3 = N2 + 60, K1 = ri(R, 2, 20);
    var K2 = K1 + (c1 - c2) * N1, K3 = K2 + (c2 - c3) * N2, x = ri(R, N1 + 1, N3 - 1), i = x <= N2 ? 2 : 3, cost = i === 2 ? K2 + c2 * x : K3 + c3 * x;
    return { q: "<p>Produrre costa " + K1 + " € fissi più " + c1 + " €/pezzo fino a " + N1 + " pezzi, " + c2 + " €/pezzo tra " + N1 + " e " + N2 + ", " + c3 + " €/pezzo tra " + N2 + " e " + N3 + " (i prezzi ridotti valgono solo per i pezzi oltre la soglia). Trova le intercette del modello e il costo di " + x + " pezzi.</p>",
      f: [num("K₂", K2), num("K₃", K3), num("Costo di " + x + " pezzi", cost)],
      sol: ol(["Le intercette si ricavano dalla <b>continuità</b> nelle soglie: Kᵢ = Kᵢ₋₁ + (cᵢ₋₁ − cᵢ)·Nᵢ₋₁.", "K₂ = " + K1 + " + (" + c1 + " − " + c2 + ")·" + N1 + " = <b>" + K2 + "</b>", "K₃ = " + K2 + " + (" + c2 + " − " + c3 + ")·" + N2 + " = <b>" + K3 + "</b>", x + " pezzi cadono nel tratto " + i + ": " + (i === 2 ? K2 + " + " + c2 : K3 + " + " + c3) + "·" + x + " = <b>" + cost + "</b>"]) +
        "<p>Modello: min " + K1 + "y₁ + " + K2 + "y₂ + " + K3 + "y₃ + " + c1 + "x₁ + " + c2 + "x₂ + " + c3 + "x₃, con x₁ ≤ " + N1 + "y₁, x₂ ≤ " + N2 + "y₂, x₃ ≤ " + N3 + "y₃, y₁ + y₂ + y₃ ≤ 1, y binarie.</p>" };
  });

  /* ---------- 7 · posti letto ---------- */
  add("posti-letto", 7, "Posti letto e tasso di occupazione", function (R) {
    return again(R, function () {
      var p = ri(R, 20, 90) * 10, g = ri(R, 2, 7), d = p * g, L = Math.ceil(d / 365), last = (d - (L - 1) * 365) / 365 * 100; if (L < 2 || last > 99) return null;
      var cut = Math.floor((L - 1) * 365 / g);
      return { q: "<p>Un percorso di cura prevede " + p + " pazienti l'anno, con degenza media di " + g + " giorni. Letti disponibili 365 giorni l'anno.</p>",
        f: [num("Letti necessari", L, 0), num("Tasso di occupazione medio (%)", d / (L * 365) * 100, .11), num("Occupazione dell'ultimo letto (%)", last, .11), num("Pazienti massimi togliendo un letto", cut, 0)],
        sol: ol(["Giorni di degenza: " + p + "·" + g + " = " + d + ".", "Letti: ⌈" + d + "/365⌉ = ⌈" + n(d / 365) + "⌉ = <b>" + L + "</b> (sempre per eccesso).", "Occupazione: " + d + "/(" + L + "·365) = <b>" + n(d / (L * 365) * 100) + "%</b>.", "I primi " + (L - 1) + " letti pieni coprono " + (L - 1) * 365 + " giorni; all'ultimo ne restano " + (d - (L - 1) * 365) + " su 365: <b>" + n(last) + "%</b>.", "Con " + (L - 1) + " letti: ⌊" + (L - 1) + "·365/" + g + "⌋ = <b>" + cut + "</b> pazienti. È il what-if: conviene togliere il letto se quei " + (p - cut) + " pazienti si possono spostare."]) };
    });
  });

  /* ---------- 10 · flow shop senza buffer ---------- */
  add("flow-shop", 10, "Flow shop senza buffer come TSP", function (R) {
    return again(R, function () {
      var a = range(3).map(function () { return ri(R, 2, 9); }), b = range(3).map(function () { return ri(R, 2, 9); });
      var c = function (i, j) { return Math.max(0, b[i] - a[j]); }, mk = function (o) { return a[o[0]] + c(o[0], o[1]) + a[o[1]] + c(o[1], o[2]) + a[o[2]] + b[o[2]]; };
      var P = perms([0, 1, 2]), v = P.map(mk), best = argbest(v); if (best.length > 1) return null;
      return { q: "<p>Tre lavori passano prima su A (tempo aᵢ) e poi su B (tempo bᵢ), <b>senza buffer</b> tra le due stazioni. Trova la sequenza di makespan minimo.</p>" + tab(["lavoro", "aᵢ", "bᵢ"], range(3).map(function (i) { return [i + 1, a[i], b[i]]; })),
        f: [num("c₁₂", c(0, 1), 0), num("c₂₁", c(1, 0), 0), num("Makespan minimo", v[best[0]], 0), seq("Sequenza ottima", P[best[0]].map(function (x) { return x + 1; }).join("-"), "es. 2-1-3")],
        sol: "<p>Ritardi c<sub>ij</sub> = max{0, bᵢ − aⱼ}:</p>" + tab(["da \\ a", "1", "2", "3"], range(3).map(function (i) { return [i + 1].concat(range(3).map(function (j) { return i === j ? "–" : c(i, j); })); })) + "<p>Makespan = Σaᵢ + ritardi + b dell'ultimo (Σaᵢ = " + sum(a) + "):</p>" + tab(["sequenza", "ritardi", "b ultimo", "makespan"], P.map(function (o, k) { return [o.map(function (x) { return x + 1; }).join("–"), c(o[0], o[1]) + " + " + c(o[1], o[2]), b[o[2]], (k === best[0] ? "<b>" + v[k] + "</b>" : v[k])]; })) };
    });
  });

  /* ---------- 12 · zaino ---------- */
  add("zaino", 12, "Zaino: le tre greedy e l'ottimo", function (R) {
    return again(R, function () {
      var N = 5, w = range(N).map(function () { return ri(R, 1, 9); }), p = range(N).map(function (i) { return ri(R, 2, 12) + w[i]; }), B = Math.round(sum(w) * .5), I = range(N);
      if (mx(w) > B) return null;
      var r = p.map(function (x, i) { return x / w[i]; }); if (new Set(r.map(function (x) { return rd(x, 4); })).size < N || new Set(p).size < N) return null;
      function gr(o) { var c = B, z = 0, S = [], L = []; o.forEach(function (i) { var ok = w[i] <= c; L.push(AB[i] + " (" + w[i] + " kg): " + (ok ? "entra, residuo " + (c - w[i]) : "non entra")); if (ok) { c -= w[i]; z += p[i]; S.push(AB[i]); } }); return { z: z, S: S, L: L }; }
      var o1 = I.slice().sort(function (a, b) { return p[b] - p[a]; }), o2 = I.slice().sort(function (a, b) { return r[b] - r[a]; }), g1 = gr(o1), g2 = gr(o2), g3 = Math.max(g2.z, mx(p)), best = 0, bs = "";
      for (var m = 0; m < 1 << N; m++) { var W = 0, z = 0, s = ""; I.forEach(function (i) { if (m >> i & 1) { W += w[i]; z += p[i]; s += AB[i]; } }); if (W <= B && z > best) { best = z; bs = s; } }
      if (g1.z === best && g2.z === best) return null;
      return { q: "<p>Zaino di capacità <b>" + B + "</b>. La greedy scorre tutti gli oggetti nell'ordine e prende quelli che entrano.</p>" + tab(["oggetto"].concat(I.map(function (i) { return AB[i]; })), [["profitto"].concat(p), ["peso"].concat(w)]),
        f: [num("Greedy per profitto", g1.z, 0), num("Greedy per densità", g2.z, 0), num("Greedy 3 (densità + oggetto migliore)", g3, 0), num("Ottimo", best, 0)],
        sol: "<p><b>Per profitto</b>, ordine " + o1.map(function (i) { return AB[i]; }).join(", ") + ":</p>" + ul(g1.L) + "<p>Valore <b>" + g1.z + "</b>.</p><p><b>Per densità</b> p/w: " + o2.map(function (i) { return AB[i] + " " + n(r[i]); }).join(", ") + ":</p>" + ul(g2.L) + "<p>Valore <b>" + g2.z + "</b>.</p><p><b>Greedy 3</b>: max{" + g2.z + ", " + mx(p) + "} = <b>" + g3 + "</b>.</p><p><b>Ottimo</b> (enumerazione): {" + bs.split("").join(", ") + "} = <b>" + best + "</b>. Garanzia rispettata: " + g3 + " ≥ " + n(best / 2) + ".</p>" };
    });
  });

  /* ---------- 12 · TSP costruttive ---------- */
  function nn(D) { var t = [0], L = [], N = D.length; while (t.length < N) { var u = t[t.length - 1], c = range(N).filter(function (x) { return t.indexOf(x) < 0; }), d = c.map(function (x) { return D[u][x]; }), b = argbest(d); if (b.length > 1) return null; L.push("Da " + AB[u] + " il più vicino è <b>" + AB[c[b[0]]] + "</b> (" + d[b[0]] + ")"); t.push(c[b[0]]); } L.push("Torno ad A (" + D[t[N - 1]][0] + ")"); return { t: t, L: L }; }
  function insertion(D, mode) {
    var N = D.length, t = [0], L = [], left = range(N).slice(1);
    while (left.length) {
      var ins = function (k) { var c = t.length === 1 ? [2 * D[0][k]] : t.map(function (x, i) { var y = t[(i + 1) % t.length]; return D[x][k] + D[k][y] - D[x][y]; }); return { c: mn(c), i: argbest(c) }; };
      var key = left.map(function (k) { return mode === "far" ? mn(t.map(function (x) { return D[x][k]; })) : ins(k).c; }), b = argbest(key, mode === "far"); if (b.length > 1) return null;
      var k = left[b[0]], s = ins(k); if (s.i.length > 1 && t.length > 2) return null; var i = s.i[0], x = t[i], y = t[(i + 1) % t.length];
      L.push((mode === "far" ? "Distanze minime dal ciclo: " + left.map(function (q, h) { return AB[q] + " " + key[h]; }).join(", ") + " → il più lontano è <b>" + AB[k] + "</b>. " : "Costi minimi di inserimento: " + left.map(function (q, h) { return AB[q] + " " + key[h]; }).join(", ") + " → scelgo <b>" + AB[k] + "</b>. ") + (t.length === 1 ? "Ciclo A–" + AB[k] + "–A" : "Tra " + AB[x] + " e " + AB[y] + ": " + D[x][k] + " + " + D[k][y] + " − " + D[x][y] + " = " + s.c));
      t.splice(i + 1, 0, k); left.splice(b[0], 1); L[L.length - 1] += " → lunghezza " + (t.length === 1 ? 0 : len(D, t));
    }
    return { t: t, L: L };
  }
  function tspEx(R, name, f, N) {
    return again(R, function () {
      var I = tspInst(R, N || 5), r = f(I.D); if (!r) return null; var o = optTour(I.D), l = len(I.D, r.t);
      return { q: "<p>Applica <b>" + name + "</b> partendo da A.</p>" + map(I) + mat(I.D), f: [num("Lunghezza del tour trovato", l, 0), num("Lunghezza ottima", o.l, 0), num("Errore relativo (%)", (l - o.l) / o.l * 100, .11)],
        sol: ol(r.L) + "<p>Tour <b>" + nm(r.t) + "–A</b>, lunghezza <b>" + l + "</b>.</p>" + map(I, te(r.t)) + "<p>Ottimo (enumerando i tour): " + nm(o.t) + "–A = <b>" + o.l + "</b>. Errore (" + l + " − " + o.l + ")/" + o.l + " = <b>" + n((l - o.l) / o.l * 100) + "%</b>.</p>" };
    });
  }
  add("nearest-neighbor", 12, "TSP: nearest neighbor", function (R) { return tspEx(R, "nearest neighbor", nn); });
  add("farthest-insertion", 12, "TSP: farthest insertion", function (R) { return tspEx(R, "farthest insertion", function (D) { return insertion(D, "far"); }); });
  add("cheapest-insertion", 12, "TSP: cheapest insertion", function (R) { return tspEx(R, "cheapest insertion", function (D) { return insertion(D, "cheap"); }); });
  add("savings", 12, "TSP: savings (Clarke-Wright)", function (R) {
    return again(R, function () {
      var I = tspInst(R, 5), D = I.D, S = []; for (var i = 1; i < 5; i++) for (var j = i + 1; j < 5; j++) S.push({ i: i, j: j, s: D[0][i] + D[0][j] - D[i][j] });
      S.sort(function (a, b) { return b.s - a.s; }); if (new Set(S.map(function (x) { return x.s; })).size < S.length) return null;
      var paths = [[1], [2], [3], [4]], L = [];
      S.forEach(function (e) { if (paths.length === 1) return; var A = paths.filter(function (p) { return p.indexOf(e.i) >= 0; })[0], B = paths.filter(function (p) { return p.indexOf(e.j) >= 0; })[0], h = "s<sub>" + AB[e.i] + AB[e.j] + "</sub> = " + e.s + ": "; if (A === B) { L.push(h + "già nello stesso ciclo, scarto"); return; } var en = function (p, x) { return p[0] === x || p[p.length - 1] === x; }; if (!en(A, e.i) || !en(B, e.j)) { L.push(h + "un nodo è interno, scarto"); return; } if (A[A.length - 1] !== e.i) A.reverse(); if (B[0] !== e.j) B.reverse(); paths = paths.filter(function (p) { return p !== A && p !== B; }); paths.push(A.concat(B)); L.push(h + "unisco → " + nm(A.concat(B))); });
      var t = [0].concat(paths[0]), l = len(D, t), o = optTour(D);
      return { q: "<p>Applica l'algoritmo dei <b>risparmi</b> con deposito A.</p>" + map(I) + mat(D), f: [num("Risparmio massimo", S[0].s, 0), seq("Coppia da unire per prima", AB[S[0].i] + AB[S[0].j], "es. BC"), num("Lunghezza del tour finale", l, 0)],
        sol: "<p>s<sub>ij</sub> = c<sub>Ai</sub> + c<sub>Aj</sub> − c<sub>ij</sub>, in ordine: " + S.map(function (e) { return AB[e.i] + AB[e.j] + " " + e.s; }).join(", ") + ".</p>" + ol(L) + "<p>Tour <b>" + nm(t) + "–A = " + l + "</b> (ottimo " + o.l + ").</p>" + map(I, te(t)) };
    });
  });
  add("christofides", 12, "TSP: doppio albero e Christofides", function (R) {
    return again(R, function () {
      var I = tspInst(R, 6), D = I.D, inT = [0], E = [], L = [];
      while (inT.length < 6) { var c = []; inT.forEach(function (u) { range(6).forEach(function (v) { if (inT.indexOf(v) < 0) c.push([u, v]); }); }); var b = argbest(c.map(function (e) { return D[e[0]][e[1]]; })); if (b.length > 1) return null; var e = c[b[0]]; E.push(e); inT.push(e[1]); L.push(AB[e[0]] + "–" + AB[e[1]] + " (" + D[e[0]][e[1]] + ")"); }
      var W = sum(E.map(function (e) { return D[e[0]][e[1]]; })), adj = range(6).map(function (u) { return E.filter(function (e) { return e[0] === u || e[1] === u; }).map(function (e) { return e[0] === u ? e[1] : e[0]; }).sort(); }), dfs = []; (function v(u) { dfs.push(u); adj[u].forEach(function (x) { if (dfs.indexOf(x) < 0) v(x); }); })(0);
      var odd = range(6).filter(function (u) { return adj[u].length % 2; }), M = []; (function m(r, acc, cost) { if (!r.length) { M.push({ m: acc, c: cost }); return; } r.slice(1).forEach(function (x, i) { m(r.slice(1).filter(function (_, k) { return k !== i; }), acc.concat([[r[0], x]]), cost + D[r[0]][x]); }); })(odd, [], 0);
      var bm = argbest(M.map(function (x) { return x.c; })); if (bm.length > 1) return null; bm = M[bm[0]]; var l = len(D, dfs), o = optTour(D);
      return { q: "<p>TSP metrico. Calcola l'albero minimo, il tour del <b>doppio albero</b> (visita in profondità da A, figli in ordine alfabetico, con scorciatoie) e il matching che serve a <b>Christofides</b>.</p>" + map(I) + mat(D),
        f: [num("Peso dell'albero minimo", W, 0), num("Lunghezza del tour con il doppio albero", l, 0), seq("Nodi di grado dispari", odd.map(function (x) { return AB[x]; }).join(""), "es. ABDF"), num("Peso del matching minimo", bm.c, 0)],
        sol: "<p><b>Albero minimo</b> (Prim da A): " + L.join(", ") + " → peso <b>" + W + "</b>.</p>" + map(I, E.map(function (e) { return [e[0], e[1], "p"]; }).concat(bm.m.map(function (e) { return [e[0], e[1], "a da"]; }))) + "<p><b>Doppio albero</b>: visita " + nm(dfs) + " → tour <b>" + nm(dfs) + "–A = " + l + "</b> (ottimo " + o.l + ", garanzia " + l + " ≤ " + 2 * o.l + " ✓).</p><p><b>Christofides</b>: gradi " + range(6).map(function (u) { return AB[u] + " " + adj[u].length; }).join(", ") + " → dispari {" + odd.map(function (x) { return AB[x]; }).join(", ") + "}. " + (M.length > 1 ? "Matching possibili: " + M.map(function (x) { return x.m.map(ek).join("+") + " = " + x.c; }).join("; ") + ". " : "") + "Minimo: <b>" + bm.m.map(ek).join(" + ") + " = " + bm.c + "</b> (tratteggiato). Il multigrafo euleriano pesa " + (W + bm.c) + " ≤ 1,5·" + o.l + " = " + n(1.5 * o.l) + " ✓.</p>" };
    });
  });

  /* ---------- 13 · 2-opt, KL ---------- */
  add("due-opt", 13, "2-opt: la mossa migliore", function (R) {
    return again(R, function () {
      var I = tspInst(R, 5), t = [0].concat(shuf(R, [1, 2, 3, 4])), l = len(I.D, t), v = two(t), c = v.map(function (m) { return len(I.D, m.t) - l; }), b = argbest(c); if (b.length > 1) return null; var m = v[b[0]], lo = c[b[0]] >= 0;
      return { q: "<p>Tour corrente <b>" + nm(t) + "–A</b>, lunghezza " + l + ". Valuta <b>tutte</b> le mosse 2-opt (steepest descent).</p>" + map(I, te(t)) + mat(I.D),
        f: [num("Quante mosse 2-opt ci sono?", v.length, 0), num("Δ della mossa migliore", c[b[0]], 0), sel("Il tour è un ottimo locale per il 2-opt?", lo ? "sì" : "no", ["sì", "no"])],
        sol: tab(["tolgo", "metto", "Δ", "nuovo tour"], v.map(function (x, k) { var z = [x.del.map(ek).join(", "), x.add.map(ek).join(", "), (c[k] > 0 ? "+" : "") + n(c[k]), nm(x.t)]; return k === b[0] ? z.map(function (y) { return "<b>" + y + "</b>"; }) : z; })) + "<p>Δ = archi aggiunti − archi tolti. " + (lo ? "Nessuna mossa migliora: <b>ottimo locale</b>. Per proseguire serve una metaeuristica." : "La migliore dà un tour lungo <b>" + (l + c[b[0]]) + "</b>.") + "</p>" + map(I, te(m.t), "g") };
    });
  });
  add("kernighan-lin", 13, "Partizione di grafi: il primo scambio di Kernighan-Lin", function (R) {
    return again(R, function () {
      var N = 6, W = range(N).map(function () { return Array(N).fill(0); }), ed = []; for (var i = 0; i < N; i++) for (var j = i + 1; j < N; j++) if (R() < .6) { W[i][j] = W[j][i] = ri(R, 1, 5); ed.push((i + 1) + "–" + (j + 1) + " (" + W[i][j] + ")"); }
      var A = [0, 1, 2], B = [3, 4, 5], ex = function (v) { return sum((v < 3 ? B : A).map(function (u) { return W[v][u]; })); }, inn = function (v) { return sum((v < 3 ? A : B).map(function (u) { return W[v][u]; })); }, D = range(N).map(function (v) { return ex(v) - inn(v); }), cut = sum(A.map(ex)), g = []; A.forEach(function (a) { B.forEach(function (b) { g.push({ a: a, b: b, g: D[a] + D[b] - 2 * W[a][b] }); }); });
      var b = argbest(g.map(function (x) { return x.g; }), true); if (b.length > 1 || ed.length < 7) return null; var s = g[b[0]];
      return { q: "<p>Grafo con archi (peso): " + ed.join(", ") + ". Partizione A = {1, 2, 3}, B = {4, 5, 6}. Calcola i valori D e lo scambio di guadagno massimo.</p>", f: [num("Taglio iniziale", cut, 0), num("D₁", D[0], 0), num("D₄", D[3], 0), num("Guadagno massimo", s.g, 0), seq("Coppia da scambiare", (s.a + 1) + "-" + (s.b + 1), "es. 2-5")],
        sol: tab(["vertice", "E (esterno)", "I (interno)", "D = E − I"], range(N).map(function (v) { return [v + 1, ex(v), inn(v), n(D[v])]; })) + "<p>Guadagni g(a,b) = D<sub>a</sub> + D<sub>b</sub> − 2w<sub>ab</sub>:</p>" + tab(["", "4", "5", "6"], A.map(function (a) { return [a + 1].concat(B.map(function (b) { var v = n(D[a] + D[b] - 2 * W[a][b]); return a === s.a && b === s.b ? "<b>" + v + "</b>" : v; })); })) + "<p>Scambio " + (s.a + 1) + " ↔ " + (s.b + 1) + ": il taglio passa da " + cut + " a <b>" + (cut - s.g) + "</b>. " + (s.g > 0 ? "KL blocca i due vertici e va avanti con le coppie rimaste." : "Nessuno scambio singolo migliora: la ricerca locale semplice si ferma, <b>KL invece prosegue</b> comunque e guarda i guadagni cumulati.") + "</p>" };
    });
  });

  /* ---------- 14 · tabu ---------- */
  add("tabu", 14, "Tabu Search: tre iterazioni sul TSP", function (R) {
    return again(R, function () {
      var I = tspInst(R, 5), D = I.D, t = [0].concat(shuf(R, [1, 2, 3, 4])), best = len(D, t), bt = t, tabu = [], L = [], vals = [], start = best, st = t, worse = false;
      for (var it = 1; it <= 3; it++) {
        var cur = len(D, t), v = two(t).map(function (m) { var l = len(D, m.t), tb = m.add.some(function (e) { return tabu.some(function (x) { return x.e === ek(e) && x.u >= it; }); }); return { m: m, l: l, tb: tb, ok: !tb || l < best }; }), c = v.filter(function (x) { return x.ok; }); if (!c.length) return null;
        var b = argbest(c.map(function (x) { return x.l; })); if (b.length > 1) return null; var ch = c[b[0]]; if (ch.l >= cur) worse = true;
        L.push("<p><b>Iterazione " + it + "</b>. Corrente " + nm(t) + " = " + cur + ". Archi tabu: " + (tabu.filter(function (x) { return x.u >= it; }).map(function (x) { return x.e; }).join(", ") || "nessuno") + ".</p>" + tab(["tolgo", "metto", "f", "stato"], v.map(function (x) { var s = [x.m.del.map(ek).join(", "), x.m.add.map(ek).join(", "), x.l, x.tb ? (x.ok ? "tabu, ma vale l'aspirazione" : "tabu") : "ok"]; return x === ch ? s.map(function (y) { return "<b>" + y + "</b>"; }) : s; })) + "<p>Mi sposto su <b>" + nm(ch.m.t) + " = " + ch.l + "</b>" + (ch.l > cur ? " (peggiora, ma la accetto)" : "") + (ch.l < best ? " → nuovo best" : "") + ". Diventano tabu " + ch.m.del.map(ek).join(" e ") + ".</p>");
        ch.m.del.forEach(function (e) { tabu.push({ e: ek(e), u: it + 2 }); }); t = ch.m.t; vals.push(ch.l); if (ch.l < best) { best = ch.l; bt = t; }
      }
      if (!worse) return null;
      return { q: "<p>Tour iniziale <b>" + nm(st) + "–A</b> (" + start + "). Esegui <b>3 iterazioni</b> di Tabu Search con mossa 2-opt.</p>" + ul(["mi sposto sempre sul miglior vicino ammesso, anche se peggiora;", "gli archi tolti non si possono rimettere per le <b>2 iterazioni successive</b>;", "aspirazione: la mossa tabu è ammessa se migliora il best."]) + mat(D), f: [num("f dopo la 1ª iterazione", vals[0], 0), num("f dopo la 2ª", vals[1], 0), num("f dopo la 3ª", vals[2], 0), num("Best f*", best, 0)], sol: L.join("") + "<p>Migliore soluzione: <b>" + nm(bt) + "–A = " + best + "</b> (ottimo " + optTour(D).l + ").</p>" };
    });
  });

  /* ---------- 15 · SA ---------- */
  add("simulated-annealing", 15, "Simulated Annealing: accetto o rifiuto?", function (R) {
    return again(R, function () {
      var th = ri(R, 3, 8), al = pick(R, [.5, .8, .9]), f = ri(R, 25, 45), f0 = f, best = f, rows = [], F = [], T = th, acc = 0, rej = 0, close = false;
      for (var i = 1; i <= 4; i++) { if (i === 3) T = rd(T * al, 4); var d = i === 1 || R() < .7 ? ri(R, 1, 7) : -ri(R, 1, 5), r = rd(R(), 2), p = d > 0 ? Math.exp(-d / T) : 1, ok = d <= 0 || p > r; if (d > 0 && Math.abs(p - r) < .03) close = true; if (ok) f += d; if (d > 0) ok ? acc++ : rej++; best = Math.min(best, f); rows.push({ i: i, T: T, d: d, r: r, p: p, ok: ok, f: f, b: best }); }
      if (close || !acc || !rej) return null;
      return { q: "<p>Soluzione iniziale con f = <b>" + f0 + "</b>, θ₀ = " + th + ", α = " + n(al) + ", L = 2 (si raffredda dopo ogni 2 mosse). Vicini estratti e numeri casuali:</p>" + tab(["mossa", "Δ", "r"], rows.map(function (x) { return [x.i, (x.d > 0 ? "+" : "") + n(x.d), n(x.r)]; })), f: [num("Probabilità di accettare la mossa 1", rows[0].p, .011), num("θ alla mossa 3", rows[2].T, .011), num("f finale", f, 0), num("Migliore f*", best, 0)],
        sol: tab(["mossa", "θ", "Δ", "p = e<sup>−Δ/θ</sup>", "r", "esito", "f", "f*"], rows.map(function (x) { return [x.i, n(x.T), (x.d > 0 ? "+" : "") + n(x.d), x.d > 0 ? n(x.p) : "–", x.d > 0 ? n(x.r) : "–", x.ok ? "accettata" : "rifiutata", x.f, x.b]; })) + "<p>Si accetta se Δ ≤ 0 oppure se p > r. Il best si tiene sempre da parte.</p>" };
    });
  });

  /* ---------- 16 · crossover ---------- */
  function pmx(x, y, a, b) { var c = Array(x.length).fill(null); for (var i = a; i < b; i++) c[i] = y[i]; var log = []; x.forEach(function (v, k) { if (k >= a && k < b) return; var ch = [v]; while (c.slice(a, b).indexOf(v) >= 0) { v = x[y.indexOf(v)]; ch.push(v); } c[k] = v; if (ch.length > 1) log.push("posizione " + (k + 1) + ": " + ch.join(" → ")); }); return { c: c, log: log }; }
  function oxo(x, y, a, b) { var N = x.length, c = Array(N).fill(null), mid = x.slice(a, b); for (var i = a; i < b; i++) c[i] = x[i]; var o = range(N).map(function (k) { return y[(b + k) % N]; }).filter(function (v) { return mid.indexOf(v) < 0; }); o.forEach(function (v, k) { c[(b + k) % N] = v; }); return { c: c, o: o }; }
  add("pmx-ox", 16, "Crossover PMX e OX", function (R) {
    var N = 7, x = shuf(R, range(N)).map(function (v) { return v + 1; }), y = shuf(R, range(N)).map(function (v) { return v + 1; }), a = ri(R, 1, 2), b = a + 3, p = pmx(x, y, a, b), o = oxo(x, y, a, b);
    return { q: "<p>x = (" + x.join(", ") + ")<br>y = (" + y.join(", ") + ")</p><p>Tagli prima della posizione " + (a + 1) + " e dopo la " + b + ".</p>" + ul(["<b>PMX</b>: il figlio prende il pezzo centrale di <b>y</b>, il resto da x;", "<b>OX</b>: il figlio tiene il pezzo centrale di <b>x</b>, il resto nell'ordine di y a partire da dopo il secondo taglio."]), f: [seq("Figlio PMX", p.c.join("-"), "es. 1-2-3-4-5-6-7"), seq("Figlio OX", o.c.join("-"), "es. 1-2-3-4-5-6-7")],
      sol: "<p><b>PMX</b></p>" + ol(["Pezzo centrale di y: " + y.slice(a, b).join(", ") + ".", "Corrispondenze: " + range(b - a).map(function (k) { return y[a + k] + " ↔ " + x[a + k]; }).join(", ") + ".", "Fuori copio da x; se la città c'è già seguo le corrispondenze" + (p.log.length ? ": " + p.log.join("; ") : " (qui non serve mai)") + ".", "Figlio: <b>(" + p.c.join(", ") + ")</b>"]) + "<p><b>OX</b></p>" + ol(["Pezzo centrale di x: " + x.slice(a, b).join(", ") + ".", "Ordine di y dopo il secondo taglio, senza queste città: " + o.o.join(", ") + ".", "Riempio partendo dalla posizione " + (b % N + 1) + ": <b>(" + o.c.join(", ") + ")</b>"]) };
  });
  add("ordinale", 16, "Rappresentazione ordinale di un ciclo", function (R) {
    var t = shuf(R, [1, 2, 3, 4, 5, 6]), C = [1, 2, 3, 4, 5, 6], L = [], S = []; t.forEach(function (v) { var i = C.indexOf(v) + 1; L.push(i); S.push([v, "(" + C.join(", ") + ")", i]); C.splice(i - 1, 1); });
    return { q: "<p>Lista di riferimento C = (1, 2, 3, 4, 5, 6). Scrivi la rappresentazione ordinale del ciclo <b>" + t.join("–") + "</b>.</p>", f: [seq("Stringa ordinale", L.join("-"), "es. 1-1-1-1-1-1")], sol: tab(["città", "lista prima", "posizione"], S) + "<p>Risultato: <b>(" + L.join(", ") + ")</b>. L'ultimo elemento è sempre 1. Il crossover a un punto su queste stringhe dà sempre un ciclo valido.</p>" };
  });

  /* ---------- 17 · QUBO ---------- */
  add("qubo", 17, "Zaino come QUBO", function (R) {
    return again(R, function () {
      var w = range(3).map(function () { return ri(R, 1, 4); }), v = range(3).map(function () { return ri(R, 2, 9); }), B = ri(R, 3, 7), P = 10, S = [];
      for (var m = 0; m < 8; m++) { var x = [m >> 2 & 1, m >> 1 & 1, m & 1], W = sum(x.map(function (a, i) { return a * w[i]; })), V = sum(x.map(function (a, i) { return a * v[i]; })); S.push({ x: x.join(""), W: W, V: V, q: -V + P * (W - B) * (W - B) }); }
      if (S.filter(function (s) { return s.W === B; }).length < 2) return null; var b = argbest(S.map(function (s) { return s.q; })); if (b.length > 1) return null; b = S[b[0]];
      var q = function (i) { return -v[i] + P * (w[i] * w[i] - 2 * B * w[i]); }, c = function (i, j) { return 2 * P * w[i] * w[j]; };
      return { q: "<p>Tre oggetti: valori (" + v.join(", ") + "), pesi (" + w.join(", ") + "). Il peso deve essere <b>esattamente " + B + "</b>, penalità P = 10. Scrivi il QUBO: min −Σvᵢxᵢ + P(Σwᵢxᵢ − " + B + ")².</p>", f: [num("q₁₁", q(0), 0), num("q₂₂", q(1), 0), num("q₁₂", c(0, 1), 0), num("Costante", P * B * B, 0), seq("Stringa ottima x₁x₂x₃", b.x, "es. 101")],
        sol: "<p>Sviluppo il quadrato e uso xᵢ² = xᵢ:</p>" + ul(["diagonale: qᵢᵢ = −vᵢ + P(wᵢ² − 2·" + B + "·wᵢ) → " + [0, 1, 2].map(function (i) { return n(q(i)); }).join(", "), "fuori diagonale: qᵢⱼ = 2P·wᵢwⱼ → q₁₂ = " + c(0, 1) + ", q₁₃ = " + c(0, 2) + ", q₂₃ = " + c(1, 2), "costante: P·" + B + "² = " + P * B * B]) + tab(["x", "peso", "valore", "QUBO"], S.map(function (s) { var r = [s.x, s.W, s.V, n(s.q)]; return s === b ? r.map(function (y) { return "<b>" + y + "</b>"; }) : r; })) + "<p>Minimo in <b>" + b.x + "</b>. Le stringhe che violano il vincolo pagano la penalità.</p>" };
    });
  });

  /* ---------- 18 · GRASP, GLS ---------- */
  add("grasp", 18, "GRASP: costruisci la RCL", function (R) {
    return again(R, function () {
      var c = range(6).map(function () { return ri(R, 2, 20); }), al = pick(R, [.2, .3, .4, .5]), lo = mn(c), hi = mx(c), t = lo + al * (hi - lo); if (new Set(c).size < 6) return null; var S = range(6).filter(function (i) { return c[i] <= t + 1e-9; }); if (S.length < 2 || S.length > 4) return null;
      return { q: "<p>Candidati con costo di inserimento (minimizzazione), α = " + n(al) + ". Costruisci la RCL per valore.</p>" + tab(range(6).map(function (i) { return AB[i]; }), [c]), f: [num("Soglia", t), seq("Elementi della RCL", S.map(function (i) { return AB[i]; }).join(""), "es. ACD"), num("Probabilità di scegliere ognuno", 1 / S.length)], sol: ol(["Soglia = c<sub>min</sub> + α(c<sub>max</sub> − c<sub>min</sub>) = " + lo + " + " + n(al) + "·(" + hi + " − " + lo + ") = <b>" + n(t) + "</b>", "Entrano i costi ≤ soglia: <b>" + S.map(function (i) { return AB[i] + " (" + c[i] + ")"; }).join(", ") + "</b>", "Il sorteggio è uniforme: 1/" + S.length + " = <b>" + n(1 / S.length) + "</b>", "Con α = 0 resterebbe solo il minimo (greedy puro), con α = 1 tutti (casuale)."]) };
    });
  });
  add("gls", 18, "Guided Local Search: quale arco penalizzo?", function (R) {
    return again(R, function () {
      var c = range(5).map(function () { return ri(R, 2, 15); }), p = range(5).map(function () { return ri(R, 0, 3); }), u = c.map(function (x, i) { return x / (1 + p[i]); }), b = argbest(u, true), la = ri(R, 2, 5); if (b.length > 1) return null; b = b[0]; if (c[b] === mx(c)) return null; var nam = ["AB", "BC", "CD", "DE", "EA"], F = sum(c), fs = F + la * sum(p);
      return { q: "<p>La ricerca locale si è fermata nel tour A–B–C–D–E–A. Per ogni arco: costo c e penalità attuale p. λ = " + la + ".</p>" + tab(["arco"].concat(nam), [["c"].concat(c), ["p"].concat(p)]), f: [num("Funzione estesa f* prima dell'aggiornamento", fs, 0), seq("Arco da penalizzare", nam[b], "es. BC"), num("f* dopo l'aggiornamento", fs + la, 0)], sol: "<p>f = " + F + ", f* = f + λΣp = " + F + " + " + la + "·" + sum(p) + " = <b>" + fs + "</b>.</p><p>Utilità u = c/(1 + p): " + nam.map(function (x, i) { return x + " " + n(u[i]); }).join(", ") + " → massimo <b>" + nam[b] + "</b>.</p><p>La sua penalità passa a " + (p[b] + 1) + " e f* sale di λ: <b>" + (fs + la) + "</b>. Nota: l'arco più lungo non viene scelto perché è già stato penalizzato.</p>" };
    });
  });

  /* ---------- 19 · ACO, PSO ---------- */
  add("aco", 19, "Formiche: probabilità e feromone", function (R) {
    var d = shuf(R, [2, 3, 4, 5, 6, 8, 10]).slice(0, 3), ta = range(3).map(function () { return ri(R, 1, 4); }), be = pick(R, [1, 2]), rho = pick(R, [.2, .5]), Q = 10, L1 = ri(R, 4, 8) * 5, L2 = L1 + 10, v = d.map(function (x, i) { return ta[i] * Math.pow(1 / x, be); }), s = sum(v), nt = (1 - rho) * ta[0] + Q / L1 + Q / L2;
    return { q: "<p>Una formica è in A. α = 1, β = " + be + ", η = 1/d.</p>" + tab(["verso", "B", "C", "D"], [["distanza d"].concat(d), ["feromone τ"].concat(ta)]) + "<p>Poi due formiche con giri lunghi " + L1 + " e " + L2 + " usano <b>entrambe</b> l'arco A–B; ρ = " + n(rho) + ", Q = 10.</p>", f: [num("Probabilità di andare in B", v[0] / s), num("Probabilità di andare in C", v[1] / s), num("Nuovo τ di A–B", nt)],
      sol: ol(["Valori τ·η<sup>" + be + "</sup>: " + ["B", "C", "D"].map(function (x, i) { return x + " " + n(v[i], 4); }).join(", ") + "; somma " + n(s, 4) + ".", "p<sub>B</sub> = <b>" + n(v[0] / s) + "</b>, p<sub>C</sub> = <b>" + n(v[1] / s) + "</b>, p<sub>D</sub> = " + n(v[2] / s) + ".", "Evaporazione: (1 − " + n(rho) + ")·" + ta[0] + " = " + n((1 - rho) * ta[0]) + ".", "Rinforzo: 10/" + L1 + " + 10/" + L2 + " = " + n(Q / L1 + Q / L2, 3) + ". Nuovo τ = <b>" + n(nt) + "</b>."]) };
  });
  add("pso", 19, "PSO: muovi una particella", function (R) {
    var x = ri(R, -5, 10), v = ri(R, -3, 4), p = x + ri(R, -6, 6), g = x + ri(R, 2, 9), w = pick(R, [.5, .7]), r1 = pick(R, [.2, .5, .8]), r2 = pick(R, [.25, .5, .75]), nv = w * v + 2 * r1 * (p - x) + 2 * r2 * (g - x);
    return { q: "<p>Una dimensione: x = " + n(x) + ", v = " + n(v) + ", record personale p = " + n(p) + ", record dello sciame g = " + n(g) + "; w = " + n(w) + ", c₁ = c₂ = 2, r₁ = " + n(r1) + ", r₂ = " + n(r2) + ".</p>", f: [num("Nuova velocità", nv), num("Nuova posizione", x + nv)], sol: ol(["Inerzia: " + n(w) + "·(" + n(v) + ") = " + n(w * v), "Cognitiva: 2·" + n(r1) + "·(" + n(p) + " − (" + n(x) + ")) = " + n(2 * r1 * (p - x)), "Sociale: 2·" + n(r2) + "·(" + n(g) + " − (" + n(x) + ")) = " + n(2 * r2 * (g - x)), "v = <b>" + n(nv) + "</b>, x = " + n(x) + " + (" + n(nv) + ") = <b>" + n(x + nv) + "</b>"]) };
  });

  /* ---------- 22 · criteri, robusto ---------- */
  add("criteri", 22, "Criteri di decisione in condizioni di ignoranza", function (R) {
    return again(R, function () {
      var M = range(4).map(function () { return range(4).map(function () { return ri(R, 1, 20); }); }), al = pick(R, [.3, .4, .6, .7]), A = ["x1", "x2", "x3", "x4"], o = range(4).map(function (j) { return mn(M.map(function (r) { return r[j]; })); });
      var C = { W: M.map(mx), O: M.map(mn), H: M.map(function (r) { return al * mx(r) + (1 - al) * mn(r); }), L: M.map(function (r) { return sum(r) / 4; }), S: M.map(function (r) { return mx(r.map(function (x, j) { return x - o[j]; })); }) }, b = {}, bad = false; Object.keys(C).forEach(function (k) { var i = argbest(C[k]); if (i.length > 1) bad = true; b[k] = i[0]; }); if (bad || new Set(Object.values(b)).size < 3) return null;
      for (var i = 0; i < 4; i++) for (var h = 0; h < 4; h++) if (i !== h && M[i].every(function (x, j) { return x <= M[h][j]; })) return null;
      var B = function (k, i) { var t = n(C[k][i]); return b[k] === i ? "<b>" + t + "</b>" : t; };
      return { q: "<p>Matrice dei <b>costi</b> (da minimizzare). Che alternativa sceglie ogni criterio? Per Hurwicz α = " + n(al) + " (coefficiente di pessimismo).</p>" + tab(["", "ω₁", "ω₂", "ω₃", "ω₄"], M.map(function (r, i) { return ["<b>x" + (i + 1) + "</b>"].concat(r); })), f: [sel("Wald (caso peggiore)", A[b.W], A), sel("Ottimismo", A[b.O], A), sel("Hurwicz", A[b.H], A), sel("Laplace", A[b.L], A), sel("Savage (rammarico)", A[b.S], A), num("Valore del rammarico massimo di Savage scelto", C.S[b.S], 0)],
        sol: tab(["", "max", "min", "Hurwicz", "Laplace", "rammarico max"], range(4).map(function (i) { return ["x" + (i + 1), B("W", i), B("O", i), B("H", i), B("L", i), B("S", i)]; })) + "<p>Ottimi per scenario: " + o.join(", ") + ". Matrice dei rammarichi:</p>" + tab(["", "ω₁", "ω₂", "ω₃", "ω₄", "max"], M.map(function (r, i) { return ["x" + (i + 1)].concat(r.map(function (x, j) { return x - o[j]; }), ["<b>" + C.S[i] + "</b>"]); })) };
    });
  });
  add("dispositivo", 22, "Dispositivo di sicurezza: installo o no?", function (R) {
    var K = ri(R, 4, 20) * 250, al = pick(R, [.2, .25, .4, .5, .8]), C = ri(R, 2, 40) * 250, th = K * (1 - al) / al; if (C === K) C += 250; if (Math.abs(C - th) < 1) C += 250;
    var O = ["installo", "non installo"];
    return { q: "<p>Un dispositivo costa <b>" + K + " €</b>. Se non lo installo e avviene un incidente pago il danno <b>" + C + " €</b> più l'installazione; se non avviene non pago nulla. Hurwicz con α = " + n(al) + ".</p>", f: [sel("Wald", O[0], O), sel("Ottimismo", O[1], O), num("Hurwicz: soglia del danno oltre la quale installo", th, 1), sel("Hurwicz", C > th ? O[0] : O[1], O), sel("Laplace", C > K ? O[0] : O[1], O), sel("Savage", C > K ? O[0] : O[1], O)],
      sol: tab(["", "nessun incidente", "incidente"], [["installo", K, K], ["non installo", 0, K + C]]) + ul(["<b>Wald</b>: " + K + " contro " + (K + C) + " → installo.", "<b>Ottimismo</b>: " + K + " contro 0 → non installo.", "<b>Hurwicz</b>: installo se α(K + C) > K, cioè C > K(1 − α)/α = <b>" + n(th) + "</b>. Qui C = " + C + " → " + (C > th ? O[0] : O[1]) + ".", "<b>Laplace</b>: (K + C)/2 = " + n((K + C) / 2) + " contro " + K + " → " + (C > K ? O[0] : O[1]) + ".", "<b>Savage</b>: rammarico massimo " + K + " (installo) contro " + C + " (non installo) → " + (C > K ? O[0] : O[1]) + "."]) };
  });
  var PN = ["s-1-t", "s-2-t", "s-1-2-t", "s-2-1-t"], PA = [[0, 4], [1, 5], [0, 2, 5], [1, 3, 4]], AN = ["s→1", "s→2", "1→2", "2→1", "1→t", "2→t"];
  add("robusto-scenari", 22, "Cammino minimo robusto a scenari", function (R) {
    return again(R, function () {
      var S = range(3).map(function () { return [ri(R, 2, 14), ri(R, 2, 14), ri(R, 1, 4), ri(R, 1, 4), ri(R, 2, 14), ri(R, 2, 14)]; }), C = PA.map(function (p) { return S.map(function (s) { return sum(p.map(function (a) { return s[a]; })); }); }), o = range(3).map(function (k) { return mn(C.map(function (c) { return c[k]; })); }), w = C.map(mx), d = C.map(function (c) { return mx(c.map(function (x, k) { return x - o[k]; })); }), m = C.map(function (c) { return sum(c) / 3; }), bw = argbest(w), bd = argbest(d), bm = argbest(m); if (bw.length + bd.length + bm.length > 3 || (bw[0] === bd[0] && R() < .8)) return null;
      return { q: "<p>Costi degli archi nei tre scenari:</p>" + tab([""].concat(AN), S.map(function (s, k) { return ["ω" + "₁₂₃"[k]].concat(s); })), f: [sel("Robustezza assoluta", PN[bw[0]], PN), num("Suo caso peggiore", w[bw[0]], 0), sel("Deviazione robusta", PN[bd[0]], PN), num("Suo rammarico massimo", d[bd[0]], 0), sel("Algoritmo dei costi medi", PN[bm[0]], PN)],
        sol: tab(["cammino", "ω₁", "ω₂", "ω₃", "peggiore", "rammarico max", "media"], C.map(function (c, i) { return [PN[i]].concat(c, [i === bw[0] ? "<b>" + w[i] + "</b>" : w[i], i === bd[0] ? "<b>" + d[i] + "</b>" : d[i], i === bm[0] ? "<b>" + n(m[i]) + "</b>" : n(m[i])]); })) + "<p>Ottimi per scenario: " + o.join(", ") + ". Garanzia dei costi medi: " + w[bm[0]] + " ≤ 3·" + w[bw[0]] + " ✓.</p>" };
    });
  });
  add("robusto-intervalli", 22, "Cammino minimo robusto a intervalli", function (R) {
    return again(R, function () {
      var l = [ri(R, 2, 7), ri(R, 2, 7), ri(R, 1, 3), ri(R, 1, 3), ri(R, 2, 7), ri(R, 2, 7)], h = l.map(function (x, i) { return x + (i === 2 || i === 3 ? ri(R, 0, 2) : ri(R, 1, 9)); }), w = PA.map(function (p) { return sum(p.map(function (a) { return h[a]; })); });
      var Rg = PA.map(function (p, i) { var c = h.map(function (_, a) { return p.indexOf(a) >= 0 ? h[a] : l[a]; }), v = PA.map(function (q) { return sum(q.map(function (a) { return c[a]; })); }), b = argbest(v)[0]; return { b: b, v: v[b], r: w[i] - v[b] }; }), bw = argbest(w), bd = argbest(Rg.map(function (x) { return x.r; })), md = PA.map(function (p) { return sum(p.map(function (a) { return (l[a] + h[a]) / 2; })); }), bm = argbest(md); if (bw.length + bd.length + bm.length > 3) return null;
      return { q: "<p>Ogni costo varia per conto suo nel suo intervallo:</p>" + tab(AN, [l.map(function (x, i) { return "[" + x + ", " + h[i] + "]"; })]), f: [sel("Robustezza assoluta", PN[bw[0]], PN), num("Suo caso peggiore", w[bw[0]], 0), sel("Deviazione robusta", PN[bd[0]], PN), num("Suo rammarico massimo", Rg[bd[0]].r, 0), sel("Algoritmo del punto medio", PN[bm[0]], PN)],
        sol: "<p>Caso peggiore: tutti gli archi al massimo. Rammarico di x: archi di x al massimo, gli altri al minimo, meno il cammino minimo in quello scenario.</p>" + tab(["cammino", "φ(x)", "cammino minimo in ω<sub>x</sub>", "R(x)", "costo medio"], PA.map(function (_, i) { return [PN[i], i === bw[0] ? "<b>" + w[i] + "</b>" : w[i], PN[Rg[i].b] + " = " + Rg[i].v, i === bd[0] ? "<b>" + Rg[i].r + "</b>" : Rg[i].r, i === bm[0] ? "<b>" + n(md[i]) + "</b>" : n(md[i])]; })) + "<p>Garanzia del punto medio: " + Rg[bm[0]].r + " ≤ 2·" + Rg[bd[0]].r + " ✓.</p>" };
    });
  });

  /* ---------- 23 · rischio ---------- */
  var PR = [[.2, .5, .3], [.3, .5, .2], [.4, .4, .2], [.25, .5, .25], [.1, .6, .3]];
  add("valore-atteso", 23, "Valore atteso ed EVPI", function (R) {
    return again(R, function () {
      var p = pick(R, PR), M = [[ri(R, 3, 5) * 5, ri(R, 4, 6) * 5, ri(R, 5, 7) * 5], [ri(R, 0, 3) * 5, ri(R, 6, 8) * 5, ri(R, 8, 10) * 5], [-ri(R, 1, 6) * 5, ri(R, 4, 8) * 5, ri(R, 11, 18) * 5]], N = ["piccola", "media", "grande"], e = M.map(function (r) { return sum(r.map(function (x, j) { return x * p[j]; })); }), b = argbest(e, true); if (b.length > 1) return null; var o = range(3).map(function (j) { return mx(M.map(function (r) { return r[j]; })); }), pi = sum(o.map(function (x, j) { return x * p[j]; })), ev = pi - e[b[0]], w = argbest(M.map(mn), true); if (w.length > 1) return null;
      return { q: "<p><b>Profitti</b> (migliaia di €) secondo la domanda. Attenzione: qui si massimizza.</p>" + tab(["capacità", "bassa (" + n(p[0]) + ")", "media (" + n(p[1]) + ")", "alta (" + n(p[2]) + ")"], M.map(function (r, i) { return [N[i]].concat(r.map(function (x) { return n(x); })); })), f: [sel("Scelta con il valore atteso", N[b[0]], N), num("Suo valore atteso", e[b[0]]), num("Valore atteso con informazione perfetta", pi), num("EVPI", ev), sel("Scelta con Wald (senza usare le probabilità)", N[w[0]], N)],
        sol: ul(M.map(function (r, i) { return N[i] + ": " + r.map(function (x, j) { return n(p[j]) + "·(" + n(x) + ")"; }).join(" + ") + " = <b>" + n(e[i]) + "</b>"; })) + "<p>Informazione perfetta: " + o.map(function (x, j) { return n(p[j]) + "·" + n(x); }).join(" + ") + " = <b>" + n(pi) + "</b>. EVPI = " + n(pi) + " − " + n(e[b[0]]) + " = <b>" + n(ev) + "</b>.</p><p>Controllo con il rammarico atteso di «" + N[b[0]] + "»: " + o.map(function (x, j) { return n(p[j]) + "·" + n(x - M[b[0]][j]); }).join(" + ") + " = " + n(ev) + " ✓. Wald: minimi " + M.map(function (r) { return n(mn(r)); }).join(", ") + " → il massimo è «" + N[w[0]] + "».</p>" };
    });
  });
  add("albero-decisionale", 23, "Albero decisionale in due fasi", function (R) {
    return again(R, function () {
      var p = pick(R, PR), lo = -ri(R, 1, 5) * 5, me = ri(R, 5, 8) * 5, hi = ri(R, 10, 16) * 5, safe = ri(R, 18, 36), c = ri(R, 1, 3) * 5, ps = pick(R, [.6, .7, .8]), g = ri(R, 6, 10) * 5, camp = ps * (g - c) + (1 - ps) * (lo - c), b = Math.max(camp, lo), ev = p[0] * b + p[1] * me + p[2] * hi, e0 = p[0] * lo + p[1] * me + p[2] * hi; if (Math.abs(ev - safe) < .5 || Math.abs(camp - lo) < .5) return null; var O = ["progetto", "alternativa sicura"];
      return { q: "<p>Puoi scegliere un'<b>alternativa sicura</b> che rende " + safe + ", oppure un <b>progetto</b> che rende " + n(lo) + " / " + me + " / " + hi + " se la domanda è bassa / media / alta (probabilità " + p.map(function (x) { return n(x); }).join(" / ") + ").</p><p>Se la domanda è bassa puoi lanciare una <b>campagna</b>: costa " + c + ", riesce con probabilità " + n(ps) + " e porta il profitto a " + g + " (lordo); se fallisce resta " + n(lo) + ".</p>", f: [num("Valore del nodo «campagna»", camp), sel("Con domanda bassa lancio la campagna?", camp > lo ? "sì" : "no", ["sì", "no"]), num("Valore atteso del progetto", ev), sel("Scelta iniziale", ev > safe ? O[0] : O[1], O)],
        sol: ol(["Nodo esito della campagna: " + n(ps) + "·(" + g + " − " + c + ") + " + n(1 - ps) + "·(" + n(lo) + " − " + c + ") = <b>" + n(camp) + "</b>", "Nodo decisione: max(" + n(camp) + "; " + n(lo) + ") = <b>" + n(b) + "</b>", "Nodo domanda: " + n(p[0]) + "·" + n(b) + " + " + n(p[1]) + "·" + me + " + " + n(p[2]) + "·" + hi + " = <b>" + n(ev) + "</b>", "Radice: max(" + n(ev) + "; " + safe + ") → <b>" + (ev > safe ? O[0] : O[1]) + "</b>"]) + "<p>Senza la campagna il progetto varrebbe " + n(e0) + ": la flessibilità vale " + n(ev - e0) + ".</p>" };
    });
  });

  /* ---------- 24 · predictive ---------- */
  add("matrice-confusione", 24, "Matrice di confusione", function (R) {
    var P = ri(R, 5, 30) * 10, N = ri(R, 60, 150) * 10, fn = Math.round(P * ri(R, 10, 50) / 100), fp = Math.round(N * ri(R, 2, 15) / 100), vp = P - fn, vn = N - fp, t = P + N;
    return { q: "<p>Un modello prevede l'abbandono dei clienti:</p>" + tab(["", "abbandona (reale)", "resta (reale)"], [["previsto: abbandona", vp, fp], ["previsto: resta", fn, vn]]), f: [num("Accuratezza (%)", (vp + vn) / t * 100, .11), num("TPR (%)", vp / P * 100, .11), num("TNR (%)", vn / N * 100, .11), num("Accuratezza di chi risponde sempre «resta» (%)", N / t * 100, .11)],
      sol: ul(["Accuratezza = (" + vp + " + " + vn + ")/" + t + " = <b>" + n((vp + vn) / t * 100) + "%</b>", "TPR = VP/(VP + FN) = " + vp + "/" + P + " = <b>" + n(vp / P * 100) + "%</b>", "TNR = VN/(VN + FP) = " + vn + "/" + N + " = <b>" + n(vn / N * 100) + "%</b>", "Modello banale: " + N + "/" + t + " = <b>" + n(N / t * 100) + "%</b>, ma con TPR = 0. Con classi sbilanciate l'accuratezza da sola inganna."]) };
  });
  add("gini", 24, "CART: scegli lo split con Gini", function (R) {
    return again(R, function () {
      var v = shuf(R, range(20)).slice(0, 6).map(function (x) { return x + 1; }).sort(function (a, b) { return a - b; }), y = v.map(function () { return R() < .5 ? "sì" : "no"; }), P = y.filter(function (x) { return x === "sì"; }).length; if (P < 2 || P > 4) return null;
      var G = function (a) { var p = a.filter(function (x) { return x === "sì"; }).length / a.length; return 1 - p * p - (1 - p) * (1 - p); }, S = range(5).map(function (i) { var a = y.slice(0, i + 1), b = y.slice(i + 1); return { s: (v[i] + v[i + 1]) / 2, a: G(a), b: G(b), g: (a.length * G(a) + b.length * G(b)) / 6, na: a.length }; }), b = argbest(S.map(function (s) { return s.g; })); if (b.length > 1) return null; b = S[b[0]];
      return { q: "<p>Sei clienti ordinati per un attributo. Prova gli split nei punti medi tra valori consecutivi e scegli quello con Gini pesato minimo.</p>" + tab(["attributo"].concat(v), [["abbandona"].concat(y)]), f: [num("Gini del gruppo iniziale", G(y)), num("Soglia migliore", b.s), num("Suo Gini pesato", b.g)], sol: "<p>Gini iniziale: 1 − (" + P + "/6)² − (" + (6 - P) + "/6)² = <b>" + n(G(y)) + "</b>.</p>" + tab(["soglia", "Gini sinistra", "Gini destra", "pesato"], S.map(function (s) { var r = [n(s.s), n(s.a) + " (" + s.na + ")", n(s.b) + " (" + (6 - s.na) + ")", n(s.g)]; return s === b ? r.map(function (x) { return "<b>" + x + "</b>"; }) : r; })) + "<p>Tra parentesi il numero di elementi, che fa da peso.</p>" };
    });
  });

  /* ---------- 26 · approssimazione e online ---------- */
  add("bin-packing", 26, "Bin packing: Next Fit, First Fit, FFD", function (R) {
    return again(R, function () {
      var L = range(8).map(function () { return ri(R, 1, 7); });
      function nf(a) { var b = [[]]; a.forEach(function (x) { var l = b[b.length - 1]; if (sum(l) + x <= 10) l.push(x); else b.push([x]); }); return b; }
      function ff(a) { var b = []; a.forEach(function (x) { for (var i = 0; i < b.length; i++) if (sum(b[i]) + x <= 10) { b[i].push(x); return; } b.push([x]); }); return b; }
      var A = nf(L), B = ff(L), S = L.slice().sort(function (a, b) { return b - a; }), C = ff(S); if (A.length === B.length) return null; var fm = function (b) { return b.map(function (x) { return "{" + x.map(function (y) { return n(y / 10); }).join("; ") + "}"; }).join(" "); }, lb = Math.ceil(sum(L) / 10);
      return { q: "<p>Contenitori di capacità 1. Gli oggetti arrivano in quest'ordine:</p><p><b>" + L.map(function (x) { return n(x / 10); }).join(" · ") + "</b></p>", f: [num("Next Fit", A.length, 0), num("First Fit", B.length, 0), num("FFD (offline)", C.length, 0), num("Lower bound dal volume", lb, 0)], sol: tab(["algoritmo", "contenitori", "n."], [["Next Fit", fm(A), A.length], ["First Fit", fm(B), B.length], ["FFD, ordine " + S.map(function (x) { return n(x / 10); }).join(" "), fm(C), C.length]]) + "<p>Volume totale " + n(sum(L) / 10) + " → almeno <b>" + lb + "</b> contenitori." + (C.length === lb ? " FFD lo raggiunge: è <b>ottimo</b>." : "") + "</p>" };
    });
  });
  add("sci", 26, "Affitto o compro? (problema degli sci)", function (R) {
    var B = ri(R, 5, 20), i = pick(R, [B - 1, ri(R, 1, B - 2), B + ri(R, 1, 6)]), T = ri(R, 1, 2 * B), c = T <= i ? T : i + B, o = Math.min(T, B), wr = (i + B) / Math.min(i + 1, B);
    return { q: "<p>Affitto 1 € al giorno, acquisto <b>" + B + " €</b>. Strategia: affitto per <b>" + i + "</b> giorni, poi compro se scio ancora. La stagione dura <b>" + T + "</b> giorni.</p>", f: [num("Costo online", c, 0), num("Ottimo offline", o, 0), num("Rapporto nel caso peggiore di questa strategia", wr), num("Miglior rapporto possibile", 2 - 1 / B)], sol: ol(["Online: " + (T <= i ? T + " ≤ " + i + ", affitto sempre → <b>" + c + "</b>" : i + " + " + B + " = <b>" + c + "</b>"), "Offline: min{" + T + ", " + B + "} = <b>" + o + "</b>", "Caso peggiore: l'avversario fa finire la stagione il giorno dopo i " + i + " in affitto, T = " + (i + 1) + ": (" + i + " + " + B + ")/min{" + (i + 1) + ", " + B + "} = <b>" + n(wr) + "</b>", "La scelta migliore è affittare B − 1 = " + (B - 1) + " giorni: 2 − 1/" + B + " = <b>" + n(2 - 1 / B) + "</b>"]) };
  });
  add("list-scheduling", 26, "List scheduling e LPT", function (R) {
    return again(R, function () {
      var m = pick(R, [2, 3]), p = range(m === 2 ? 6 : 7).map(function () { return ri(R, 2, 9); });
      function ls(a) { var L = Array(m).fill(0), A = range(m).map(function () { return []; }); a.forEach(function (x) { var i = argbest(L)[0]; L[i] += x; A[i].push(x); }); return { A: A, L: L, c: mx(L) }; }
      var a = ls(p), s = p.slice().sort(function (x, y) { return y - x; }), b = ls(s), o = Infinity; (function r(i, L) { if (mx(L) >= o) return; if (i === s.length) { o = mx(L); return; } for (var k = 0; k < m; k++) { var q = L.slice(); q[k] += s[i]; r(i + 1, q); if (!L[k]) break; } })(0, Array(m).fill(0)); if (a.c === o) return null; var lb = Math.max(Math.ceil(sum(p) / m), mx(p)), sh = function (r) { return r.A.map(function (x, i) { return "M" + (i + 1) + ": " + x.join(" + ") + " = " + r.L[i]; }).join("<br>"); };
      return { q: "<p>" + m + " macchine identiche. Lavori in ordine di arrivo: <b>" + p.join(", ") + "</b>. Ogni lavoro va sulla macchina meno carica (a parità, la prima).</p>", f: [num("Makespan con list scheduling", a.c, 0), num("Makespan con LPT", b.c, 0), num("Lower bound (intero)", lb, 0), num("Garanzia di list scheduling con m = " + m, 2 - 1 / m)], sol: "<p><b>List scheduling</b><br>" + sh(a) + " → <b>" + a.c + "</b></p><p><b>LPT</b>, ordine " + s.join(", ") + "<br>" + sh(b) + " → <b>" + b.c + "</b></p><p>Lower bound: max{⌈" + sum(p) + "/" + m + "⌉, " + mx(p) + "} = <b>" + lb + "</b>. Ottimo (enumerazione): " + o + ". Garanzia 2 − 1/" + m + " = " + n(2 - 1 / m) + "; qui il rapporto è " + n(a.c / o) + ".</p>" };
    });
  });

  /* ---------- 27 · test in sequenza ---------- */
  add("psuf", 27, "Ordine dei test con fallimento (PSUF)", function (R) {
    return again(R, function () {
      var c = range(3).map(function () { return ri(R, 1, 12) * 10; }), p = range(3).map(function () { return pick(R, [.5, .6, .7, .8, .9]); }), r = c.map(function (x, i) { return x / (1 - p[i]); }), N = ["A", "B", "C"]; if (new Set(r.map(function (x) { return rd(x); })).size < 3) return null; var co = function (o) { return c[o[0]] + p[o[0]] * c[o[1]] + p[o[0]] * p[o[1]] * c[o[2]]; }, P = perms([0, 1, 2]), v = P.map(co), b = argbest(v); if (b.length > 1) return null; b = P[b[0]];
      return { q: "<p>Tre esami in sequenza, senza precedenze. Se uno fallisce ci si ferma. Trova l'ordine di costo atteso minimo.</p>" + tab(["esame", "costo", "prob. di successo"], range(3).map(function (i) { return [N[i], c[i], n(p[i])]; })), f: [seq("Ordine migliore", b.map(function (i) { return N[i]; }).join(""), "es. BAC"), num("Suo costo atteso", co(b), .06), num("Costo se faccio tutto in parallelo", sum(c), 0)], sol: "<p>Regola: prima chi ha c/(1 − π) più piccolo: " + range(3).map(function (i) { return N[i] + " " + n(r[i]); }).join(", ") + " → <b>" + b.map(function (i) { return N[i]; }).join(" → ") + "</b>.</p><p>Costo atteso = " + c[b[0]] + " + " + n(p[b[0]]) + "·" + c[b[1]] + " + " + n(p[b[0]]) + "·" + n(p[b[1]]) + "·" + c[b[2]] + " = <b>" + n(co(b)) + "</b>.</p>" + tab(["ordine", "costo atteso"], P.map(function (o, k) { return [o.map(function (i) { return N[i]; }).join(" → "), n(v[k])]; })) + "<p>In parallelo pago comunque tutto (" + sum(c) + "), ma finisco prima: è il compromesso tempo–costo.</p>" };
    });
  });

  function check(f, v) {
    v = String(v === undefined || v === null ? "" : v).trim(); if (!v) return null;
    if (f.k === "num") { var x = parseFloat(v.replace(/\s|%|€/g, "").replace("−", "-").replace(",", ".")); return !isNaN(x) && Math.abs(x - f.a) <= f.tol + 1e-9; }
    if (f.k === "sel") return v === f.a;
    var c = function (s) { return s.toUpperCase().replace(/[^A-Z0-9]/g, ""); }, a = c(v), b = c(f.a);
    if (a === b) return true;
    /* insiemi e archi di lettere: l'ordine non conta se il campo è un insieme */
    return /^(Nodi|Elementi|Coppia|Arco)/.test(f.l) && a.split("").sort().join("") === b.split("").sort().join("");
  }
  G.ESERCIZI = { list: X, rng: rng, check: check, pmx: pmx, oxo: oxo };
  if (typeof module !== "undefined") module.exports = G.ESERCIZI;
})(typeof window !== "undefined" ? window : globalThis);
