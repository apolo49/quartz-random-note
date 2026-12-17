import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

class FakeButton {
  dataset: Record<string, string>;
  private listeners = new Map<string, EventListener[]>();

  constructor(dataset: Record<string, string>) {
    this.dataset = dataset;
  }

  toggleAttribute(name: string, force?: boolean) {
    if (force) this.dataset[name] = "";
    else delete this.dataset[name];
  }

  addEventListener(type: string, listener: EventListener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type: string, listener: EventListener) {
    this.listeners.set(
      type,
      (this.listeners.get(type) ?? []).filter((item) => item !== listener),
    );
  }

  click() {
    for (const listener of this.listeners.get("click") ?? []) listener(new Event("click"));
  }
}

const runNavigation = async (
  buttonBasePath: string | undefined,
  bodyBasePath: string | undefined,
  currentPath: string,
) => {
  const spaNavigate = vi.fn(async (_url: URL) => {});
  const button = new FakeButton({
    notes: JSON.stringify([{ slug: "notes/beta", title: "Beta" }]),
    currentSlug: "index",
    ...(buttonBasePath === undefined ? {} : { basepath: buttonBasePath }),
    face: "1",
  });

  vi.stubGlobal("document", {
    querySelectorAll: (selector: string) => (selector === "[data-random-note]" ? [button] : []),
    addEventListener: () => {},
    body: { dataset: bodyBasePath === undefined ? {} : { basepath: bodyBasePath } },
  });
  vi.stubGlobal("window", {
    location: { pathname: currentPath, origin: "https://apolo49.github.io" },
    spaNavigate,
    addCleanup: () => {},
  });
  vi.stubGlobal("sessionStorage", { getItem: () => null, setItem: () => {} });

  await import("../src/components/scripts/random-note.inline");

  button.click();
  await vi.waitFor(() => expect(spaNavigate).toHaveBeenCalledTimes(1));

  const [url] = spaNavigate.mock.calls[0] ?? [];
  return url as URL;
};

describe("RandomNote inline navigation", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses the button base path when the current page is the home page", async () => {
    const url = await runNavigation("/quartz", undefined, "/quartz/");
    expect(url).toBeInstanceOf(URL);
    expect(url.pathname).toBe("/quartz/notes/beta");
  });

  it("uses the baseUrl subpath when the GitHub Pages home page is current", async () => {
    const url = await runNavigation(
      "/before-the-start-dnd-campaign-notes",
      undefined,
      "/before-the-start-dnd-campaign-notes/",
    );
    expect(url).toBeInstanceOf(URL);
    expect(url.pathname).toBe("/before-the-start-dnd-campaign-notes/notes/beta");
  });

  it("prefers the body base path on the GitHub Pages home page", async () => {
    const url = await runNavigation(
      "/other",
      "/before-the-start-dnd-campaign-notes",
      "/before-the-start-dnd-campaign-notes/",
    );
    expect(url).toBeInstanceOf(URL);
    expect(url.pathname).toBe("/before-the-start-dnd-campaign-notes/notes/beta");
  });
});
