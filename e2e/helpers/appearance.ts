import { expect, type Page } from "@playwright/test";

export async function setDensity(page: Page, density: string) {
	const toggle = page.getByRole("banner").getByRole("button", {
		name: "Compact density",
		exact: true,
	});
	await expect(toggle).toBeEnabled();
	const pressed = String(density === "compact");
	if ((await toggle.getAttribute("aria-pressed")) !== pressed) {
		await toggle.click();
	}
	await expect(toggle).toHaveAttribute("aria-pressed", pressed);
}
