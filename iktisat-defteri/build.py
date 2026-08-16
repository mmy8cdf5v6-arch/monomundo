#!/usr/bin/env python3
"""İktisat Defteri — içerik ve kod parçalarından tek dosyalık HTML üretir.

Kullanım:
    python3 build.py            # dist/iktisat-defteri.html yazar
    python3 build.py --check    # yazmaz, yalnızca doğrular ve mevcut çıktıyla karşılaştırır

Çıktı, claude.ai artifact olarak yayımlanmak üzere tasarlanmıştır: <!doctype>,
<html>, <head> ve <body> etiketleri yayın sırasında dışarıdan sarmalanır, bu
yüzden burada üretilmez.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "dist", "iktisat-defteri.html")

# Ders bölümleri bu türleri kullanabilir; chart, src/app-charts.js'teki
# CHARTS sözlüğünde tanımlı bir chartId ister.
SECTION_KINDS = {"text", "list", "formula", "example", "quote", "chart"}


def content(name):
    with open(os.path.join(HERE, "content", name), encoding="utf-8") as f:
        return json.load(f)


def source(name):
    with open(os.path.join(HERE, "src", name), encoding="utf-8") as f:
        return f.read()


def fail(msg):
    sys.exit("build hatası: " + msg)


def unique(items, label):
    seen = set()
    for it in items:
        if it["id"] in seen:
            fail("yinelenen %s kimliği: %s" % (label, it["id"]))
        seen.add(it["id"])
    return seen


def main():
    check_only = "--check" in sys.argv

    data = {
        "modules": content("modules.json"),
        "lessons": content("lessons.json"),
        "glossary": content("glossary.json"),
        "thinkers": content("thinkers.json"),
        "timeline": content("timeline.json"),
        "eraLabels": content("eras.json"),
    }

    module_ids = unique(data["modules"], "modül")
    lesson_ids = unique(data["lessons"], "ders")
    thinker_ids = unique(data["thinkers"], "düşünür")
    unique(data["glossary"], "kavram")
    unique(data["timeline"], "olay")

    # --- bütünlük denetimi ---
    for l in data["lessons"]:
        if l["moduleId"] not in module_ids:
            fail("%s dersi bilinmeyen modüle bağlı: %s" % (l["id"], l["moduleId"]))
        if not l["quiz"]:
            fail("%s dersinin sınavı boş" % l["id"])
        for q in l["quiz"]:
            if not 0 <= q["answerIndex"] < len(q["options"]):
                fail("%s / %s: geçersiz answerIndex" % (l["id"], q["id"]))
        for s in l["sections"]:
            if s["kind"] not in SECTION_KINDS:
                fail("%s dersinde bilinmeyen bölüm türü: %s" % (l["id"], s["kind"]))

    # her modülde ders sırası 1..n olmalı
    for m in data["modules"]:
        orders = sorted(l["order"] for l in data["lessons"] if l["moduleId"] == m["id"])
        if orders != list(range(1, len(orders) + 1)):
            fail("%s modülünde ders sırası boşluklu: %s" % (m["id"], orders))

    for g in data["glossary"]:
        if g.get("lessonId") and g["lessonId"] not in lesson_ids:
            fail("kırık kavram bağlantısı: " + g["lessonId"])
    for t in data["thinkers"]:
        if t.get("lessonId") and t["lessonId"] not in lesson_ids:
            fail("kırık düşünür bağlantısı: " + t["lessonId"])
    for e in data["timeline"]:
        if e.get("thinkerId") and e["thinkerId"] not in thinker_ids:
            fail("kırık olay bağlantısı: " + e["thinkerId"])
        if e["era"] not in data["eraLabels"]:
            fail("bilinmeyen dönem: " + e["era"])

    # --- grafik kimlikleri ---
    charts_js = source("app-charts.js")
    defined = set(re.findall(r'^\s{4}"([a-z0-9-]+)": \{$', charts_js, re.M))
    used = {s["chartId"] for l in data["lessons"] for s in l["sections"] if s["kind"] == "chart"}
    missing = used - defined
    if missing:
        fail("tanımsız grafik: " + ", ".join(sorted(missing)))
    for cid in sorted(defined - used):
        print("uyarı — hiçbir derste kullanılmayan grafik:", cid)

    app = source("app-core.js") + "\n" + charts_js + "\n" + source("app-study.js")

    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    html = (
        "<title>İktisat Defteri</title>\n"
        '<script id="ik-data" type="application/json">' + payload + "</script>\n"
        "<style>\n" + source("styles.css") + "</style>\n\n"
        '<div class="wrap">\n'
        '  <header class="top">\n'
        '    <p class="eyebrow" id="eyebrow">İktisat</p>\n'
        '    <h1 id="title">Bilim ve tarih</h1>\n'
        '    <p class="sub" id="subtitle"></p>\n'
        "  </header>\n"
        '  <main id="view"></main>\n'
        "</div>\n\n"
        '<nav class="tabs" aria-label="Bölümler">\n'
        '  <ul id="tabs"></ul>\n'
        "</nav>\n\n"
        "<script>\n" + app + "</script>\n"
    )

    summary = "modül %d · ders %d · soru %d · kavram %d · düşünür %d · olay %d · grafik %d" % (
        len(data["modules"]), len(data["lessons"]),
        sum(len(l["quiz"]) for l in data["lessons"]),
        len(data["glossary"]), len(data["thinkers"]), len(data["timeline"]), len(used),
    )

    if check_only:
        if not os.path.exists(OUT):
            fail("dist/iktisat-defteri.html yok — önce build.py çalıştır")
        with open(OUT, encoding="utf-8") as f:
            current = f.read()
        if current != html:
            fail("dist çıktısı kaynakla uyumsuz — build.py çalıştırıp sonucu işle")
        print("doğrulama tamam ·", summary)
        return

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    print("yazıldı: dist/iktisat-defteri.html (%.1f KB)" % (len(html.encode()) / 1024))
    print(summary)


if __name__ == "__main__":
    main()
