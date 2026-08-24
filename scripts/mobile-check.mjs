// Faz 8 self-QA: mobil davranış (375px, gerçek touch emülasyonu),
// anchor-jump whileInView düzeltmesi, marquee taşma kontrolü.
// Faz 9: /projeler, /projeler/[slug], /cv bağımsız sayfaları da mobilde test ediliyor.
//
// Kullanım: dev/prod sunucusu ayaktayken `node scripts/mobile-check.mjs`

import { chromium, devices } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "screenshots");
const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:3000";

let passed = 0;
let failed = 0;

function ok(label) {
  passed += 1;
  console.log(`  ✓ ${label}`);
}
function fail(label, detail) {
  failed += 1;
  console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`);
}
function assert(condition, label, detail) {
  if (condition) ok(label);
  else fail(label, detail);
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  try {
    await run(browser);
  } finally {
    await browser.close();
  }

  console.log(`\nSonuç: ${passed} geçti, ${failed} başarısız.`);
  console.log(`Ekran görüntüleri: ${outDir}`);
  if (failed > 0) process.exitCode = 1;
}

async function run(browser) {
  // Elle yazılmış context flag'leri (isMobile/hasTouch) yerine Playwright'ın
  // kendi test ettiği cihaz profili kullanılıyor: scroll sırasında Chromium'un
  // "primary pointer" algısının senkron mouse-move sentezi ile mouse'a
  // kayması gibi emülasyon tuhaflıklarına karşı daha güvenilir.
  const context = await browser.newContext({
    ...devices["iPhone SE"],
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  console.log("\n[1] pointer:fine kapalı mı (touch cihaz emülasyonu doğru mu)?");
  await page.goto(`${baseUrl}/tr`, { waitUntil: "networkidle" });
  const pointerFine = await page.evaluate(() => window.matchMedia("(pointer: fine)").matches);
  assert(!pointerFine, "matchMedia(pointer:fine) === false (dokunmatik ortam doğrulandı)");

  console.log("\n[2] Bölüm bölüm mobil ekran görüntüleri + yatay taşma kontrolü");
  const sections = [
    ["hero", "01-mobile-hero.png"],
    ["hakkimda", "02-mobile-about.png"],
    ["projeler", "03-mobile-projects.png"],
    ["deneyim", "04-mobile-experience.png"],
    ["basin", "05-mobile-press.png"],
    ["blog", "06-mobile-blog.png"],
    ["iletisim", "07-mobile-contact.png"],
  ];
  for (const [id, filename] of sections) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.locator(`#${id}`).screenshot({ path: path.join(outDir, filename) });
    ok(`${filename} kaydedildi`);

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    });
    assert(!overflow, `#${id} yatay taşma yok`, `scrollWidth > clientWidth`);
  }

  console.log("\n[3] Projeler: satıra tap → detay sayfasına gidiyor mu (preview'a takılmadan)?");
  await page.locator("#projeler").scrollIntoViewIfNeeded();
  const firstProjectLink = page.locator("#projeler a").first();
  const href = await firstProjectLink.getAttribute("href");
  await firstProjectLink.tap();
  const navigated = await page
    .waitForURL((url) => href !== null && url.pathname === href, { timeout: 5000 })
    .then(() => true)
    .catch(() => false);
  assert(
    navigated,
    "proje satırına tap → detay sayfasına navigasyon çalıştı",
    `url=${page.url()} href=${href}`
  );
  await page.goBack({ waitUntil: "networkidle" });

  console.log("\n[4] Basın: tap ile aç/kapa çalışıyor mu?");
  // Not: bu test tek başına, taze bir sayfada çalıştırılıyor. Aynı `page`
  // üzerinde çokça scroll/tap/screenshot biriktikten sonra Chromium'un touch
  // emülasyonu "primary pointer"ı mouse'a kaydırabiliyor (bilinen Playwright/
  // Chromium tuhaflığı — gerçek telefonlarda fare donanımı olmadığı için asla
  // yaşanmaz). Testi izole tutmak, bu ortam kaynaklı yanlış negatifi önlüyor.
  const pressPage = await context.newPage();
  await pressPage.goto(`${baseUrl}/tr`, { waitUntil: "networkidle" });
  await pressPage.locator("#basin").scrollIntoViewIfNeeded();
  const firstPressButton = pressPage.locator("#basin button").first();
  const beforeExpanded = await firstPressButton.getAttribute("aria-expanded");
  await firstPressButton.tap();
  await pressPage.waitForTimeout(400);
  const afterExpanded = await firstPressButton.getAttribute("aria-expanded");
  assert(
    beforeExpanded === "false" && afterExpanded === "true",
    "Basın kartı tap ile açıldı (aria-expanded false → true)",
    `before=${beforeExpanded} after=${afterExpanded}`
  );
  await pressPage.screenshot({ path: path.join(outDir, "08-mobile-press-open.png") });
  ok("08-mobile-press-open.png kaydedildi");
  await firstPressButton.tap();
  await pressPage.waitForTimeout(400);
  const closedAgain = await firstPressButton.getAttribute("aria-expanded");
  assert(closedAgain === "false", "ikinci tap ile tekrar kapandı", `aria-expanded=${closedAgain}`);
  await pressPage.close();

  console.log("\n[5] Anchor-jump whileInView düzeltmesi (#basin'e doğrudan/instant atlama)");
  const freshPage = await context.newPage();
  await freshPage.goto(`${baseUrl}/tr#basin`, { waitUntil: "networkidle" });
  // Sayfa yüklenir yüklenmez (ekstra scroll YAPMADAN) kartlar tetiklenmeli;
  // reveal transition'ının bitmesi için kısa bir yerleşme süresi tanınıyor.
  await freshPage.waitForTimeout(800);
  const pressHeading = freshPage.locator("#basin h2");
  const headingOpacity = await pressHeading.evaluate((el) => getComputedStyle(el).opacity);
  assert(
    Number(headingOpacity) > 0.9,
    "#basin başlığı anchor-jump sonrası hemen görünür (opacity ~1)",
    `opacity=${headingOpacity}`
  );
  const firstPressCard = freshPage.locator("#basin li").first();
  const cardOpacity = await firstPressCard.evaluate((el) => getComputedStyle(el).opacity);
  assert(
    Number(cardOpacity) > 0.9,
    "#basin ilk kartı anchor-jump sonrası hemen görünür (opacity ~1)",
    `opacity=${cardOpacity}`
  );
  await freshPage.screenshot({ path: path.join(outDir, "09-mobile-anchor-jump-basin.png") });
  ok("09-mobile-anchor-jump-basin.png kaydedildi");
  await freshPage.close();

  console.log("\n[5b] Aynı kontrol #deneyim için de");
  const freshPage2 = await context.newPage();
  await freshPage2.goto(`${baseUrl}/tr#deneyim`, { waitUntil: "networkidle" });
  await freshPage2.waitForTimeout(800);
  const expHeadingOpacity = await freshPage2
    .locator("#deneyim h2")
    .evaluate((el) => getComputedStyle(el).opacity);
  assert(
    Number(expHeadingOpacity) > 0.9,
    "#deneyim başlığı anchor-jump sonrası hemen görünür",
    `opacity=${expHeadingOpacity}`
  );
  const firstExpItem = freshPage2.locator("#deneyim li").first();
  const expItemOpacity = await firstExpItem.evaluate((el) => getComputedStyle(el).opacity);
  assert(
    Number(expItemOpacity) > 0.9,
    "#deneyim ilk kartı anchor-jump sonrası hemen görünür",
    `opacity=${expItemOpacity}`
  );
  await freshPage2.close();

  console.log("\n[6] Marquee bantları mobilde kesintisiz akıyor mu (animasyon aktif)?");
  await page.goto(`${baseUrl}/tr`, { waitUntil: "networkidle" });
  const heroMarqueeAnimated = await page.evaluate(() => {
    const el = document.querySelector("#hero .animate-marquee");
    if (!el) return false;
    const style = getComputedStyle(el);
    return style.animationName !== "none" && style.animationPlayState !== "paused";
  });
  assert(heroMarqueeAnimated, "Hero marquee mobilde animasyonlu (CSS keyframe aktif)");

  console.log("\n[7] Bağımsız /projeler sayfası (mobil)");
  const projelerPage = await context.newPage();
  await projelerPage.goto(`${baseUrl}/tr/projeler`, { waitUntil: "networkidle" });
  await projelerPage.waitForTimeout(300);
  await projelerPage.screenshot({ path: path.join(outDir, "10-mobile-projeler-page.png") });
  ok("10-mobile-projeler-page.png kaydedildi");
  const projelerOverflow = await projelerPage.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
  assert(!projelerOverflow, "/projeler yatay taşma yok");

  const projelerFirstLink = projelerPage.locator("main a").first();
  const projelerHref = await projelerFirstLink.getAttribute("href");
  await projelerFirstLink.tap();
  const projelerNavigated = await projelerPage
    .waitForURL((url) => projelerHref !== null && url.pathname === projelerHref, { timeout: 5000 })
    .then(() => true)
    .catch(() => false);
  assert(
    projelerNavigated,
    "/projeler listesinde satıra tap → detay sayfasına gidiyor",
    `url=${projelerPage.url()} href=${projelerHref}`
  );
  await projelerPage.close();

  console.log("\n[8] Proje detay sayfası (/projeler/[slug], mobil)");
  const slugPage = await context.newPage();
  await slugPage.goto(`${baseUrl}/tr/projeler/stw-insansiz-kara-araci`, { waitUntil: "networkidle" });
  await slugPage.waitForTimeout(300);
  await slugPage.screenshot({ path: path.join(outDir, "11-mobile-proje-detay.png"), fullPage: true });
  ok("11-mobile-proje-detay.png kaydedildi");
  const slugOverflow = await slugPage.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
  assert(!slugOverflow, "/projeler/[slug] yatay taşma yok");

  const backLink = slugPage.getByRole("link", { name: /Projelere dön/i });
  await backLink.tap();
  const backNavigated = await slugPage
    .waitForURL((url) => url.pathname === "/tr/projeler", { timeout: 5000 })
    .then(() => true)
    .catch(() => false);
  assert(backNavigated, "proje detayında geri linki /projeler'e dönüyor", `url=${slugPage.url()}`);
  await slugPage.close();

  console.log("\n[9] /cv sayfası (mobil) — PDF yoksa kırık link yok, net placeholder var");
  const cvPage = await context.newPage();
  await cvPage.goto(`${baseUrl}/tr/cv`, { waitUntil: "networkidle" });
  await cvPage.waitForTimeout(300);
  await cvPage.screenshot({ path: path.join(outDir, "12-mobile-cv.png"), fullPage: true });
  ok("12-mobile-cv.png kaydedildi");
  const cvOverflow = await cvPage.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
  assert(!cvOverflow, "/cv yatay taşma yok");

  const brokenPdfLinks = await cvPage.evaluate(() => {
    return Array.from(document.querySelectorAll('a[href$=".pdf"]')).map((el) => el.getAttribute("href"));
  });
  assert(
    brokenPdfLinks.length === 0,
    "/cv sayfasında PDF dosyaları yokken kırık <a href> linki yok",
    `bulunanlar=${JSON.stringify(brokenPdfLinks)}`
  );
  const comingSoonVisible = await cvPage.getByText("Yakında").first().isVisible();
  assert(comingSoonVisible, "/cv PDF'ler eksikken 'Yakında' placeholder'ı görünür");
  await cvPage.close();

  const relevantErrors = consoleErrors.filter((e) => !e.includes("Failed to load resource"));
  assert(relevantErrors.length === 0, "konsolda beklenmeyen hata yok", relevantErrors.join(" | "));

  await context.close();
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => {
    process.exit(process.exitCode ?? 0);
  });
