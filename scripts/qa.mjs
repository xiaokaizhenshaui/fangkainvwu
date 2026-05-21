import { chromium } from "playwright";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = "http://127.0.0.1:5173/";

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
});

try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  await desktop.goto(baseUrl, { waitUntil: "networkidle" });
  await desktop.screenshot({ path: "qa-desktop.png", fullPage: true });

  const title = await desktop.locator("h1").textContent();
  const lockedTaquila = await desktop.getByText("后期世界观档案").count();
  await desktop.getByRole("button", { name: /解锁后期档案/ }).click();
  await desktop.getByText("塔其拉真相").waitFor();
  await desktop.getByRole("button", { name: "古代遗民" }).first().click();
  const agathaVisible = await desktop.getByText("爱葛莎").first().isVisible();
  await desktop.getByRole("button", { name: /爱葛莎 资料卡翻转/ }).click();
  const magicBackVisible = await desktop.getByText("魔力形状 / 权能剖面").first().isVisible();
  const failedImages = await desktop.evaluate(() =>
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src")),
  );
  const overflow = await desktop.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 900 }, isMobile: true });
  await mobile.goto(baseUrl, { waitUntil: "networkidle" });
  await mobile.screenshot({ path: "qa-mobile.png", fullPage: true });
  const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

  const checks = {
    title,
    lockedTaquila,
    agathaVisible,
    magicBackVisible,
    failedImages,
    overflow,
    mobileOverflow,
  };

  console.log(JSON.stringify(checks, null, 2));

  if (!title?.includes("边陲镇")) {
    throw new Error("Hero title did not render expected Chinese copy.");
  }
  if (lockedTaquila < 1) {
    throw new Error("Spoiler locked state was not detected.");
  }
  if (!agathaVisible) {
    throw new Error("Spoiler unlock or character filter did not reveal Agatha.");
  }
  if (!magicBackVisible) {
    throw new Error("Character flip did not reveal magic profile.");
  }
  if (failedImages.length > 0) {
    throw new Error(`Some images failed to load: ${failedImages.join(", ")}`);
  }
  if (overflow || mobileOverflow) {
    throw new Error("Horizontal overflow detected.");
  }
} finally {
  await browser.close();
}
