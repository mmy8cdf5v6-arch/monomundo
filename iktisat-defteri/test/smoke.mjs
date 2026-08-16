/**
 * İktisat Defteri — tarayıcı duman testi.
 *
 *   node test/smoke.mjs            (önce: python3 build.py)
 *   node test/smoke.mjs --shots    ekran görüntülerini test/shots/ altına yazar
 *
 * Playwright ve bir Chromium gerektirir. Yollar ortam değişkeniyle geçilebilir:
 *   PLAYWRIGHT_MODULE=/yol/playwright/index.mjs CHROMIUM=/yol/chrome node test/smoke.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const SHOTS = process.argv.includes("--shots");

const PW = process.env.PLAYWRIGHT_MODULE || "playwright";
const { chromium } = await import(PW);
const executablePath = process.env.CHROMIUM || undefined;

const dist = path.join(ROOT, "dist", "iktisat-defteri.html");
if (!fs.existsSync(dist)) {
  console.error("dist/iktisat-defteri.html yok — önce `python3 build.py` çalıştır.");
  process.exit(1);
}

// Yayın sarmalayıcısını taklit et: artifact runtime <head>/<body> ekler.
const tmp = path.join(HERE, ".wrapped.html");
fs.writeFileSync(tmp,
  `<!doctype html><html><head><meta charset="utf8">` +
  `<meta name="viewport" content="width=device-width,initial-scale=1">` +
  `<style>body{margin:0;padding:0;font:14px -apple-system,sans-serif;background:#faf9f5;color:#141413}` +
  `img{max-width:100%}</style></head><body>\n` +
  fs.readFileSync(dist, "utf8") + `\n</body></html>`);

if (SHOTS) fs.mkdirSync(path.join(HERE, "shots"), { recursive: true });

const errors = [];
const failures = [];
const browser = await chromium.launch({ executablePath });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
page.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text()); });
page.on("pageerror", e => errors.push("pageerror: " + e.message));

const shot = async name => {
  if (SHOTS) await page.screenshot({ path: path.join(HERE, "shots", name + ".png"), fullPage: true });
};

async function step(name, fn) {
  const before = errors.length;
  try {
    await fn();
    await page.waitForTimeout(100);
    if (errors.length > before) throw new Error("konsol hatası");
    console.log("✓ " + name);
  } catch (e) {
    failures.push(name + " — " + e.message);
    console.log("✗ " + name + " — " + e.message);
  }
}

const openLesson = async title => {
  await page.click("nav.tabs li:nth-child(2) button");
  await page.waitForTimeout(60);
  await page.locator(".lesson-title", { hasText: title }).first().click();
};

await page.goto("file://" + tmp);
await page.waitForTimeout(300);

await step("açılış ve sekmeler", async () => {
  const tabs = await page.$$eval("nav.tabs button", n =>
    n.map(x => x.querySelector("span:not(.dot)").textContent));
  if (tabs.join(",") !== "Bugün,Dersler,Tarih,Çalış,Ara") throw new Error("sekmeler: " + tabs);
  const lang = await page.evaluate(() => document.documentElement.lang);
  if (lang !== "tr") throw new Error("kök dil tr değil (Türkçe büyük harf bozulur)");
});
await shot("01-bugun");

await step("ders listesi", async () => {
  await page.click("nav.tabs li:nth-child(2) button");
  const rows = await page.$$eval(".lesson-row", n => n.length);
  const expected = await page.evaluate(() =>
    JSON.parse(document.getElementById("ik-data").textContent).lessons.length);
  if (rows !== expected) throw new Error(`${rows} satır, ${expected} ders`);
  const display = await page.evaluate(() =>
    getComputedStyle(document.querySelector("button.block.lesson-row")).display);
  if (display !== "flex") throw new Error(".block özgüllüğü yerleşimi bastırıyor");
});

await step("her grafik çiziliyor ve her denetim tepki veriyor", async () => {
  const byLesson = await page.evaluate(() => {
    const d = JSON.parse(document.getElementById("ik-data").textContent);
    const out = {};
    d.lessons.forEach(l => l.sections.forEach(s => {
      if (s.kind === "chart") (out[l.title] = out[l.title] || []).push(s.chartId);
    }));
    return out;
  });
  let drawn = 0;
  const bad = [];
  for (const title of Object.keys(byLesson)) {
    await openLesson(title);
    await page.waitForSelector(".chart", { timeout: 5000 });
    const info = await page.$$eval(".chart", els => els.map(e => ({
      t: e.querySelector("h3").textContent,
      nodes: e.querySelectorAll("svg *").length,
      read: e.querySelector(".chart-read").textContent.length
    })));
    info.forEach(i => { drawn++; if (i.nodes < 3 || i.read < 20) bad.push(i.t); });

    for (const s of await page.$$(".chart input[type=range]")) {
      const before = await s.evaluate(el => el.closest(".chart").querySelector(".chart-read").textContent);
      const seen = new Set([before]);
      for (const bound of ["min", "max"]) {
        await s.evaluate((el, b) => {
          el.value = el.getAttribute(b);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }, bound);
        seen.add(await s.evaluate(el => el.closest(".chart").querySelector(".chart-read").textContent));
      }
      if (seen.size < 2) bad.push(info[0].t + " (kaydırıcı ölü)");
    }
    for (const b of await page.$$(".chart .seg.tiny .seg-btn")) await b.click();
  }
  console.log("   çizilen grafik: " + drawn);
  if (bad.length) throw new Error("sorunlu: " + bad.join(", "));
});
await shot("02-grafik");

await step("ders içi sınav ve tamamlama", async () => {
  await openLesson("Kıtlık, tercih ve fırsat maliyeti");
  const answers = await page.evaluate(() => {
    const d = JSON.parse(document.getElementById("ik-data").textContent);
    return d.lessons.find(l => l.id === "kitlik-ve-firsat-maliyeti").quiz.map(q => q.answerIndex);
  });
  const qcards = page.locator(".card").filter({ has: page.locator(".q-prompt") });
  for (let i = 0; i < answers.length; i++) {
    await qcards.nth(i).locator(".opt").nth(answers[i]).click();
    await page.waitForTimeout(60);
  }
  const txt = await page.textContent("main");
  if (!txt.includes("Ders tamamlandı")) throw new Error("tamamlanma kaydedilmedi");
});

await step("tarih: çizelge ve düşünürler", async () => {
  await page.click("nav.tabs li:nth-child(3) button");
  const events = await page.$$eval(".tl li", n => n.length);
  if (!events) throw new Error("zaman çizelgesi boş");
  await page.click("text=Düşünürler");
  await page.locator(".thinker-name").first().click();
  await page.waitForTimeout(80);
});
await shot("03-tarih");

await step("kartlar: göster ve yanıtla", async () => {
  await page.click("nav.tabs li:nth-child(4) button");
  await page.waitForSelector(".flash");
  await page.click("text=Cevabı göster");
  await page.waitForTimeout(60);
  await page.click("text=Bildim");
  await page.waitForTimeout(80);
  if (!(await page.$(".flash"))) throw new Error("sonraki kart gelmedi");
});
await shot("04-kart");

await step("yazarak cevaplama", async () => {
  await page.click("text=Ayarlar");
  await page.click(".switch");
  await page.waitForTimeout(120);
  await page.click("text=Kartlar");
  await page.waitForSelector(".typed");
  const expected = await page.evaluate(() => {
    const d = JSON.parse(document.getElementById("ik-data").textContent);
    const t = document.querySelector(".flash p").textContent;
    const g = d.glossary.find(x => x.definition === t);
    return g ? g.term : null;
  });
  if (!expected) throw new Error("ters yön kartı bulunamadı");
  // Türkçe karakter kullanmadan yazınca da doğru sayılmalı
  await page.fill(".typed", expected.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s"));
  await page.click("text=Kontrol et");
  await page.waitForTimeout(100);
  if (!(await page.$(".typed-ok"))) throw new Error("aksansız doğru yanıt yanlış sayıldı");
  await page.click("text=Ayarlar");
  await page.click(".switch");
  await page.waitForTimeout(100);
});

await step("deneme sınavı ve sonuç", async () => {
  await page.click("text=Sınav");
  await page.waitForSelector("text=Sınavı başlat");
  await page.click("text=5 soru");
  await page.click("text=Sınavı başlat");
  await page.waitForSelector(".q-prompt");
  for (let i = 0; i < 5; i++) {
    const opts = await page.$$(".opt:not([disabled])");
    if (!opts.length) break;
    await opts[i % opts.length].click();
    await page.waitForTimeout(60);
    const next = (await page.$("text=Sonraki soru")) || (await page.$("text=Sınavı bitir"));
    if (next) await next.click();
    await page.waitForTimeout(60);
  }
  if (!/Geçtin|tekrar gerek/.test(await page.textContent("main"))) throw new Error("sonuç ekranı yok");
});
await shot("05-sinav");

await step("istatistikler", async () => {
  await page.click("nav.tabs li:nth-child(4) button");
  await page.click("text=İstatistik");
  await page.waitForSelector(".stat-grid");
  if ((await page.$$eval(".heat-cell", n => n.length)) !== 28) throw new Error("ısı haritası 28 gün değil");
  if ((await page.$$eval(".box-col", n => n.length)) !== 5) throw new Error("kart kutusu 5 değil");
});
await shot("06-istatistik");

await step("kendi kartın, yedekleme", async () => {
  await page.click("text=Ayarlar");
  await page.fill("input[placeholder^='Ön yüz']", "Duman testi kavramı");
  await page.fill("textarea[placeholder^='Arka yüz']", "Duman testi tanımı");
  await page.click("text=Kart ekle");
  await page.waitForTimeout(120);
  if (!(await page.textContent("main")).includes("Duman testi kavramı")) throw new Error("kart eklenmedi");
  await page.click("text=Yedeği çıkar");
  const v = await page.inputValue("textarea.mono");
  const parsed = JSON.parse(v);
  if (!parsed.custom.length) throw new Error("yedek kendi kartlarını içermiyor");
});

await step("genel arama (aksansız dahil)", async () => {
  await page.click("nav.tabs li:nth-child(5) button");
  for (const [q, min] of [["kaldirac", 1], ["phillips", 2], ["dissallik", 1]]) {
    await page.fill("input[type=search]", q);
    await page.waitForTimeout(150);
    const m = (await page.textContent("main")).match(/(\d+) sonuç/);
    if (!m || Number(m[1]) < min) throw new Error(`"${q}" → ${m ? m[1] : "?"} sonuç`);
  }
});
await shot("07-ara");

await step("ilerleme yeniden yüklemede korunuyor", async () => {
  const before = await page.evaluate(() => localStorage.getItem("iktisat-defteri-v1"));
  await page.reload();
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => localStorage.getItem("iktisat-defteri-v1"));
  if (!after || after.length < 50) throw new Error("durum kaybedildi");
  if (JSON.parse(after).lessons["kitlik-ve-firsat-maliyeti"] === undefined) throw new Error("ders ilerlemesi yok");
  if (!before) throw new Error("kayıt yazılmamış");
});

await step("koyu tema", async () => {
  await page.evaluate(() => {
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.style.colorScheme = "dark";
  });
  await openLesson("Esneklik");
  await page.waitForSelector(".chart");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const rgb = bg.match(/\d+/g).map(Number);
  if (rgb[0] + rgb[1] + rgb[2] > 200) throw new Error("koyu temada zemin açık kaldı: " + bg);
});
await shot("08-koyu");

await step("yatay taşma yok", async () => {
  for (const w of [320, 390, 768]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(120);
    const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (over) throw new Error(w + "px genişlikte sayfa yana kayıyor");
  }
});

await browser.close();
fs.unlinkSync(tmp);

if (errors.length) console.log("\nkonsol/sayfa hataları:\n" + errors.join("\n"));
if (failures.length) {
  console.log("\n" + failures.length + " adım başarısız.");
  process.exit(1);
}
console.log("\nTüm adımlar geçti, konsol hatası yok.");
