  /* ================= Çalış ================= */

  var session = null, pos = 0, revealed = false, reviewed = 0, typedValue = "", typedResult = null;
  var exam = null;

  function renderStudy() {
    head("Çalışma", "Çalış", null);
    view.appendChild(segmented(
      [["kartlar", "Kartlar"], ["sinav", "Sınav"], ["istatistik", "İstatistik"], ["ayarlar", "Ayarlar"]],
      route.study,
      function (v) { route.study = v; window.scrollTo(0, 0); render(); }
    ));
    var box = el("div", { style: "margin-top:1.1rem" });
    view.appendChild(box);
    if (route.study === "kartlar") renderCards(box);
    else if (route.study === "sinav") renderExam(box);
    else if (route.study === "istatistik") renderStats(box);
    else renderSettings(box);
  }

  /* ---------- Kartlar ---------- */
  function buildSession() {
    var due = dueCards().slice(0, state.prefs.limit);
    session = due.map(function (c) {
      var flip = state.prefs.typed ? true
        : state.prefs.dir === "geri" ? true
          : state.prefs.dir === "karisik" ? Math.random() < 0.5 : false;
      return { id: c.id, flip: flip };
    });
    pos = 0; revealed = false; reviewed = 0; typedValue = ""; typedResult = null;
  }

  function renderCards(box) {
    if (!session) buildSession();
    var item = session[pos];
    var card = item && cardById(item.id);

    if (!card) {
      var learned = learnedCards();
      var next = dueCards().length;
      box.appendChild(el("div", { class: "card center stack" }, [
        el("p", { class: "num", style: "font-size:2rem;font-weight:600;margin:0;color:var(--accent)",
          text: learned + "/" + cards.length }),
        el("h2", { style: "margin:0", text: reviewed > 0 ? "Tekrar tamamlandı" : "Bugünlük tekrar yok" }),
        el("p", { class: "small muted", style: "margin:0",
          text: reviewed > 0
            ? "Bu oturumda " + reviewed + " kart çalıştın. Doğru bilinenler 1, 3, 7 ve 21 gün sonra dönecek."
            : "Kartlar aralıklı tekrar takvimine göre açılır. Yarın yeniden bak." }),
        next > 0 ? el("button", { class: "btn", text: "Yeni oturum",
          onclick: function () { session = null; render(); } }) : null,
        el("button", { class: "btn ghost", text: "Derslere dön", onclick: function () { go("dersler"); } })
      ]));
      return;
    }

    var front = item.flip ? card.back : card.front;
    var back = item.flip ? card.front : card.back;

    box.appendChild(el("div", { class: "row", style: "margin-bottom:.8rem" }, [
      el("span", { class: "chip", text: card.kind + (item.flip ? " · ters" : "") }),
      el("span", { class: "num small muted", text: (pos + 1) + " / " + session.length })
    ]));

    var face = el("div", { class: "card flash" }, [
      el("p", { class: item.flip ? "back big-back" : "front", text: front }),
      revealed ? el("p", { class: item.flip ? "front" : "back", text: back }) : null
    ]);
    box.appendChild(face);

    if (state.prefs.typed && !revealed) {
      var inp = el("input", { type: "text", class: "typed", placeholder: "Kavramı yaz",
        "aria-label": "Cevabını yaz", value: typedValue, autocomplete: "off", autocapitalize: "off" });
      inp.addEventListener("input", function (e) { typedValue = e.target.value; });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") checkTyped(back); });
      box.appendChild(inp);
      box.appendChild(el("button", { class: "btn wide", text: "Kontrol et",
        onclick: function () { checkTyped(back); } }));
    } else if (!revealed) {
      box.appendChild(el("button", { class: "btn wide", text: "Cevabı göster",
        onclick: function () { revealed = true; render(); } }));
    } else {
      if (typedResult) {
        box.appendChild(el("p", { class: typedResult.ok ? "typed-ok" : "typed-no",
          text: typedResult.ok ? "Doğru: " + typedValue : "Yazdığın: " + (typedValue || "—") }));
      }
      box.appendChild(el("div", { class: "grid2" }, [
        el("button", { class: "btn ghost danger", text: "✕  Bilemedim", onclick: function () { answerCard(false); } }),
        el("button", { class: "btn", text: "✓  Bildim", onclick: function () { answerCard(true); } })
      ]));
    }

    if (card.lesson) box.appendChild(el("button", { class: "btn quiet", text: "İlgili ders →",
      onclick: function () { openLesson(card.lesson); } }));
  }

  function checkTyped(expected) {
    var a = norm(typedValue), b = norm(expected);
    var ok = a.length > 1 && (a === b || (b.indexOf(a) === 0 && a.length >= b.length - 2));
    typedResult = { ok: ok };
    revealed = true;
    render();
  }

  function answerCard(ok) {
    var id = session[pos].id;
    var s = state.cards[id] || { box: 1, dueAt: 0, seen: 0, correct: 0 };
    var box = ok ? Math.min(s.box + 1, 5) : 1;
    state.cards[id] = {
      box: box,
      dueAt: Date.now() + BOX_DAYS[box - 1] * DAY,
      seen: s.seen + 1,
      correct: s.correct + (ok ? 1 : 0)
    };
    reviewed += 1; pos += 1; revealed = false; typedValue = ""; typedResult = null;
    touch(1);
    render();
  }

  /* ---------- Sınav ---------- */
  function examPool(scope) {
    if (scope === "yanlis") {
      return Object.keys(state.wrong).map(function (k) { return questionByKey[k]; }).filter(Boolean);
    }
    if (scope === "eksik") {
      return allQuestions.filter(function (x) { return !lessonDone(x.lesson.id); });
    }
    if (scope === "hepsi") return allQuestions.slice();
    return allQuestions.filter(function (x) { return x.lesson.moduleId === scope; });
  }

  function renderExam(box) {
    if (exam && !exam.done) return examRun(box);
    if (exam && exam.done) return examResult(box);

    var scope = "hepsi", count = 10;
    var wrongN = Object.keys(state.wrong).length;

    var scopes = [["hepsi", "Tüm müfredat"], ["eksik", "Tamamlanmamış dersler"]]
      .concat(D.modules.map(function (m) { return [m.id, m.title]; }));
    if (wrongN > 0) scopes.push(["yanlis", "Yanlışlarım (" + wrongN + ")"]);

    var info = el("p", { class: "small muted", style: "margin:.8rem 0 0" });
    function updateInfo() {
      var n = examPool(scope).length;
      info.textContent = n === 0
        ? "Bu kapsamda soru yok."
        : n + " soruluk havuzdan " + Math.min(count, n) + " soru karışık sırayla sorulacak.";
    }

    var scopeBox = el("div", { class: "pills" });
    scopes.forEach(function (pair) {
      scopeBox.appendChild(el("button", {
        type: "button", class: "chip tap" + (scope === pair[0] ? " on" : ""), text: pair[1],
        onclick: function (e) {
          scope = pair[0];
          Array.prototype.forEach.call(scopeBox.children, function (ch, i) {
            ch.className = "chip tap" + (scopes[i][0] === scope ? " on" : "");
          });
          updateInfo();
        }
      }));
    });

    var countBox = el("div", { class: "pills" });
    [5, 10, 20, 40].forEach(function (n) {
      countBox.appendChild(el("button", {
        type: "button", class: "chip tap" + (count === n ? " on" : ""), text: n + " soru",
        onclick: function () {
          count = n;
          Array.prototype.forEach.call(countBox.children, function (ch, i) {
            ch.className = "chip tap" + ([5, 10, 20, 40][i] === count ? " on" : "");
          });
          updateInfo();
        }
      }));
    });

    updateInfo();

    box.appendChild(el("div", { class: "card stack" }, [
      el("p", { class: "label", text: "Kapsam" }), scopeBox,
      el("p", { class: "label", style: "margin-top:.5rem", text: "Soru sayısı" }), countBox,
      info,
      el("button", { class: "btn wide", text: "Sınavı başlat", onclick: function () {
        var pool = examPool(scope);
        if (!pool.length) return;
        exam = { items: shuffle(pool).slice(0, Math.min(count, pool.length)), i: 0, answers: {}, scope: scope, done: false };
        window.scrollTo(0, 0);
        render();
      } })
    ]));

    if (state.exams.length) {
      var hist = el("section", { style: "margin-top:1.6rem" }, [el("p", { class: "label", text: "Son sınavlar" })]);
      var ul = el("ul", { class: "plain card", style: "padding:.2rem 1.1rem;margin-top:.5rem" });
      state.exams.slice(-5).reverse().forEach(function (e) {
        ul.appendChild(el("li", { class: "hist-row" }, [
          el("span", { class: "small", text: scopeLabel(e.scope) }),
          el("span", { class: "num small", style: "color:" + (e.correct / e.total >= PASS ? "var(--ok)" : "var(--no)"),
            text: e.correct + "/" + e.total })
        ]));
      });
      hist.appendChild(ul);
      box.appendChild(hist);
    }
  }

  function scopeLabel(s) {
    if (s === "hepsi") return "Tüm müfredat";
    if (s === "eksik") return "Tamamlanmamış dersler";
    if (s === "yanlis") return "Yanlışlarım";
    var m = D.modules.find(function (x) { return x.id === s; });
    return m ? m.title : s;
  }

  function examRun(box) {
    var it = exam.items[exam.i];
    var chosen = exam.answers[it.key];
    var pct = Math.round((exam.i / exam.items.length) * 100);

    box.appendChild(el("div", { class: "row", style: "margin-bottom:.5rem" }, [
      el("span", { class: "num small muted", text: (exam.i + 1) + " / " + exam.items.length }),
      el("button", { class: "btn quiet small", text: "Bitir", onclick: function () { finishExam(); } })
    ]));
    box.appendChild(meter(pct));

    var card = el("div", { class: "card", style: "margin-top:1rem" }, [
      el("p", { class: "label", style: "color:var(--accent)", text: it.lesson.title }),
      el("p", { class: "q-prompt", style: "margin-top:.5rem", text: it.q.prompt })
    ]);
    it.q.options.forEach(function (opt, oi) {
      var isRight = oi === it.q.answerIndex;
      var reveal = chosen !== undefined && (isRight || oi === chosen);
      card.appendChild(el("button", {
        class: "opt" + (reveal ? (isRight ? " ok" : " no") : ""),
        disabled: chosen !== undefined ? "" : null,
        onclick: function () {
          if (exam.answers[it.key] !== undefined) return;
          exam.answers[it.key] = oi;
          recordQuestion(it.lesson, it.q, oi);
          save();
          render();
        }
      }, [
        el("span", { class: "mark", text: reveal ? (isRight ? "✓" : "✕") : "·" }),
        el("span", { text: opt })
      ]));
    });
    if (chosen !== undefined) card.appendChild(el("p", { class: "why", text: it.q.explanation }));
    box.appendChild(card);

    if (chosen !== undefined) {
      box.appendChild(el("button", {
        class: "btn wide", text: exam.i + 1 < exam.items.length ? "Sonraki soru" : "Sınavı bitir",
        onclick: function () {
          if (exam.i + 1 < exam.items.length) { exam.i += 1; window.scrollTo(0, 0); render(); }
          else finishExam();
        }
      }));
    }
  }

  function finishExam() {
    var answered = exam.items.filter(function (x) { return exam.answers[x.key] !== undefined; });
    var correct = answered.filter(function (x) { return exam.answers[x.key] === x.q.answerIndex; }).length;
    exam.done = true;
    exam.stats = { total: answered.length, correct: correct };
    if (answered.length) {
      state.exams.push({ at: Date.now(), scope: exam.scope, total: answered.length, correct: correct });
      if (state.exams.length > 20) state.exams = state.exams.slice(-20);
      save();
    }
    window.scrollTo(0, 0);
    render();
  }

  function examResult(box) {
    var st = exam.stats;
    var ratio = st.total ? st.correct / st.total : 0;
    var wrongs = exam.items.filter(function (x) {
      return exam.answers[x.key] !== undefined && exam.answers[x.key] !== x.q.answerIndex;
    });

    box.appendChild(el("div", { class: "card center stack" }, [
      el("p", { class: "num", style: "font-size:2.4rem;font-weight:600;margin:0;color:" + (ratio >= PASS ? "var(--ok)" : "var(--no)"),
        text: st.correct + "/" + st.total }),
      el("h2", { style: "margin:0", text: ratio >= PASS ? "Geçtin" : "Biraz daha tekrar gerek" }),
      el("p", { class: "small muted", style: "margin:0",
        text: "Doğruluk %" + Math.round(ratio * 100) + " · Kapsam: " + scopeLabel(exam.scope) }),
      el("div", { class: "grid2", style: "width:100%" }, [
        el("button", { class: "btn ghost", text: "Yeni sınav", onclick: function () { exam = null; render(); } }),
        wrongs.length
          ? el("button", { class: "btn", text: "Yanlışları çöz", onclick: function () {
              exam = { items: shuffle(wrongs), i: 0, answers: {}, scope: "yanlis", done: false };
              window.scrollTo(0, 0); render();
            } })
          : el("button", { class: "btn", text: "Kartlara geç", onclick: function () { exam = null; go("calis", "kartlar"); } })
      ])
    ]));

    if (wrongs.length) {
      var sec = el("section", { style: "margin-top:1.6rem" }, [
        el("p", { class: "label", text: "Yanlış yanıtladıkların" }),
        el("p", { class: "small muted", style: "margin:.3rem 0 .8rem",
          text: "Bunlar yanlışlar havuzuna eklendi; doğru yanıtladığında havuzdan çıkar." })
      ]);
      wrongs.forEach(function (x) {
        sec.appendChild(el("div", { class: "card", style: "margin-bottom:.7rem" }, [
          el("p", { class: "q-prompt", text: x.q.prompt }),
          el("p", { class: "small", style: "margin:.5rem 0 0;color:var(--ok)", text: "Doğru: " + x.q.options[x.q.answerIndex] }),
          el("p", { class: "why", style: "margin-top:.5rem", text: x.q.explanation }),
          el("button", { class: "btn quiet", text: x.lesson.title + " →",
            onclick: function () { exam = null; openLesson(x.lesson.id); } })
        ]));
      });
      box.appendChild(sec);
    }
  }

  /* ---------- İstatistik ---------- */
  function renderStats(box) {
    var ids = orderedLessons.map(function (l) { return l.id; });
    var done = doneCount(ids);
    var qs = state.qstats || {};
    var ok = 0, no = 0;
    Object.keys(qs).forEach(function (k) { ok += qs[k].ok || 0; no += qs[k].no || 0; });
    var acc = ok + no ? Math.round((ok / (ok + no)) * 100) : null;
    var studyDays = Object.keys(state.days).length;
    var totalActs = Object.keys(state.days).reduce(function (a, k) { return a + state.days[k]; }, 0);

    box.appendChild(el("div", { class: "stat-grid" }, [
      statTile(streakNow() + "", "gün seri", "var(--accent)"),
      statTile(state.streak.best + "", "en uzun seri"),
      statTile(done + "/" + ids.length, "ders tamam"),
      statTile(acc === null ? "—" : "%" + acc, "soru doğruluğu", acc === null ? null : (acc >= 67 ? "var(--ok)" : "var(--no)")),
      statTile(learnedCards() + "", "kart öğrenildi"),
      statTile(studyDays + "", "çalışma günü")
    ]));

    /* aktivite ızgarası */
    var grid = el("div", { class: "heat" });
    var i, maxV = 1;
    for (i = 27; i >= 0; i--) { var v = state.days[shiftKey(-i)] || 0; if (v > maxV) maxV = v; }
    for (i = 27; i >= 0; i--) {
      var key = shiftKey(-i), val = state.days[key] || 0;
      var lvl = val === 0 ? 0 : val >= state.prefs.goal ? 4 : Math.max(1, Math.ceil((val / state.prefs.goal) * 3));
      grid.appendChild(el("span", { class: "heat-cell l" + lvl, title: key + ": " + val }));
    }
    box.appendChild(el("section", { class: "card", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Son 28 gün" }),
      grid,
      el("p", { class: "small muted", style: "margin:.6rem 0 0",
        text: "Toplam " + totalActs + " çalışma hareketi. Koyu kareler günlük hedefin tamamlandığı günlerdir." })
    ]));

    /* modül ilerlemesi */
    var mods = el("section", { class: "card stack", style: "margin-top:1.1rem" }, [el("p", { class: "label", text: "Modül ilerlemesi" })]);
    D.modules.forEach(function (m) {
      var mids = moduleLessons(m.id).map(function (l) { return l.id; });
      var mp = Math.round((doneCount(mids) / mids.length) * 100);
      mods.appendChild(el("div", null, [
        el("div", { class: "row", style: "margin-bottom:.3rem" }, [
          el("span", { class: "small", text: m.title }),
          el("span", { class: "num small", style: "color:" + moduleColor[m.id], text: doneCount(mids) + "/" + mids.length })
        ]),
        meter(mp, moduleColor[m.id])
      ]));
    });
    box.appendChild(mods);

    /* zayıf konular */
    var byLesson = {};
    Object.keys(state.wrong).forEach(function (k) {
      var lid = k.split(":")[0];
      byLesson[lid] = (byLesson[lid] || 0) + state.wrong[k];
    });
    var weak = Object.keys(byLesson).filter(function (id) { return lessonById[id]; })
      .sort(function (a, b) { return byLesson[b] - byLesson[a]; }).slice(0, 5);

    var weakSec = el("section", { style: "margin-top:1.1rem" }, [el("p", { class: "label", text: "Zayıf konular" })]);
    if (!weak.length) {
      weakSec.appendChild(el("p", { class: "small muted card", style: "margin-top:.5rem",
        text: "Şu an yanlış havuzunda ders yok. Sınav çözdükçe zayıf konular burada listelenir." }));
    } else {
      var ul = el("ul", { class: "plain card", style: "padding:.2rem 1.1rem;margin-top:.5rem" });
      weak.forEach(function (id) {
        ul.appendChild(el("li", null, [
          el("button", { class: "block hist-row", onclick: function () { openLesson(id); } }, [
            el("span", { class: "small", text: lessonById[id].title }),
            el("span", { class: "num small", style: "color:var(--no)", text: byLesson[id] + " yanlış" })
          ])
        ]));
      });
      weakSec.appendChild(ul);
    }
    box.appendChild(weakSec);

    /* kart kutuları */
    var boxes = [0, 0, 0, 0, 0], untouched = 0;
    cards.forEach(function (c) {
      var s = state.cards[c.id];
      if (!s) untouched += 1; else boxes[s.box - 1] += 1;
    });
    var bar = el("div", { class: "boxes" });
    var peak = Math.max(1, Math.max.apply(null, boxes));
    boxes.forEach(function (n, idx) {
      bar.appendChild(el("div", { class: "box-col" }, [
        el("span", { class: "box-bar", style: "height:" + Math.max(3, (n / peak) * 88) + "px" }),
        el("span", { class: "num small muted", text: n + "" }),
        el("span", { class: "label", style: "font-size:.6rem", text: "K" + (idx + 1) })
      ]));
    });
    box.appendChild(el("section", { class: "card", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Kart kutuları" }),
      bar,
      el("p", { class: "small muted", style: "margin:.5rem 0 0",
        text: untouched + " kart henüz hiç çalışılmadı. Kutu numarası büyüdükçe kartın tekrar aralığı uzar." })
    ]));
  }

  function statTile(value, label, color) {
    return el("div", { class: "stat" }, [
      el("p", { class: "num stat-val", style: color ? "color:" + color : null, text: value }),
      el("p", { class: "label", style: "margin:0", text: label })
    ]);
  }

  /* ---------- Ayarlar ---------- */
  function renderSettings(box) {
    var goalOut = el("span", { class: "ctl-val num", text: state.prefs.goal + "" });
    var goal = el("input", { type: "range", min: 5, max: 40, step: 5, value: state.prefs.goal, "aria-label": "Günlük hedef" });
    goal.addEventListener("input", function (e) {
      state.prefs.goal = Number(e.target.value);
      goalOut.textContent = state.prefs.goal;
      save();
    });

    box.appendChild(el("section", { class: "card stack" }, [
      el("p", { class: "label", text: "Günlük hedef" }),
      el("div", { class: "ctl" }, [
        el("div", { class: "ctl-top" }, [el("span", { class: "ctl-label", text: "Günde kaç hareket" }), goalOut]),
        goal
      ]),
      el("p", { class: "small muted", style: "margin:0", text: "Her yanıtlanan soru ve çalışılan kart bir hareket sayılır." })
    ]));

    var dirBox = el("section", { class: "card stack", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Kart tekrarı" }),
      segmented([["ileri", "Kavram → tanım"], ["geri", "Tanım → kavram"], ["karisik", "Karışık"]],
        state.prefs.dir, function (v) { state.prefs.dir = v; session = null; save(); render(); }),
      toggleRow("Yazarak cevapla", "Tanımı görüp kavramı klavyeyle yazarsın; yanıt otomatik denetlenir.",
        state.prefs.typed, function (v) { state.prefs.typed = v; session = null; save(); render(); })
    ]);
    var limitBox = el("div", { class: "pills" });
    [10, 15, 20, 30].forEach(function (n) {
      limitBox.appendChild(el("button", {
        type: "button", class: "chip tap" + (state.prefs.limit === n ? " on" : ""), text: n + " kart",
        onclick: function () { state.prefs.limit = n; session = null; save(); render(); }
      }));
    });
    dirBox.appendChild(el("p", { class: "label", style: "margin-top:.4rem", text: "Oturum uzunluğu" }));
    dirBox.appendChild(limitBox);
    box.appendChild(dirBox);

    /* kendi kartların */
    var front = el("input", { type: "text", class: "typed", placeholder: "Ön yüz: kavram ya da soru", "aria-label": "Kart ön yüzü" });
    var back = el("textarea", { class: "typed", rows: "3", placeholder: "Arka yüz: tanım ya da cevap", "aria-label": "Kart arka yüzü" });
    var own = el("section", { class: "card stack", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Kendi kartların" }),
      front, back,
      el("button", { class: "btn wide", text: "Kart ekle", onclick: function () {
        var f = front.value.trim(), b = back.value.trim();
        if (!f || !b) return;
        state.custom.push({ id: "u-" + Date.now().toString(36) + Math.floor(Math.random() * 1000), front: f, back: b });
        save(); refreshDeck(); session = null; render();
      } })
    ]);
    if (state.custom.length) {
      var ul = el("ul", { class: "plain", style: "margin-top:.3rem" });
      state.custom.slice().reverse().forEach(function (c) {
        ul.appendChild(el("li", { class: "own-row" }, [
          el("span", { class: "small", text: c.front }),
          el("button", { class: "btn quiet danger small", text: "Sil", onclick: function () {
            state.custom = state.custom.filter(function (x) { return x.id !== c.id; });
            delete state.cards[c.id];
            save(); refreshDeck(); session = null; render();
          } })
        ]));
      });
      own.appendChild(ul);
    } else {
      own.appendChild(el("p", { class: "small muted", style: "margin:0",
        text: "Henüz kendi kartın yok. Eklediklerin aynı aralıklı tekrar takvimine girer." }));
    }
    box.appendChild(own);

    /* yedekleme */
    var ta = el("textarea", { class: "typed mono", rows: "4", "aria-label": "Yedek verisi",
      placeholder: "Buraya bir yedek yapıştırıp geri yükleyebilirsin" });
    var msg = el("p", { class: "small muted", style: "margin:.5rem 0 0" });
    box.appendChild(el("section", { class: "card stack", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Yedekle ve geri yükle" }),
      el("p", { class: "small muted", style: "margin:0",
        text: "İlerleme yalnızca bu cihazda ve bu tarayıcıda saklanır. Başka cihaza taşımak için yedeği kopyala." }),
      ta,
      el("div", { class: "grid2" }, [
        el("button", { class: "btn ghost", text: "Yedeği çıkar", onclick: function () {
          ta.value = JSON.stringify(state);
          ta.focus(); ta.select();
          msg.textContent = "Yedek metni hazır. Kopyalayıp güvenli bir yere kaydet.";
        } }),
        el("button", { class: "btn ghost", text: "Geri yükle", onclick: function () {
          try {
            var p = JSON.parse(ta.value);
            if (!p || typeof p !== "object" || (!p.lessons && !p.cards)) throw new Error("bad");
            if (!window.confirm("Mevcut ilerlemenin üzerine yazılsın mı?")) return;
            localStorage.setItem(KEY, JSON.stringify(p));
            state = load(); refreshDeck(); session = null; exam = null;
            msg.textContent = "Yedek geri yüklendi.";
            go("bugun");
          } catch (e) {
            msg.textContent = "Bu metin geçerli bir yedek değil.";
          }
        } })
      ]),
      msg
    ]));

    box.appendChild(el("section", { class: "card stack", style: "margin-top:1.1rem" }, [
      el("p", { class: "label", text: "Uygulama" }),
      el("p", { class: "small muted", style: "margin:0",
        text: "iPhone ve iPad'de Safari'de Paylaş menüsünden Ana Ekrana Ekle dersen tam ekran çalışır." }),
      el("button", { class: "btn ghost danger", text: "İlerlemeyi sıfırla", onclick: function () {
        if (!window.confirm("Tüm ilerleme, tekrar geçmişi ve kendi kartların silinsin mi?")) return;
        state = defaults();
        session = null; exam = null;
        save(); refreshDeck(); go("bugun");
      } })
    ]));
  }

  function toggleRow(title, desc, on, onChange) {
    var btn = el("button", {
      type: "button", class: "switch" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false",
      "aria-label": title, onclick: function () { onChange(!on); }
    }, [el("span", { class: "knob" })]);
    return el("div", { class: "row", style: "align-items:flex-start;gap:.9rem" }, [
      el("div", null, [
        el("p", { style: "margin:0;font-weight:600;font-size:.95rem", text: title }),
        el("p", { class: "small muted", style: "margin:.15rem 0 0", text: desc })
      ]),
      btn
    ]);
  }

  /* ================= Ara ================= */
  var lessonIndex = orderedLessons.map(function (l) {
    var parts = [l.title, l.subtitle].concat(l.keyTerms);
    l.sections.forEach(function (s) {
      if (s.title) parts.push(s.title);
      if (s.body) parts.push(s.body);
      if (s.text) parts.push(s.text);
      if (s.items) parts = parts.concat(s.items);
      if (s.note) parts.push(s.note);
    });
    return { lesson: l, hay: norm(parts.join(" · ")), raw: parts.join(" · ") };
  });

  function snippet(raw, q) {
    var h = norm(raw), i = h.indexOf(q);
    if (i < 0) return raw.slice(0, 90) + "…";
    var start = Math.max(0, i - 40), end = Math.min(raw.length, i + q.length + 60);
    return (start > 0 ? "…" : "") + raw.slice(start, end).trim() + (end < raw.length ? "…" : "");
  }

  function renderSearch() {
    head("Başvuru", "Ara", "Ders metinleri, kavramlar, düşünürler ve zaman çizelgesinde arar. Türkçe karakter kullanmadan da yazabilirsin.");

    var input = el("input", { type: "search", placeholder: "Kavram, düşünür ya da konu ara",
      "aria-label": "Uygulamada ara", value: route.query });
    var results = el("div", { style: "margin-top:.9rem" });

    function group(title, n) {
      return el("p", { class: "label", style: "margin:1.4rem 0 .5rem", text: title + " · " + n });
    }

    function paint() {
      var q = norm(route.query);
      results.textContent = "";

      if (!q) {
        results.appendChild(el("p", { class: "small muted", style: "margin:.6rem 0 0",
          text: "Sözlükteki " + D.glossary.length + " kavram aşağıda. Aramaya başlayınca dersler ve düşünürler de listelenir." }));
        var ul = el("ul", { class: "plain stack", style: "margin-top:.8rem" });
        D.glossary.forEach(function (g) { ul.appendChild(glossaryCard(g)); });
        results.appendChild(ul);
        return;
      }

      var gl = D.glossary.filter(function (g) { return norm(g.term).indexOf(q) >= 0 || norm(g.definition).indexOf(q) >= 0; });
      var th = D.thinkers.filter(function (t) {
        return norm(t.name).indexOf(q) >= 0 || norm(t.oneLiner).indexOf(q) >= 0 || norm(t.school).indexOf(q) >= 0;
      });
      var ls = lessonIndex.filter(function (x) { return x.hay.indexOf(q) >= 0; });
      var tl = D.timeline.filter(function (e) {
        return norm(e.title).indexOf(q) >= 0 || norm(e.body).indexOf(q) >= 0 || norm(e.yearLabel).indexOf(q) >= 0;
      });

      var total = gl.length + th.length + ls.length + tl.length;
      results.appendChild(el("p", { class: "small muted", style: "margin:.6rem 0 0", text: total + " sonuç" }));

      if (!total) {
        results.appendChild(el("p", { class: "card center small muted", style: "margin-top:.8rem",
          text: "Bu aramaya uyan sonuç yok. Farklı bir sözcük dene." }));
        return;
      }

      if (gl.length) {
        results.appendChild(group("Kavramlar", gl.length));
        var u1 = el("ul", { class: "plain stack" });
        gl.forEach(function (g) { u1.appendChild(glossaryCard(g)); });
        results.appendChild(u1);
      }
      if (ls.length) {
        results.appendChild(group("Dersler", ls.length));
        var u2 = el("ul", { class: "plain stack" });
        ls.forEach(function (x) {
          u2.appendChild(el("li", { class: "card" }, [
            el("button", { class: "block", onclick: function () { openLesson(x.lesson.id); } }, [
              el("span", { class: "lesson-title", text: x.lesson.title }),
              el("span", { class: "small muted", style: "display:block;margin-top:.3rem", text: snippet(x.raw, q) })
            ])
          ]));
        });
        results.appendChild(u2);
      }
      if (th.length) {
        results.appendChild(group("Düşünürler", th.length));
        var u3 = el("ul", { class: "plain stack" });
        th.forEach(function (t) { u3.appendChild(thinkerCard(t)); });
        results.appendChild(u3);
      }
      if (tl.length) {
        results.appendChild(group("Zaman çizelgesi", tl.length));
        var u4 = el("ul", { class: "plain stack" });
        tl.forEach(function (e) {
          u4.appendChild(el("li", { class: "card" }, [
            el("p", { class: "year", style: "margin:0", text: e.yearLabel }),
            el("h3", { style: "margin:.1rem 0 .2rem", text: e.title }),
            el("p", { class: "small muted", style: "margin:0", text: e.body })
          ]));
        });
        results.appendChild(u4);
      }
    }

    input.addEventListener("input", function (e) { route.query = e.target.value; paint(); });
    paint();
    view.appendChild(el("div", null, [input, results]));
  }

  function glossaryCard(g) {
    return el("li", { class: "card" }, [
      el("h3", { text: g.term }),
      el("p", { class: "small muted", style: "margin:.25rem 0 0", text: g.definition }),
      g.lessonId ? el("button", { class: "btn quiet", text: "İlgili ders →",
        onclick: function () { openLesson(g.lessonId); } }) : null
    ]);
  }

  render();
})();
