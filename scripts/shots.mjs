import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3000";
const pages = { home: "/", projects: "/projects", project: "/projects/example-project", notfound: "/nope" };
const sizes = { m: { width: 390, height: 844 }, d: { width: 1440, height: 900 } };
const browser = await chromium.launch();
for (const [sn, vp] of Object.entries(sizes)) {
  for (const theme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: vp, colorScheme: theme, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const [name, url] of Object.entries(pages)) {
      await page.goto(base + url, { waitUntil: "networkidle" });
      await page.waitForTimeout(4800);
      // trigger scroll reveals
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `shots/${name}-${sn}-${theme}.png`, fullPage: true });
    }
    await ctx.close();
  }
}
await browser.close();
