import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { fill, fillNodes } from "./format";

describe("fill", () => {
  it("replaces known placeholders and leaves unknown ones visible", () => {
    expect(fill("{count} Leistungen, ein Team", { count: 6 })).toBe("6 Leistungen, ein Team");
    expect(fill("{phone} anrufen {missing}", { phone: "02562 8162218" })).toBe("02562 8162218 anrufen {missing}");
  });
});

describe("fillNodes", () => {
  it("puts elements where the translation places them", () => {
    const { container } = render(
      <p>{fillNodes("{home} oder {call}.", { home: <a href="/">Start</a>, call: <a href="tel:1">anrufen</a> })}</p>,
    );

    expect(container.innerHTML).toBe('<p><a href="/">Start</a> oder <a href="tel:1">anrufen</a>.</p>');
  });

  it("wraps the template's own words but keeps the spaces outside", () => {
    const { container } = render(
      <p>{fillNodes("{phone} anrufen", { phone: "0123" }, (text) => <span>{text}</span>)}</p>,
    );

    expect(container.innerHTML).toBe("<p>0123 <span>anrufen</span></p>");
  });
});
