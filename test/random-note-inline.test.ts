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

describe("RandomNote inline navigation", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses the button base path when the current page is the home page", async () => {
    const spaNavigate = vi.fn(async (_url: URL) => {});
    const button = new FakeButton({
      notes: JSON.stringify([{ slug: "notes/beta", title: "Beta" }]),
      currentSlug: "index",
      basepath: "/quartz",
      face: "1",
    });

    vi.stubGlobal("document", {
      querySelectorAll: (selector: string) => (selector === "[data-random-note]" ? [button] : []),
      addEventListener: () => {},
      body: { dataset: {} },
    });
    vi.stubGlobal("window", {
      location: { pathname: "/quartz/", origin: "https://username.github.io" },
      spaNavigate,
      addCleanup: () => {},
    });
    vi.stubGlobal("sessionStorage", { getItem: () => null, setItem: () => {} });

    await import("../src/components/scripts/random-note.inline");

    button.click();
    await vi.waitFor(() => expect(spaNavigate).toHaveBeenCalledTimes(1));

    const [url] = spaNavigate.mock.calls[0] ?? [];
    expect(url).toBeInstanceOf(URL);
    expect(url?.pathname).toBe("/quartz/notes/beta");
  });
});
