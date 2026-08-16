(function () {
  "use strict";

  /* text-transform:uppercase'in i → İ dönüşümü için dil bilgisi şart */
  document.documentElement.lang = "tr";

  var D = JSON.parse(document.getElementById("ik-data").textContent);
  var KEY = "iktisat-defteri-v1";
  var PASS = 2 / 3;
  var DAY = 86400000;
  var BOX_DAYS = [0, 1, 3, 7, 21];

  var moduleColor = {
    mikro: "var(--mikro)", makro: "var(--makro)",
    tarih: "var(--tarih)", uygulama: "var(--uygulama)"
  };

  var orderedLessons = D.modules.flatMap(function (m) {
    return D.lessons.filter(function (l) { return l.moduleId === m.id; })
      .sort(function (a, b) { return a.order - b.order; });
  });

  var lessonById = {};
  orderedLessons.forEach(function (l) { lessonById[l.id] = l; });

  var allQuestions = orderedLessons.flatMap(function (l) {
    return l.quiz.map(function (q) { return { key: l.id + ":" + q.id, q: q, lesson: l }; });
  });
  var questionByKey = {};
  allQuestions.forEach(function (x) { questionByKey[x.key] = x; });

  /* ---------- state ---------- */
  var state = load();

  function defaults() {
    return {
      v: 2, lessons: {}, cards: {}, last: null,
      days: {}, streak: { last: null, current: 0, best: 0 },
      wrong: {}, qstats: {}, exams: [], custom: [],
      prefs: { dir: "ileri", typed: false, limit: 15, goal: 15 }
    };
  }

  function load() {
    var s = defaults();
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return s;
      var p = JSON.parse(raw);
      s.lessons = p.lessons || {};
      s.cards = p.cards || {};
      s.last = p.last || null;
      s.days = p.days || {};
      s.wrong = p.wrong || {};
      s.qstats = p.qstats || {};
      s.exams = Array.isArray(p.exams) ? p.exams : [];
      s.custom = Array.isArray(p.custom) ? p.custom : [];
      if (p.streak) s.streak = { last: p.streak.last || null, current: p.streak.current || 0, best: p.streak.best || 0 };
      if (p.prefs) {
        s.prefs.dir = p.prefs.dir || "ileri";
        s.prefs.typed = !!p.prefs.typed;
        s.prefs.limit = p.prefs.limit || 15;
        s.prefs.goal = p.prefs.goal || 15;
      }
    } catch (e) {}
    return s;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- tarih yardımcıları ---------- */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function dayKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dayKey(new Date()); }
  function shiftKey(n) { var d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); }

  function touch(n) {
    var t = today();
    state.days[t] = (state.days[t] || 0) + (n || 1);
    var s = state.streak;
    if (s.last !== t) {
      s.current = s.last === shiftKey(-1) ? s.current + 1 : 1;
      s.last = t;
      if (s.current > s.best) s.best = s.current;
    }
    save();
  }

  function streakNow() {
    var s = state.streak;
    if (!s.last) return 0;
    if (s.last === today() || s.last === shiftKey(-1)) return s.current;
    return 0;
  }

  function todayCount() { return state.days[today()] || 0; }

  /* ---------- ders ve kart durumu ---------- */
  function lessonDone(id) {
    var e = state.lessons[id];
    return !!(e && e.read && e.count > 0 && e.best / e.count >= PASS);
  }
  function doneCount(ids) { return ids.filter(lessonDone).length; }
  function moduleLessons(mid) {
    return D.lessons.filter(function (l) { return l.moduleId === mid; })
      .sort(function (a, b) { return a.order - b.order; });
  }

  function deck() {
    var base = D.glossary.map(function (g) {
      return { id: "t-" + g.id, kind: "Kavram", front: g.term, back: g.definition, lesson: g.lessonId };
    }).concat(D.thinkers.map(function (t) {
      return { id: "d-" + t.id, kind: "Düşünür", front: t.name,
        back: t.oneLiner + " (" + t.lifespan + ", " + t.school + ")", lesson: t.lessonId };
    }));
    state.custom.forEach(function (c) {
      base.push({ id: c.id, kind: "Kendi kartın", front: c.front, back: c.back, lesson: null, own: true });
    });
    return base;
  }
  var cards = deck();
  function refreshDeck() { cards = deck(); }
  function cardById(id) {
    for (var i = 0; i < cards.length; i++) if (cards[i].id === id) return cards[i];
    return null;
  }

  function dueCards() {
    var now = Date.now();
    return cards.filter(function (c) {
      var s = state.cards[c.id];
      return !s || s.dueAt <= now;
    }).sort(function (a, b) {
      var sa = state.cards[a.id], sb = state.cards[b.id];
      return (sa ? sa.dueAt : 0) - (sb ? sb.dueAt : 0);
    });
  }
  function learnedCards() {
    return cards.filter(function (c) {
      var s = state.cards[c.id];
      return s && s.box >= 4;
    }).length;
  }

  /* ---------- DOM yardımcıları ---------- */
  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (kid) {
      if (kid) node.appendChild(typeof kid === "string" ? document.createTextNode(kid) : kid);
    });
    return node;
  }

  var TR = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
  function norm(s) {
    return String(s).toLocaleLowerCase("tr").split("").map(function (ch) { return TR[ch] || ch; }).join("").trim();
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }

  var ICONS = {
    bugun: icon('<path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    dersler: icon('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>'),
    tarih: icon('<path d="M3 21h18M5 21V10m4.5 11V10M14.5 21V10M19 21V10M3 10h18L12 3z"/>'),
    calis: icon('<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>'),
    ara: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')
  };
  var CHECK = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4 10-10"/></svg>';

  /* ---------- yönlendirme ---------- */
  var route = {
    tab: "bugun", lesson: null, histTab: "cizelge", era: "hepsi",
    query: "", open: null, study: "kartlar"
  };
  var view = document.getElementById("view");

  var TABS = [
    { id: "bugun", label: "Bugün" },
    { id: "dersler", label: "Dersler" },
    { id: "tarih", label: "Tarih" },
    { id: "calis", label: "Çalış" },
    { id: "ara", label: "Ara" }
  ];

  function go(tab, sub) {
    route.tab = tab;
    route.lesson = null;
    if (sub) route.study = sub;
    window.scrollTo(0, 0);
    render();
  }

  function openLesson(id) {
    if (!lessonById[id]) return;
    route.tab = "dersler";
    route.lesson = id;
    var e = state.lessons[id] || { read: false, best: 0, count: 0 };
    e.read = true;
    state.lessons[id] = e;
    state.last = id;
    save();
    window.scrollTo(0, 0);
    render();
  }

  function head(eyebrow, title, sub) {
    document.getElementById("eyebrow").textContent = eyebrow;
    document.getElementById("title").textContent = title;
    var s = document.getElementById("subtitle");
    s.textContent = sub || "";
    s.style.display = sub ? "" : "none";
  }

  function render() {
    view.textContent = "";
    if (route.lesson) renderLesson();
    else if (route.tab === "bugun") renderHome();
    else if (route.tab === "dersler") renderLessons();
    else if (route.tab === "tarih") renderHistory();
    else if (route.tab === "calis") renderStudy();
    else renderSearch();
    renderTabs();
  }

  function renderTabs() {
    var ul = document.getElementById("tabs");
    ul.textContent = "";
    TABS.forEach(function (t) {
      var btn = el("button", {
        type: "button",
        "aria-current": route.tab === t.id ? "page" : null,
        onclick: function () { go(t.id); }
      });
      btn.innerHTML = ICONS[t.id] + "<span>" + t.label + "</span>";
      if (t.id === "calis") {
        var due = dueCards().length;
        if (due > 0) btn.appendChild(el("span", { class: "dot", "aria-hidden": "true" }));
      }
      ul.appendChild(el("li", null, [btn]));
    });
  }

  function segmented(items, current, onPick) {
    var box = el("div", { class: "seg" });
    items.forEach(function (pair) {
      box.appendChild(el("button", {
        type: "button",
        class: "seg-btn" + (current === pair[0] ? " on" : ""),
        "aria-pressed": current === pair[0] ? "true" : "false",
        text: pair[1],
        onclick: function () { onPick(pair[0]); }
      }));
    });
    return box;
  }

  function meter(pct, color) {
    return el("div", { class: "meter" }, [
      el("i", { style: "width:" + Math.max(0, Math.min(100, pct)) + "%" + (color ? ";background:" + color : "") })
    ]);
  }

  /* ---------- Bugün ---------- */
  function renderHome() {
    var ids = orderedLessons.map(function (l) { return l.id; });
    var done = doneCount(ids);
    var pct = Math.round((done / ids.length) * 100);
    var pending = orderedLessons.find(function (l) { return !lessonDone(l.id); });
    var resume = pending || lessonById[state.last] || orderedLessons[0];
    var due = dueCards().length;
    var goal = state.prefs.goal;
    var todayN = todayCount();
    var streak = streakNow();
    var term = D.glossary[dayIndex() % D.glossary.length];

    head("İktisat Defteri", "Bilimi ve tarihi bir arada",
      "Kavramları örneklerle öğren, grafiklerle sına, düşünce tarihini zaman çizelgesinde izle.");

    var goalPct = Math.round((Math.min(todayN, goal) / goal) * 100);
    var daily = el("section", { class: "card stack" }, [
      el("div", { class: "row" }, [
        el("div", null, [
          el("p", { class: "label", text: "Bugünün hedefi" }),
          el("p", { class: "num big", text: todayN + " / " + goal })
        ]),
        el("div", { class: "center" }, [
          el("p", { class: "num big", style: "color:var(--accent)", text: streak + "" }),
          el("p", { class: "label", style: "margin:0", text: streak === 1 ? "gün seri" : "gün seri" })
        ])
      ]),
      meter(goalPct),
      el("p", { class: "small muted", style: "margin:0",
        text: todayN >= goal
          ? "Günlük hedef tamam. Seriyi sürdürmek için yarın da bir soru ya da kart yeter."
          : "Her yanıtlanan soru ve çalışılan kart bir sayılır." })
    ]);

    var progress = el("section", { class: "card stack" }, [
      el("div", { class: "row" }, [
        el("div", null, [
          el("p", { class: "label", text: "İlerleme" }),
          el("p", { class: "num big", text: done + " / " + ids.length + " ders" })
        ]),
        el("p", { class: "num big", style: "color:var(--accent)", text: "%" + pct })
      ]),
      meter(pct),
      el("p", { class: "small muted", style: "margin:0",
        text: "Bir ders, sınavının en az üçte ikisini doğru yanıtlayınca tamamlanmış sayılır." }),
      el("button", { class: "block resume", onclick: function () { openLesson(resume.id); } }, [
        el("span", { class: "label", style: "color:var(--accent)",
          text: done === 0 ? "Buradan başla" : "Kaldığın yerden devam et" }),
        el("span", { class: "resume-title", text: resume.title })
      ])
    ]);

    var review = el("section", { class: "card row" }, [
      el("div", null, [
        el("p", { class: "label", text: "Bugünün tekrarı" }),
        el("p", { class: "small muted", style: "margin:.25rem 0 0",
          text: due > 0
            ? Math.min(due, state.prefs.limit) + " kart hazır · " + learnedCards() + "/" + cards.length + " kart öğrenildi"
            : "Bugünlük tekrar yok. Yarın yeni kartlar açılır." })
      ]),
      el("button", { class: "btn", text: due > 0 ? "Başla" : "Deste",
        onclick: function () { go("calis", "kartlar"); } })
    ]);

    var quickExam = el("section", { class: "card row" }, [
      el("div", null, [
        el("p", { class: "label", text: "Deneme sınavı" }),
        el("p", { class: "small muted", style: "margin:.25rem 0 0",
          text: allQuestions.length + " soruluk havuzdan karışık sınav. Yanlışların ayrı bir havuzda birikir." })
      ]),
      el("button", { class: "btn ghost", text: "Sınav",
        onclick: function () { go("calis", "sinav"); } })
    ]);

    var mods = el("section", { class: "stack" }, [el("p", { class: "label", text: "Modüller" })].concat(
      D.modules.map(function (m) {
        var mids = moduleLessons(m.id).map(function (l) { return l.id; });
        var mp = Math.round((doneCount(mids) / mids.length) * 100);
        return el("button", { class: "block card", onclick: function () { go("dersler"); } }, [
          el("div", { class: "row", style: "align-items:baseline" }, [
            el("h2", { text: m.title }),
            el("span", { class: "num small", style: "color:" + moduleColor[m.id], text: "%" + mp })
          ]),
          el("p", { class: "small muted", style: "margin:.1rem 0 .7rem", text: m.description }),
          meter(mp, moduleColor[m.id]),
          el("p", { class: "small muted", style: "margin:.5rem 0 0", text: mids.length + " ders" })
        ]);
      })
    ));

    var termCard = el("section", { class: "card" }, [
      el("p", { class: "label", style: "color:var(--accent)", text: "Günün kavramı" }),
      el("h2", { style: "margin-top:.35rem", text: term.term }),
      el("p", { class: "small muted", style: "margin:.2rem 0 0", text: term.definition }),
      term.lessonId ? el("button", { class: "btn quiet", text: "İlgili ders →",
        onclick: function () { openLesson(term.lessonId); } }) : null
    ]);

    var statsLink = el("button", { class: "block card row", onclick: function () { go("calis", "istatistik"); } }, [
      el("div", null, [
        el("p", { class: "label", text: "İstatistikler" }),
        el("p", { class: "small muted", style: "margin:.25rem 0 0", text: "Doğruluk oranın, zayıf konuların ve çalışma geçmişin." })
      ]),
      el("span", { class: "chev", text: "→" })
    ]);

    view.appendChild(el("div", { class: "stack" }, [daily, progress, review, quickExam, mods, termCard, statsLink]));
  }

  function dayIndex() {
    var now = new Date();
    return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / DAY);
  }

  /* ---------- Dersler ---------- */
  function renderLessons() {
    head("Müfredat", "Dersler", D.lessons.length + " ders, " + D.modules.length + " modül. Sırayla ilerle ya da istediğin dersten başla.");

    var out = el("div", { class: "stack", style: "gap:1.8rem" });
    D.modules.forEach(function (m) {
      var list = moduleLessons(m.id);
      var section = el("section", null, [
        el("h2", { text: m.title }),
        el("p", { class: "small muted", style: "margin:0 0 .7rem", text: m.description })
      ]);
      var ul = el("ul", { class: "plain card", style: "padding:.2rem 1.1rem" });
      list.forEach(function (l) {
        var done = lessonDone(l.id);
        var tick = el("span", { class: "tick" + (done ? " done" : "") });
        if (done) tick.innerHTML = CHECK;
        var hasChart = l.sections.some(function (s) { return s.kind === "chart"; });
        ul.appendChild(el("li", null, [
          el("button", { class: "block lesson-row", onclick: function () { openLesson(l.id); } }, [
            tick,
            el("span", null, [
              el("span", { class: "lesson-title", text: l.title }),
              el("span", { class: "meta", style: "display:block;margin-top:.15rem",
                text: l.minutes + " dk · " + l.quiz.length + " soru" + (hasChart ? " · grafik" : "") + (done ? " · tamamlandı" : "") })
            ])
          ])
        ]));
      });
      section.appendChild(ul);
      out.appendChild(section);
    });
    view.appendChild(out);
  }

  /* ---------- Ders ---------- */
  function renderLesson() {
    var lesson = lessonById[route.lesson];
    var mod = D.modules.find(function (m) { return m.id === lesson.moduleId; });
    var idx = orderedLessons.findIndex(function (l) { return l.id === lesson.id; });

    head(mod.title, lesson.title, lesson.subtitle);

    var back = el("button", { class: "btn quiet", text: "← Dersler",
      onclick: function () { go("dersler"); } });

    var chips = el("div", { class: "chips" },
      [el("span", { class: "chip", text: lesson.minutes + " dk" })].concat(
        lesson.keyTerms.map(function (t) { return el("span", { class: "chip", text: t }); })
      ));

    var prose = el("div", { class: "prose" });
    lesson.sections.forEach(function (s) {
      if (s.kind === "text") {
        if (s.title) prose.appendChild(el("h2", { text: s.title }));
        prose.appendChild(el("p", { text: s.body }));
      } else if (s.kind === "list") {
        prose.appendChild(el("h2", { text: s.title }));
        var ul = el("ul");
        s.items.forEach(function (i) { ul.appendChild(el("li", { text: i })); });
        prose.appendChild(ul);
      } else if (s.kind === "formula") {
        prose.appendChild(el("div", { class: "formula" }, [
          el("p", { class: "label", style: "margin:0", text: s.title }),
          el("p", { class: "expr", text: s.expression }),
          el("p", { class: "note", style: "margin:0", text: s.note })
        ]));
      } else if (s.kind === "example") {
        prose.appendChild(el("div", { class: "example" }, [
          el("p", { class: "label", style: "margin:0", text: s.title }),
          el("p", { style: "margin:.35rem 0 0", text: s.body })
        ]));
      } else if (s.kind === "quote") {
        prose.appendChild(el("blockquote", null, [
          el("p", { style: "margin:0 0 .3rem", text: "“" + s.text + "”" }),
          el("footer", { text: s.source })
        ]));
      } else if (s.kind === "chart") {
        var c = chartBlock(s.chartId);
        if (c) prose.appendChild(c);
      }
    });

    view.appendChild(el("div", null, [back, chips, prose, quizBlock(lesson), navBlock(idx)]));
  }

  function recordQuestion(lesson, q, chosen) {
    var key = lesson.id + ":" + q.id;
    var st = state.qstats[key] || { ok: 0, no: 0 };
    if (chosen === q.answerIndex) { st.ok += 1; delete state.wrong[key]; }
    else { st.no += 1; state.wrong[key] = (state.wrong[key] || 0) + 1; }
    state.qstats[key] = st;
    touch(1);
  }

  function quizBlock(lesson) {
    var answers = {};
    var wrap = el("section", { style: "margin-top:2.2rem" });

    function paint() {
      wrap.textContent = "";
      var answered = Object.keys(answers).length;
      var score = lesson.quiz.filter(function (q) { return answers[q.id] === q.answerIndex; }).length;

      wrap.appendChild(el("div", { class: "row", style: "margin-bottom:.9rem" }, [
        el("h2", { text: "Kendini sına" }),
        el("span", { class: "num small muted", text: answered + "/" + lesson.quiz.length })
      ]));

      lesson.quiz.forEach(function (q, qi) {
        var chosen = answers[q.id];
        var card = el("div", { class: "card", style: "margin-bottom:.8rem" }, [
          el("p", { class: "q-prompt", text: (qi + 1) + ". " + q.prompt })
        ]);
        q.options.forEach(function (opt, oi) {
          var isRight = oi === q.answerIndex;
          var reveal = chosen !== undefined && (isRight || oi === chosen);
          card.appendChild(el("button", {
            class: "opt" + (reveal ? (isRight ? " ok" : " no") : ""),
            disabled: chosen !== undefined ? "" : null,
            onclick: function () {
              if (answers[q.id] !== undefined) return;
              answers[q.id] = oi;
              recordQuestion(lesson, q, oi);
              if (Object.keys(answers).length === lesson.quiz.length) {
                var sc = lesson.quiz.filter(function (x) { return answers[x.id] === x.answerIndex; }).length;
                var e = state.lessons[lesson.id] || { read: true, best: 0, count: 0 };
                e.read = true;
                e.best = Math.max(e.best || 0, sc);
                e.count = lesson.quiz.length;
                state.lessons[lesson.id] = e;
              }
              save();
              paint();
            }
          }, [
            el("span", { class: "mark", text: reveal ? (isRight ? "✓" : "✕") : "·" }),
            el("span", { text: opt })
          ]));
        });
        if (chosen !== undefined) card.appendChild(el("p", { class: "why", text: q.explanation }));
        wrap.appendChild(card);
      });

      if (answered === lesson.quiz.length) {
        wrap.appendChild(el("div", { class: "card row" }, [
          el("p", { style: "margin:0" }, [
            el("strong", { class: "num", text: score + "/" + lesson.quiz.length + " doğru. " }),
            el("span", { class: "muted small",
              text: score / lesson.quiz.length >= PASS ? "Ders tamamlandı." : "Tamamlanması için üçte iki gerekiyor." })
          ]),
          el("button", { class: "btn ghost", text: "Tekrar", onclick: function () { answers = {}; paint(); } })
        ]));
      }
    }

    paint();
    return wrap;
  }

  function navBlock(idx) {
    var prev = orderedLessons[idx - 1];
    var next = orderedLessons[idx + 1];
    var row = el("div", { class: "navrow" });
    if (prev) row.appendChild(el("button", { class: "block card", style: "flex:1",
      onclick: function () { openLesson(prev.id); } }, [
      el("span", { class: "label", text: "← Önceki" }),
      el("span", { class: "nav-title", text: prev.title })
    ]));
    if (next) row.appendChild(el("button", { class: "block card", style: "flex:1;text-align:right",
      onclick: function () { openLesson(next.id); } }, [
      el("span", { class: "label", style: "color:var(--accent)", text: "Sonraki →" }),
      el("span", { class: "nav-title", text: next.title })
    ]));
    return row;
  }

  /* ---------- Tarih ---------- */
  function renderHistory() {
    head("İktisat tarihi", "Fikirler ve kırılmalar",
      "Aristoteles'ten bugüne düşünce tarihi ve onu değiştiren krizler.");

    view.appendChild(segmented(
      [["cizelge", "Zaman çizelgesi"], ["dusunurler", "Düşünürler"]],
      route.histTab,
      function (v) { route.histTab = v; render(); }
    ));

    if (route.histTab === "cizelge") {
      var eras = [["hepsi", "Tümü"]].concat(Object.keys(D.eraLabels).map(function (k) { return [k, D.eraLabels[k]]; }));
      var filters = el("div", { class: "chips", style: "margin-top:1rem" });
      eras.forEach(function (pair) {
        filters.appendChild(el("button", {
          type: "button",
          class: "chip tap" + (route.era === pair[0] ? " on" : ""),
          text: pair[1],
          onclick: function () { route.era = pair[0]; render(); }
        }));
      });
      view.appendChild(filters);

      var ol = el("ol", { class: "tl" });
      D.timeline.filter(function (e) { return route.era === "hepsi" || e.era === route.era; })
        .forEach(function (e) {
          var thinker = e.thinkerId && D.thinkers.find(function (t) { return t.id === e.thinkerId; });
          ol.appendChild(el("li", null, [
            el("p", { class: "year", style: "margin:0", text: e.yearLabel }),
            el("h3", { style: "margin:.1rem 0 .2rem", text: e.title }),
            el("p", { class: "small muted", style: "margin:0", text: e.body }),
            thinker ? el("p", { style: "margin:.4rem 0 0" }, [el("span", { class: "chip", text: thinker.name })]) : null
          ]));
        });
      view.appendChild(ol);
    } else {
      var list = el("ul", { class: "plain stack", style: "margin-top:1rem;gap:.7rem" });
      D.thinkers.forEach(function (t) {
        list.appendChild(thinkerCard(t));
      });
      view.appendChild(list);
    }
  }

  function thinkerCard(t) {
    var open = route.open === t.id;
    var card = el("li", { class: "card" }, [
      el("button", { class: "block", "aria-expanded": open ? "true" : "false",
        onclick: function () { route.open = open ? null : t.id; render(); } }, [
        el("span", { style: "display:flex;gap:.5rem;align-items:baseline;flex-wrap:wrap" }, [
          el("span", { class: "thinker-name", text: t.name }),
          el("span", { class: "num small muted", text: t.lifespan })
        ]),
        el("span", { class: "small muted", style: "display:block;margin-top:.2rem", text: t.oneLiner })
      ])
    ]);
    if (open) {
      var body = el("div", { style: "margin-top:.8rem" }, [el("span", { class: "chip", text: t.school })]);
      var ul = el("ul", { style: "margin:.7rem 0 0;padding-left:1.1rem" });
      t.contributions.forEach(function (c) { ul.appendChild(el("li", { class: "small", style: "margin-bottom:.35rem", text: c })); });
      body.appendChild(ul);
      if (t.quote) body.appendChild(el("blockquote", { style: "margin-top:.8rem;border-color:var(--tarih)" }, [
        el("p", { class: "small", style: "margin:0", text: "“" + t.quote.text + "”" }),
        el("footer", { text: t.quote.source })
      ]));
      if (t.lessonId) body.appendChild(el("button", { class: "btn quiet", text: "İlgili ders →",
        onclick: function () { openLesson(t.lessonId); } }));
      card.appendChild(body);
    }
    return card;
  }
