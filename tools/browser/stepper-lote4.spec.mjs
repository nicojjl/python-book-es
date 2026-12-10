import { expect, test } from "@playwright/test";

test.use({ serviceWorkers: "block" });

const lessons = {
  "m15-leccion-5": ["m15-flujo-cambio"],
  "m16-leccion-3": ["m16-busqueda-lineal-vs-binaria", "m16-ordenamiento"],
  "m16-leccion-1": ["m16-bigo-contador"],
  "m17-leccion-1": ["m17-texto-unicode"],
  "m17-l4": ["m17-regex"],
  "m18-leccion-1": ["m18-secuencial-vs-concurrente"],
  "m18-leccion-4": ["m18-async-await"],
  "mdb-leccion-2": ["mdb-sql-etapas"],
  "mdb-leccion-5": ["mdb-transaccion"],
  "mauto-leccion-3": ["mauto-flujo"],
  "mweb-leccion-3": ["mweb-peticion"],
  "mdatos-leccion-2": ["mdatos-limpieza"],
  "mportafolio-guia": ["mportafolio-requisito"],
};

test("las 14 animaciones y rutas cargan solo los datos de su módulo a 375 px", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 850 });
  const loaded = new Set();
  let requests = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes("/data/anim/")) requests.push(path);
  });
  for (const [lesson, ids] of Object.entries(lessons)) {
    requests = [];
    await page.goto("/index.html#" + lesson);
    for (const id of ids) {
      const stepper = page.locator('[data-anim="' + id + '"]');
      await expect(stepper.getByLabel("Velocidad").locator("option")).toHaveText(["0.5×", "1×", "2×"]);
      await expect(stepper.getByRole("button", { name: "Reproducir" })).toBeDisabled();
      expect(await stepper.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
    }
    const path = "/data/anim/" + lesson.split("-")[0] + ".json";
    if (!loaded.has(path)) expect(requests).toContain(path);
    expect(requests.every(requested => requested === path)).toBe(true);
    loaded.add(path);
  }
});

test("regex subraya los grupos y la tabla alternativa sigue el paso activo", async ({ page }) => {
  await page.goto("/index.html#m17-l4");
  const regex = page.getByRole("region", { name: "Una coincidencia y sus grupos" });
  await regex.getByRole("button", { name: "Paso 6", exact: true }).click();
  await expect(regex.locator("u").first()).toHaveText("CL-07");
  await regex.getByText("Ver este paso en tabla", { exact: true }).click();
  await expect(regex.getByRole("table").getByText("Coincidencia: CL-07", { exact: true })).toBeVisible();
  await regex.getByRole("button", { name: "07", exact: true }).click();
  await regex.getByRole("button", { name: "Paso 6", exact: true }).click();
  await expect(regex.locator("u").last()).toHaveText("15");
  await expect(regex.getByRole("table").getByText("Grupo 2: 15", { exact: true })).toBeVisible();
});

test("la petición HTTP compara JSON de éxito y error sin enviar peticiones HTTP de aplicación", async ({ page }) => {
  await page.goto("/index.html#mweb-leccion-3");
  const http = page.getByRole("region", { name: "Lee la respuesta de una petición simulada" });
  await http.getByRole("button", { name: "Paso 4", exact: true }).click();
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await http.getByRole("button", { name: "Sí, con información del error", exact: true }).click();
  await http.getByRole("button", { name: "Paso 4", exact: true }).click();
  await expect(http.getByText('{"precio": 3500, "moneda": "CLP"}', { exact: true })).toBeVisible();
  await expect(http.getByText('{"error": "producto no encontrado"}', { exact: true })).toBeVisible();
  expect(requests).toEqual([]);
});
