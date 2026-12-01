// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { WikiProvider } from "../../context/WikiContext";
import { createWikiData } from "../../data";
import type { WikiConfig } from "../../types";
import { WikiHeader } from "./WikiHeader";

const data = createWikiData({ sectionsRu: { "/docs/ru/README.md": "# Главная" } });

const config: WikiConfig = {
  brand: { title: "Test Wiki" },
  headerLinks: [{ label: "youtube", url: "https://example.com/yt" }],
  cookieConsent: { enabled: false },
};

function renderHeader({ isMobile, collapsed }: { isMobile: boolean; collapsed: boolean }) {
  render(
    <WikiProvider config={config} data={data}>
      <MemoryRouter>
        <WikiHeader
          isMobile={isMobile}
          collapsed={collapsed}
          sidebarWidth={300}
          mobileMenuOpen={false}
          onToggleMobileMenu={() => {}}
          onOpenSearch={() => {}}
        />
      </MemoryRouter>
    </WikiProvider>,
  );
}

beforeAll(() => {
  // useTheme reads the system theme; jsdom does not implement matchMedia
  window.matchMedia = vi.fn().mockReturnValue({ matches: false }) as typeof window.matchMedia;
});

afterEach(cleanup);

describe("WikiHeader", () => {
  it("shows header links on desktop", () => {
    renderHeader({ isMobile: false, collapsed: false });
    expect(screen.getByText("youtube").getAttribute("href")).toBe("https://example.com/yt");
  });

  it("hides header links on mobile, where the menu lists them instead", () => {
    renderHeader({ isMobile: true, collapsed: false });
    expect(screen.queryByText("youtube")).toBeNull();
  });

  it("keeps the brand in the flow on mobile even if the desktop sidebar was collapsed", () => {
    renderHeader({ isMobile: true, collapsed: true });
    const brandBox = screen.getByText("Test Wiki").closest("a")?.parentElement;
    expect(brandBox?.className).not.toContain("absolute");
  });
});
