import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import type { Job } from "../../content/jobs";
import { JobList } from "../JobList/JobList";
import { JobPosting } from "./JobPosting";

const job: Job = {
  slug: "pflegefachkraft-teilzeit",
  title: "Pflegefachkraft in Teilzeit",
  intro: "Willkommen im Team.",
  scope: "Teilzeit, 20 Stunden pro Woche",
  location: "Testort",
  tasks: ["Behandlungspflege bei Hausbesuchen"],
  requirements: ["Examen als Pflegefachkraft"],
  offer: [],
  draft: false,
};

function renderWithRouter(element: React.ReactElement) {
  const Stub = createRoutesStub([{ path: "/", Component: () => element }]);
  render(<Stub />);
}

describe("JobPosting", () => {
  it("shows the heading, intro and facts without a publication date and links to the application", () => {
    renderWithRouter(<JobPosting job={job} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pflegefachkraft in Teilzeit");
    expect(screen.getByText("Willkommen im Team.")).toBeInTheDocument();
    expect(screen.queryByText(/Veröffentlicht/)).not.toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: "Auf diese Stelle bewerben" })) {
      expect(link).toHaveAttribute("href", "/karriere/bewerben?stelle=pflegefachkraft-teilzeit");
    }
  });

  it("never invents an offer when the client has not confirmed one", () => {
    renderWithRouter(<JobPosting job={job} />);

    const offer = screen.getByRole("region", { name: "Was wir dir bieten" });
    expect(within(offer).getByText(/INHALT FEHLT/)).toBeInTheDocument();
    expect(within(offer).queryByRole("listitem")).not.toBeInTheDocument();
  });
});

describe("JobList", () => {
  it("links each job and shows scope and location", () => {
    renderWithRouter(<JobList jobs={[job]} />);

    expect(screen.getByRole("link", { name: "Pflegefachkraft in Teilzeit" })).toHaveAttribute(
      "href",
      "/karriere/pflegefachkraft-teilzeit",
    );
    expect(screen.getByText("Teilzeit, 20 Stunden pro Woche · Testort")).toBeInTheDocument();
  });

  it("adds the subtitle after a comma in the list and after a dash in the heading", () => {
    const deputy = { ...job, subtitle: "gern auch als Stellvertretung" };
    renderWithRouter(
      <>
        <JobList jobs={[deputy]} />
        <JobPosting job={deputy} />
      </>,
    );

    expect(screen.getByRole("link", { name: "Pflegefachkraft in Teilzeit, gern auch als Stellvertretung" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Pflegefachkraft in Teilzeit – gern auch als Stellvertretung",
    );
  });

  it("marks unreviewed tasks and requirements as a draft", () => {
    renderWithRouter(<JobPosting job={{ ...job, draft: true }} />);

    expect(screen.getByText(/ENTWURF/)).toBeInTheDocument();
  });
});
