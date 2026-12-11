import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { MobileContactBar } from "../MobileContactBar/MobileContactBar";
import { ContactPanel } from "./ContactPanel";

// Once the customer has a WhatsApp Business number, site.whatsapp is set. This test number shows
// what then appears; ContactPanel.test.tsx covers today's state without a number.
vi.mock("../../content/site", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../content/site")>();
  return { ...actual, site: { ...actual.site, whatsapp: { number: "4915112345678", display: "0151 12345678" } } };
});

function renderWith(Component: () => ReactNode) {
  const Stub = createRoutesStub([{ path: "/", Component }]);
  render(<Stub />);
}

describe("WhatsApp with a number", () => {
  it("links the number in the contact card as a plain wa.me link", () => {
    renderWith(ContactPanel);

    const link = screen.getByRole("link", { name: "Nachricht per WhatsApp an 0151 12345678" });
    expect(link).toHaveAttribute("href", "https://wa.me/4915112345678");
    expect(screen.queryByText(/INHALT FEHLT: WhatsApp/)).not.toBeInTheDocument();
  });

  it("adds a WhatsApp button to the mobile contact bar", () => {
    renderWith(MobileContactBar);

    const bar = screen.getByRole("complementary", { name: "Schnellkontakt" });
    expect(bar).toHaveAttribute("data-columns", "3");
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", "https://wa.me/4915112345678");
  });
});
