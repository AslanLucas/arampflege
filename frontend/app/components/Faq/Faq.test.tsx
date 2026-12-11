import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { faq } from "../../i18n/de/faq";
import { Faq } from "./Faq";

describe("Faq", () => {
  it("shows every question closed and opens an answer", () => {
    const { container } = render(<Faq items={faq.items} sourceLabel={faq.sourceLabel} />);

    const details = container.querySelectorAll("details");
    expect(details).toHaveLength(faq.items.length);
    details.forEach((item) => {
      expect(item).not.toHaveAttribute("open");
    });

    const question = screen.getByText("Was kostet Pflege mit Pflegegrad 2?");
    // The keyboard opens it the same way (Enter on the summary); Playwright tests that.
    fireEvent.click(question);
    expect(details[0]).toHaveAttribute("open");
    expect(screen.getByText(/bis zu 796 Euro im Monat/)).toBeVisible();
    expect(screen.getByText(/^Quelle: Bundesgesundheitsministerium/)).toBeVisible();
  });

  it("includes the customer's two questions", () => {
    const questions = faq.items.map((item) => item.question);
    expect(questions).toContain("Was kostet Pflege mit Pflegegrad 2?");
    expect(questions).toContain("Wie schnell können Sie anfangen?");
    expect(questions.length).toBeGreaterThanOrEqual(7);
  });
});
