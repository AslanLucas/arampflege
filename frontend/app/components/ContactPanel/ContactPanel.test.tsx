import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { site } from "../../content/site";
import { de } from "../../i18n/de";
import { MobileContactBar } from "../MobileContactBar/MobileContactBar";
import { ContactPanel } from "./ContactPanel";

function renderPanel() {
  const Stub = createRoutesStub([{ path: "/", Component: ContactPanel }]);
  render(<Stub />);
}

describe("ContactPanel", () => {
  it("links every way to reach the office", () => {
    renderPanel();

    expect(screen.getByRole("link", { name: `${site.phone.display} anrufen` })).toHaveAttribute("href", site.phone.href);
    expect(screen.getByRole("link", { name: site.email.display })).toHaveAttribute("href", site.email.href);
    expect(screen.getByRole("link", { name: "Einsatzgebiet ansehen" })).toHaveAttribute("href", "/einsatzgebiet");
    expect(screen.getByText(site.address.street, { exact: false })).toBeInTheDocument();
  });

  it("shows the WhatsApp card with a placeholder until the number exists, and links the privacy notes", () => {
    renderPanel();

    expect(screen.getByRole("heading", { name: "WhatsApp" })).toBeInTheDocument();
    expect(screen.getByText("[[INHALT FEHLT: WhatsApp-Business-Nummer]]")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /WhatsApp an/ })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Hinweise zum Datenschutz bei WhatsApp" })).toHaveAttribute(
      "href",
      "/datenschutz#whatsapp-titel",
    );
  });

  it("shows a self-hosted map with attribution and a link to a map app", () => {
    renderPanel();

    const map = screen.getByRole("figure");
    expect(within(map).getByRole("img")).toHaveAttribute("src", "/images/karte-standort.webp");
    expect(within(map).getByRole("link", { name: "OpenStreetMap-Mitwirkende" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "In Google Maps öffnen" })).toHaveAttribute("href", site.address.mapUrl);
  });

  it("lists the office hours as a table with a row header per day", () => {
    renderPanel();

    const rows = within(screen.getByRole("table")).getAllByRole("rowheader").map((cell) => cell.textContent);
    expect(rows).toEqual(de.siteTexts.officeHoursByDay.map(({ days }) => days));
  });

  it("leaves WhatsApp out of the mobile contact bar until the number exists", () => {
    const Stub = createRoutesStub([{ path: "/", Component: MobileContactBar }]);
    render(<Stub />);

    expect(screen.getByRole("complementary", { name: "Schnellkontakt" })).toHaveAttribute("data-columns", "2");
    expect(screen.queryByRole("link", { name: "WhatsApp" })).not.toBeInTheDocument();
  });
});
