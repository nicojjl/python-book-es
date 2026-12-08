import { expect, test } from "@playwright/test";

for (const { id, term } of [
  { id: "b1-u7-l1", term: "actually" },
  { id: "b2-u1-l1", term: "facility" },
]) {
  test(id + " combina comprensión y evidencia, y muestra una glosa en dos pasos", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/index.html#ingles-" + id);
    await expect(page.locator("body")).toHaveAttribute("data-lesson-id", id);
    const article = page.locator("#chapter-article");

    const trap = article.locator('.gloss-btn[data-kind="trap"][data-term="' + term + '"]');
    const collocation = await trap.getAttribute("data-colloc");
    expect(collocation).toBeTruthy();
    const card = article.locator('.vocab-card[data-vocab-term="' + term + '"]');
    await expect(card.locator(".vocab-colloc")).toHaveText(collocation);
    await expect(card.locator(".vocab-ex")).not.toHaveText(await trap.getAttribute("data-hint-en"));

    await trap.click();
    const popover = page.locator("#gloss-popover");
    await expect(popover.locator(".gloss-pop-hint-en")).toBeVisible();
    await expect(popover.locator(".gloss-pop-es")).toBeHidden();
    await popover.getByRole("button", { name: "Ver en español" }).click();
    await expect(popover.locator(".gloss-pop-es")).toHaveText(await trap.getAttribute("data-es"));
    await expect(popover).toContainText(collocation);
    await popover.getByRole("button", { name: "Cerrar glosa" }).click();

    const questions = article.locator("#stage-4").locator("..").locator(".quiz-question");
    await expect(questions).toHaveCount(5);
    const fields = await questions.all();
    expect(await Promise.all(fields.map(field => field.getAttribute("data-skill"))))
      .toEqual(["main", "detail", "grammar", "vocabulary", "tfng"]);
    for (const field of fields) {
      const answer = await field.getAttribute("data-answer");
      await field.locator('input[value="' + answer + '"]').check();
    }
    const submit = article.locator("#check-quiz-btn");
    const summary = article.locator("#quiz-summary");
    const evidence = article.locator(".quiz-evidence-select");
    await expect(evidence).toHaveCount(1);
    await submit.click();
    await expect(summary).toContainText("Selecciona la evidencia");

    const expected = await fields[4].getAttribute("data-evidence");
    const options = await evidence.locator("option").evaluateAll(nodes => nodes.map(node => node.value).filter(Boolean));
    expect(options).toContain("No aparece en el texto");
    await evidence.selectOption(options.find(option => option !== expected));
    await submit.click();
    await expect(summary).toContainText("4/5 respuestas correctas");
    await evidence.selectOption(expected);
    await submit.click();
    await expect(summary).toContainText("5/5 respuestas correctas");
    expect(errors).toEqual([]);
  });
}
