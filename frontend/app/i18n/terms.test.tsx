import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { plain, rich } from "./terms";

describe("German terms in translations", () => {
  it("marks the term as German", () => {
    const { container } = render(<p>{rich("care level ({de:Pflegegrad}) and more")}</p>);
    expect(container.innerHTML).toBe('<p><span>care level (<span lang="de" dir="ltr">Pflegegrad</span>) and more</span></p>');
  });

  it("leaves texts without terms alone and strips the marker for attributes", () => {
    expect(rich("Grundpflege")).toBe("Grundpflege");
    expect(plain("Basic care ({de:Grundpflege})")).toBe("Basic care (Grundpflege)");
  });
});
