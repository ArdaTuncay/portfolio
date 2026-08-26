// Faz self-QA aracı: dev sunucusu ayaktayken bölümlerin ekran görüntüsünü alır
// ve (varsa) o fazla ilgili programatik davranış testlerini çalıştırır.
//
// Kullanım: npm run dev (ayrı terminalde) ardından `node scripts/screenshot.mjs`

import { chromium } from "playwright";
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

async function assert(condition, label, detail) {
  if (condition) {
    ok(label);
  } else {
    fail(label, detail);
  }
}

async function waitVisible(locator, timeout = 3000) {
  return locator
    .waitFor({ state: "visible", timeout })
    .then(() => true)
    .catch(() => false);
}

async function waitHidden(locator, timeout = 3000) {
  return locator
    .waitFor({ state: "hidden", timeout })
    .then(() => true)
    .catch(() => false);
}

async function main() {
  await mkdir(outDir, { recursive: true });

  console.log("\n[0] API route — RESEND_API_KEY yoksa düzgün hata dönüyor mu?");
  {
    const invalidRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "a", email: "not-an-email", message: "kısa" }),
    });
    const invalidJson = await invalidRes.json().catch(() => null);
    await assert(
      invalidRes.status === 400 && invalidJson?.error === "invalid_input",
      "geçersiz veri → 400 invalid_input",
      `status=${invalidRes.status} body=${JSON.stringify(invalidJson)}`
    );

    const validRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Kullanıcı",
        email: "test@example.com",
        message: "Bu bir test mesajıdır, en az on karakter olmalı.",
      }),
    });
    const validJson = await validRes.json().catch(() => null);
    // RESEND_API_KEY .env.local'da tanımlı değilse route 500 + email_not_configured dönmeli,
    // crash (HTML hata sayfası / 502 vb.) DÖNMEMELİ.
    const isCleanFailureOrSuccess =
      (validRes.status === 500 && validJson?.error === "email_not_configured") ||
      (validRes.status === 200 && validJson?.ok === true);
    await assert(
      isCleanFailureOrSuccess,
      "geçerli veri → RESEND_API_KEY yoksa temiz 500/email_not_configured (crash değil)",
      `status=${validRes.status} body=${JSON.stringify(validJson)}`
    );
  }

  const browser = await chromium.launch();
  try {
    await runBrowserChecks(browser);
  } finally {
    await browser.close();
  }

  console.log(`\nSonuç: ${passed} geçti, ${failed} başarısız.`);
  console.log(`Ekran görüntüleri: ${outDir}`);
  if (failed > 0) process.exitCode = 1;
}

