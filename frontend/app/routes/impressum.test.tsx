import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { site } from "../content/site";
import Impressum from "./impressum";

describe("Impressum", () => {
  it("names register and institution code", () => {
    const Stub = createRoutesStub([{ path: "/impressum", Component: Impressum }]);
    render(<Stub initialEntries={["/impressum"]} />);

    expect(screen.getByText(site.register.number)).toBeInTheDocument();
    expect(screen.getByText("Institutionskennzeichen (IK)")).toBeInTheDocument();
    expect(screen.getByText("462560774")).toBeInTheDocument();
  });
});
