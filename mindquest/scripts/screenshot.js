const puppeteer = require("puppeteer");

const BASE = "http://localhost:3000";
const OUT = "/home/user/claude/mindquest/screenshots";
const fs = require("fs");
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  // iPhone-ish viewport for the mobile-first design.
  await page.setViewport({ width: 420, height: 880, deviceScaleFactor: 2 });

  async function shot(name) {
    await sleep(700);
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    console.log("shot:", name);
  }

  // 1. Landing
  await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
  await shot("01-landing");

  // 2. Sample lesson intro
  await page.goto(`${BASE}/sample`, { waitUntil: "networkidle0" });
  await shot("02-sample-intro");

  // 3. Signup (create a demo account)
  const email = `demo${Date.now()}@example.com`;
  await page.goto(`${BASE}/signup`, { waitUntil: "networkidle0" });
  await page.type('input[type="email"]', email);
  await page.type('input[type="password"]', "demopassword123");
  await shot("03-signup");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle0" }),
    page.click('button[type="submit"], form button'),
  ]);

  // 4. Reminder picker
  await shot("04-reminder");
  // continue to home
  const saveBtn = await page.$x?.("//button[contains(.,'Save and continue')]");
  // fallback: click the primary button
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /save and continue/i.test(x.textContent || ""),
    );
    if (b) b.click();
  });
  await sleep(1200);

  // 5. Home (skill tree)
  await page.goto(`${BASE}/home`, { waitUntil: "networkidle0" });
  await shot("05-home");

  // 6. Lesson 2 intro + first exercise (drag-drop)
  await page.goto(`${BASE}/lesson/w1-l2`, { waitUntil: "networkidle0" });
  await shot("06-lesson-intro");
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /let's begin|lets begin/i.test(x.textContent || ""),
    );
    if (b) b.click();
  });
  await shot("07-lesson-dragdrop");

  // 7. Support page
  await page.goto(`${BASE}/support`, { waitUntil: "networkidle0" });
  await shot("08-support");

  // 8. A breathing lesson exercise (lesson 5)
  await page.goto(`${BASE}/lesson/w1-l5`, { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /let's begin|lets begin/i.test(x.textContent || ""),
    );
    if (b) b.click();
  });
  await sleep(600);
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /^begin$/i.test((x.textContent || "").trim()),
    );
    if (b) b.click();
  });
  await sleep(1500);
  await shot("09-breathing");

  await browser.close();
  console.log("done");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
