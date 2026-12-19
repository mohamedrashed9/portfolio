import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup } from "@testing-library/react";
import { SiteHeader } from "./site-header";

afterEach(cleanup);

describe("SiteHeader", () => {
  it("opens a menu with every section link on small screens, and closes it after a link is picked", async () => {
    const user = userEvent.setup();
    render(<SiteHeader name="Mohamed Rashed" cvUrl="/cv.pdf" locale="en" />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("navigation", { name: "Menu" });
    const links = within(menu).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      expect.arrayContaining(["#work", "#skills", "#experience", "#contact"]),
    );

    await user.click(within(menu).getByRole("link", { name: "Skills" }));
    expect(screen.queryByRole("navigation", { name: "Menu" })).toBeNull();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu with the Escape key", async () => {
    const user = userEvent.setup();
    render(<SiteHeader name="Mohamed Rashed" cvUrl="/cv.pdf" locale="en" />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Menu" })).toBeNull();
  });

  it("links the English page to the Arabic one", () => {
    render(<SiteHeader name="Mohamed Rashed" cvUrl="/cv.pdf" locale="en" />);

    const switcher = screen.getByRole("link", { name: "العربية" });
    expect(switcher).toHaveAttribute("href", "/ar");
    expect(switcher).toHaveAttribute("lang", "ar");
    expect(switcher).toHaveAttribute("hreflang", "ar");
  });

  it("shows Arabic labels on the Arabic page and links back to English", async () => {
    const user = userEvent.setup();
    render(<SiteHeader name="محمد راشد" cvUrl="/cv.pdf" locale="ar" />);

    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/");
    await user.click(screen.getByRole("button", { name: "فتح القائمة" }));
    const menu = screen.getByRole("navigation", { name: "القائمة" });
    expect(within(menu).getByRole("link", { name: "المهارات" })).toHaveAttribute("href", "#skills");
  });

  it("links the English page to both the Arabic and the Russian pages", () => {
    render(<SiteHeader name="Mohamed Rashed" cvUrl="/cv.pdf" locale="en" />);

    expect(screen.getByRole("link", { name: "العربية" })).toHaveAttribute("href", "/ar");
    const russian = screen.getByRole("link", { name: "Русский" });
    expect(russian).toHaveAttribute("href", "/ru");
    expect(russian).toHaveAttribute("hreflang", "ru");
  });

  it("shows Russian labels on the Russian page and links to the other two languages", async () => {
    const user = userEvent.setup();
    render(<SiteHeader name="Мохамед Рашед" cvUrl="/cv.pdf" locale="ru" />);

    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "العربية" })).toHaveAttribute("href", "/ar");
    await user.click(screen.getByRole("button", { name: "Открыть меню" }));
    const menu = screen.getByRole("navigation", { name: "Меню" });
    expect(within(menu).getByRole("link", { name: "Навыки" })).toHaveAttribute("href", "#skills");
  });
});