async function runBrowserChecks(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  console.log("\n[1] İletişim bölümü — görüntü");
  await page.goto(`${baseUrl}/tr`, { waitUntil: "networkidle" });
  await page.locator("#iletisim").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400); // scroll-reveal animasyonlarının bitmesini bekle
  await page.locator("#iletisim").screenshot({ path: path.join(outDir, "01-contact-section.png") });
  ok("01-contact-section.png kaydedildi");

  console.log("\n[2] Modal açma + odak");
  const sendButton = page.getByRole("button", { name: "Mesaj Gönder" });
  await sendButton.click();
  const dialog = page.getByRole("dialog", { name: "Mesaj Gönder" });
  await assert(await dialog.isVisible(), "modal açıldı");
  await page.waitForTimeout(350); // açılış animasyonu
  await page.screenshot({ path: path.join(outDir, "02-modal-open.png") });
  ok("02-modal-open.png kaydedildi");

  const closeButton = dialog.getByRole("button", { name: "Kapat" });
  await assert(
    await page.evaluate(
      (el) => document.activeElement === el,
      await closeButton.elementHandle()
    ),
    "modal açılınca odak kapat butonuna gitti"
  );

  console.log("\n[3] Focus trap (Tab ile döngü)");
  {
    const focusableCount = await dialog
      .locator('button, input, textarea, [href], [tabindex]:not([tabindex="-1"])')
      .count();
    let stayedInside = true;
    for (let i = 0; i < focusableCount + 3; i += 1) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const active = document.activeElement;
        const dialogEl = document.querySelector('[role="dialog"]');
        return !!dialogEl && !!active && dialogEl.contains(active);
      });
      if (!inside) stayedInside = false;
    }
    await assert(stayedInside, "Tab ile ilerlerken odak modal içinde kaldı");

    let stayedInsideShiftTab = true;
    for (let i = 0; i < focusableCount + 3; i += 1) {
      await page.keyboard.press("Shift+Tab");
      const inside = await page.evaluate(() => {
        const active = document.activeElement;
        const dialogEl = document.querySelector('[role="dialog"]');
        return !!dialogEl && !!active && dialogEl.contains(active);
      });
      if (!inside) stayedInsideShiftTab = false;
    }
    await assert(stayedInsideShiftTab, "Shift+Tab ile geri giderken odak modal içinde kaldı");
  }

  console.log("\n[4] ESC ile kapanma");
  await page.keyboard.press("Escape");
  await assert(await waitHidden(dialog), "ESC sonrası modal kapandı");

  console.log("\n[5] Dışına tıklayınca kapanma");
  await sendButton.click();
  await assert(await waitVisible(dialog), "modal tekrar açıldı");
  await page.mouse.click(20, 20); // backdrop
  await assert(await waitHidden(dialog), "backdrop tıklaması sonrası modal kapandı");

  console.log("\n[6] Geçersiz veri ile submit → hata state");
  await sendButton.click();
  await dialog.getByRole("button", { name: "Gönder" }).click();
  const nameError = dialog.getByText("İsim en az 2 karakter olmalı");
  await assert(await nameError.isVisible(), "isim validasyon hatası göründü");
  await page.screenshot({ path: path.join(outDir, "03-validation-errors.png") });
  ok("03-validation-errors.png kaydedildi");

  console.log("\n[7] Geçerli veri ile submit → loading state");
  await page.route("**/api/contact", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    await route.continue();
  });
  await dialog.getByLabel("İsim").fill("Test Kullanıcı");
  await dialog.getByLabel("E-posta").fill("test@example.com");
  await dialog.getByLabel("Mesaj").fill("Bu bir test mesajıdır, formu doğrulamak için yazıldı.");
  await dialog.getByRole("button", { name: "Gönder" }).click();
  await page.waitForTimeout(200);
  const sendingVisible = await dialog.getByText("Gönderiliyor...").isVisible().catch(() => false);
  await assert(sendingVisible, "submit sonrası 'Gönderiliyor...' loading state göründü");
  await page.screenshot({ path: path.join(outDir, "04-sending-state.png") });
  ok("04-sending-state.png kaydedildi");
  await page.waitForTimeout(1200);
  await page.unroute("**/api/contact");

  const errorVisible = await dialog.getByText("Bir şeyler ters gitti").isVisible().catch(() => false);
  if (errorVisible) {
    ok("RESEND_API_KEY tanımsız → gerçek istekte hata state'i göründü (beklenen)");
    await page.screenshot({ path: path.join(outDir, "05-error-state.png") });
    ok("05-error-state.png kaydedildi");
  } else {
    console.log(
      "  i RESEND_API_KEY tanımlı görünüyor, gerçek istek başarılı oldu — başarı state'i doğrulanacak."
    );
  }

  console.log("\n[8] Başarı state (mock edilmiş API yanıtı ile — RESEND_API_KEY olmadan da UI'ı doğrulamak için)");
  await page.keyboard.press("Escape");
  await sendButton.click();
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });
  await dialog.getByLabel("İsim").fill("Test Kullanıcı");
  await dialog.getByLabel("E-posta").fill("test@example.com");
  await dialog.getByLabel("Mesaj").fill("Bu bir test mesajıdır, formu doğrulamak için yazıldı.");
  await dialog.getByRole("button", { name: "Gönder" }).click();
  await assert(
    await waitVisible(dialog.getByText("Mesajın gönderildi")),
    "(mock) başarılı submit sonrası başarı mesajı göründü"
  );
  await page.screenshot({ path: path.join(outDir, "06-success-state-mocked.png") });
  ok("06-success-state-mocked.png kaydedildi (NOT: ağ isteği mock'landı)");
  await page.unroute("**/api/contact");

  console.log("\n[9] Mobil görünüm — bölüm görüntüsü");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseUrl}/tr`, { waitUntil: "networkidle" });
  await page.locator("#iletisim").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.locator("#iletisim").screenshot({ path: path.join(outDir, "07-contact-section-mobile.png") });
  ok("07-contact-section-mobile.png kaydedildi");

  console.log("\n[10] Bağımsız /projeler sayfası — liste, filtre, detay");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${baseUrl}/tr/projeler`, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(outDir, "10-projeler-page.png") });
  ok("10-projeler-page.png kaydedildi");

  const robotikFilter = page.getByRole("button", { name: "Robotik", exact: true });
  await robotikFilter.click();
  await page.waitForTimeout(200);
  const visibleRows = await page.locator("main ul li").count();
  await assert(
    visibleRows > 0 && visibleRows < 6,
    "Robotik filtresi listeyi daraltıyor",
    `görünen satır=${visibleRows}`
  );
  await page.screenshot({ path: path.join(outDir, "11-projeler-filtered.png") });
  ok("11-projeler-filtered.png kaydedildi");
  await page.getByRole("button", { name: "Tümü", exact: true }).click();

  const firstProjectLink = page.locator("main ul a").first();
  const projectTitle = await firstProjectLink.locator("span").first().innerText();
  await firstProjectLink.click();
  await page.waitForURL(/\/tr\/projeler\/.+/);
  await assert(page.url().includes("/tr/projeler/"), "proje satırına tıklama detay sayfasına gidiyor");

  const detailHeading = page.locator("article h1");
  await assert(
    (await detailHeading.innerText()).trim() === projectTitle.trim(),
    "detay sayfası başlığı liste satırındaki başlıkla eşleşiyor"
  );
  await assert(await page.locator("article svg").isVisible(), "dekoratif teknik şema (SVG) görünüyor");
  await page.screenshot({ path: path.join(outDir, "12-proje-detay.png"), fullPage: true });
  ok("12-proje-detay.png kaydedildi");

  await page.getByRole("link", { name: /Projelere dön/i }).click();
  await page.waitForURL((url) => url.pathname === "/tr/projeler");
  ok("geri linki /projeler'e dönüyor");

  console.log("\n[11] /cv sayfası — PDF'ler mevcutken indirme linkleri çalışıyor");
  await page.goto(`${baseUrl}/tr/cv`, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(outDir, "13-cv-page.png"), fullPage: true });
  ok("13-cv-page.png kaydedildi");

  const pdfLinks = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[href$=".pdf"]')).map((el) => el.getAttribute("href"))
  );
  await assert(
    pdfLinks.length === 2 && pdfLinks.includes("/cv-tr.pdf") && pdfLinks.includes("/cv-en.pdf"),
    "/cv sayfasında TR ve EN PDF indirme linkleri mevcut",
    `bulunanlar=${JSON.stringify(pdfLinks)}`
  );
  for (const href of pdfLinks) {
    const res = await page.request.get(`${baseUrl}${href}`);
    await assert(res.ok(), `${href} gerçekten indirilebiliyor (200)`, `status=${res.status()}`);
  }
  const comingSoonCount = await page.getByText("Yakında").count();
  await assert(comingSoonCount === 0, "'Yakında' placeholder'ı artık gösterilmiyor", `count=${comingSoonCount}`);

  const relevantErrors = consoleErrors.filter((e) => !e.includes("Failed to load resource"));
  await assert(relevantErrors.length === 0, "konsolda beklenmeyen hata yok", relevantErrors.join(" | "));
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => {
    process.exit(process.exitCode ?? 0);
  });
