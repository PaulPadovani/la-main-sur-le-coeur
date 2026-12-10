const { chromium } = require("playwright");
const fs = require("node:fs");
process.chdir(require("node:path").resolve(__dirname, ".."));
fs.mkdirSync("tests-locaux", { recursive: true });
const assert = require("node:assert/strict"),
  path = require("node:path");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--disable-background-networking"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      acceptDownloads: true,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(String(e));
    });
    p.setDefaultTimeout(8000);
    const c = (n, v) =>
      p
        .locator(
          '[data-a="' +
            n +
            '"]' +
            (v === undefined ? "" : '[data-v="' + v + '"]'),
        )
        .filter({ visible: true })
        .last()
        .click();
    const close = () => p.keyboard.press("Escape"),
      txt = () => p.locator("#body").innerText(),
      shot = (n) =>
        p.screenshot({ path: "tests-locaux/" + n + ".png", fullPage: true });
    const url = process.argv[2] || "file://" + path.resolve("index.html");
    if (!process.argv[2]) await p.context().setOffline(true);
    await p.goto(url);
    await p.waitForSelector('[data-a="enter"]');
    await shot("service");
    console.log(
      "service",
      await p.title(),
      await p.locator('[data-a="enter"]').count(),
    );
    let dl = p.waitForEvent("download", { timeout: 4500 });
    await c("download");
    const download = await dl;
    console.log(
      "download",
      download.suggestedFilename(),
      await download.failure(),
    );
    await download.saveAs("tests-locaux/test-download.html");
    const again = await browser.newPage();
    await again.context().setOffline(true);
    await again.goto(
      "file://" + path.resolve("tests-locaux/test-download.html"),
    );
    assert.equal(await again.locator('[data-a="enter"]').count(), 6);
    await again.getByRole("button", { name: "Sources et crédits" }).click();
    await again.getByText("Licence MIT du code", { exact: true }).click();
    const notice = again.locator("dialog details[open] pre");
    assert.equal(await notice.innerText(), fs.readFileSync("LICENSE", "utf8").trimEnd());
    await again.close();
    await c("enter", 1);
    await shot("lit");
    await c("patient");
    await c("exam");
    await c("pulse");
    await c("tool", "sat");
    await shot("ox");
    await c("site", 0);
    await c("tool", "ta");
    await c("site", 1);
    await c("notes");
    assert.match(await txt(), /66\/42/);
    await close();
    await c("tool", "ecg");
    await c("site", 0);
    await shot("trace");
    await close();
    await c("tool", "scope");
    await shot("monitor");
    await close();
    await c("map");
    await c("carry", "radio");
    await c("enter", 1);
    await shot("radio");
    await close();
    await c("notes");
    assert.match(await txt(), /98 %/);
    await close();
    await c("map");
    for (let i = 0; i < 6; i++) {
      await c("carry", "radio");
      await c("enter", i);
      await p.locator("img.chest").waitFor();
      await p.locator("img.chest").evaluate((img) => img.decode());
      await shot("radio" + i);
      await close();
      await shot("lit" + i);
      const presses = [];
      for (const limb of [0, 1]) {
        await c("tool", "ta");
        await c("site", limb);
        presses.push(await p.locator(".measure").innerText());
      }
      assert.equal(presses[0] === presses[1], i !== 1);
      await c("map");
      await c("carry", "prof");
      await c("enter", i);
      assert.equal(await p.locator("#body details").count(), 5);
      await p.locator("#body summary").first().click();
      await shot("prof" + i);
      await c("lab");
      await p.locator("#s").fill(i === 2 ? "180" : "25");
      await p.waitForSelector("#plot svg");
      await shot("lab" + i);
      await close();
      await c("patient");
      await c("call");
      await c("cardio");
      await c("echo");
      assert.ok((await txt()).length > 40);
      await close();
      await c("tool", "aus");
      await c("site", 0);
      await c("tool", "ide");
      if (i === 1) {
        await c("pge");
        await close();
      } else if (i === 2) {
        await c("stri");
        await c("reduce");
        await c("film", "coumel");
        await shot("coumel");
        await c("film", "atriale");
        await close();
        await c("tool", "scope");
        assert.match(await txt(), /136/);
        await close();
      } else if (i === 4) {
        await c("fall");
        await c("scope");
        assert.match(await txt(), /82/);
        await close();
        await c("tool", "aus");
        await c("site", 0);
        assert.match(await p.locator("#talk").innerText(), /nouveau audible/);
      } else await close();
      if (!i) {
        await c("blend");
        await c("vent");
        await c("blend");
        await c("o2", 100);
        assert.match(await txt(), /65/);
        await close();
        await c("tool", "sat");
        await c("site", 1);
        assert.match(await p.locator("#talk").innerText(), /67 %/);
      }
      await c("tool", "ecg");
      await c("site", 0);
      if (i === 5) await shot("initial");
      if (i === 1 || i === 4) {
        await c("compare", "exemple");
        await shot("comparatif" + i);
        await c("compare", "patient");
        await shot("patientecg" + i);
      }
      await close();
      await c("map");
      console.log(i + 1, "OK");
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await shot("mobileservice");
    await c("enter", 0);
    await shot("mobile");
    await c("tool", "sat");
    await shot("mobileox");
    await c("site", 1);
    await c("notes");
    await c("confirm");
    await c("replay");
    await c("notes");
    assert.match(await txt(), /Aucune observation/);
    await close();
    await p.setViewportSize({ width: 1280, height: 720 });
    await shot("ecran");
    await c("map");
    await shot("proj");
    assert.deepEqual(errors, []);
    console.log("PASS");
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
