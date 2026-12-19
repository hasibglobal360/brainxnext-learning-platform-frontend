import { expect, test } from "@playwright/test";

/** F-014 — career quiz: from the roadmaps page to a suggested roadmap and its career information. */

const BUILDER = [
  "Building something people can click and use",
  "Computer science or ICT",
  "Build a small app or website",
  "It runs fast and never breaks",
  "Alone, deep in focus",
  "Trace it step by step to the cause",
  "A little: a course or two",
  "6–10 hours",
];

test("take the quiz from /paths, open the best match and read about the career", async ({ page }) => {
  await page.goto("/paths");
  await page.getByRole("link", { name: /Take the 2-minute quiz/ }).click();
  await expect(page).toHaveURL(/\/paths\/find$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Find your roadmap/);

  await page.getByRole("button", { name: /Start the quiz/ }).click();
  for (const [i, label] of BUILDER.entries()) {
    await expect(page.getByText(`Question ${i + 1} of ${BUILDER.length}`)).toBeVisible();
    await page.getByRole("button", { name: label }).click();
  }

  await expect(page.getByRole("heading", { name: "Your best matches" })).toBeVisible();
  // the answers are in the URL: a reload keeps the result
  await expect(page).toHaveURL(/\?a=1\.1\.0\.0\.0\.0\.1\.1$/);
  await page.reload();
  const best = page.getByRole("article").first();
  await expect(best.getByRole("heading", { name: "Backend Developer" })).toBeVisible();
  await expect(best.getByText("Strong match")).toBeVisible();

  await best.getByRole("link", { name: /Open roadmap/ }).click();
  await expect(page).toHaveURL(/\/paths\/backend-developer$/);
  const career = page.getByRole("region", { name: "What the job is like" });
  await expect(career.getByText("High demand")).toBeVisible();
  await expect(career.getByText("8 – 12 months")).toBeVisible();
});
