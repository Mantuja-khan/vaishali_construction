import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { AppRoutes } from "../App";

describe("App routing", () => {
  it("renders the home page on /", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Building your vision/i);
  });

  it("renders the machinery page on /machinery", () => {
    render(
      <MemoryRouter initialEntries={["/machinery"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Machineries/i);
    expect(screen.getByRole("heading", { level: 2, name: /^Machinery$/i })).toBeInTheDocument();
    expect(
      screen.getAllByRole("img", { name: /Vaishnavi Construction machinery and equipment/i }),
    ).toHaveLength(11);
  });

  it("renders the gallery page on /gallery with folder headings", () => {
    render(
      <MemoryRouter initialEntries={["/gallery"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Our Gallery/i);
    expect(
      screen.getByRole("heading", { level: 2, name: /MS APL APOLLO PIPES MIRZAPUR VARANASI/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /MS VECTUS POLYMERS PVT\. LTD/i }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 2, name: /^MS VECTUS POLYMERS PVT\. LTD$/i }),
    ).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /VECTUS POLYMERS PVT\. LTD\. SULTANPUR UP \(ONGOING\)/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /^Gallery$/i }).length,
    ).toBeGreaterThanOrEqual(2);
    expect(
      screen.queryByRole("heading", { level: 2, name: /^Machinery$/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: /^images$/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /^Our Projects$/i }),
    ).not.toBeInTheDocument();
  });

  it("renders ongoing and completed project images matched from Excel", () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={["/projects?type=ongoing"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Ongoing Projects/i);
    expect(screen.getAllByRole("img", { name: /^Ongoing project \d+$/i })).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: /Open Ongoing project 1/i }));
    expect(screen.getByRole("dialog", { name: /Ongoing project 1/i })).toBeInTheDocument();
    expect(screen.getByText("1 / 5")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText("2 / 5")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={["/projects?type=completed"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Completed Projects/i);
    expect(screen.getAllByRole("img", { name: /^Completed project \d+$/i })).toHaveLength(22);
  });

  it("renders the certificates page on /certificates with ISO 9001:2015 certificate", () => {
    render(
      <MemoryRouter initialEntries={["/certificates"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Our Certificates/i);
    expect(
      screen.getByRole("img", { name: /ISO 9001:2015 Certificate of Registration/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("26MEQXO03")).toBeInTheDocument();
  });

  it("renders the repeated clients list on /about", () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: /List of the Repeated Client’s/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("TITAN BIOTECH LTD.")).toBeInTheDocument();
    expect(screen.getByText("REFLEX FOM")).toBeInTheDocument();
  });
});
