import { describe, expect, it } from "vitest";
import { getBasePathFromBaseUrl, resolveNotePath } from "../src/note-url";

describe("getBasePathFromBaseUrl", () => {
  it("extracts the subpath from a Quartz baseUrl", () => {
    expect(getBasePathFromBaseUrl("username.github.io/quartz")).toBe("/quartz");
  });

  it("extracts the subpath from a GitHub Pages project baseUrl", () => {
    expect(getBasePathFromBaseUrl("apolo49.github.io/before-the-start-dnd-campaign-notes")).toBe(
      "/before-the-start-dnd-campaign-notes",
    );
  });

  it("tolerates a protocol and a trailing slash", () => {
    expect(getBasePathFromBaseUrl("https://username.github.io/quartz/")).toBe("/quartz");
  });

  it("tolerates a leading slash on the subpath", () => {
    expect(getBasePathFromBaseUrl("/quartz")).toBe("/quartz");
  });

  it("returns an empty path for a root deployment", () => {
    expect(getBasePathFromBaseUrl("username.github.io")).toBe("");
  });

  it("returns an empty path for an invalid baseUrl", () => {
    expect(getBasePathFromBaseUrl("")).toBe("");
    expect(getBasePathFromBaseUrl("https://")).toBe("");
  });
});

describe("resolveNotePath", () => {
  it("prefers the button base path", () => {
    expect(
      resolveNotePath({
        slug: "notes/beta",
        buttonBasePath: "/quartz",
        currentSlug: "notes/alpha",
        currentPath: "/quartz/notes/alpha",
      }),
    ).toBe("/quartz/notes/beta");
  });

  it("prefers the body base path", () => {
    expect(
      resolveNotePath({
        slug: "notes/beta",
        buttonBasePath: "/other",
        bodyBasePath: "/quartz",
        currentSlug: "notes/alpha",
        currentPath: "/quartz/notes/alpha",
      }),
    ).toBe("/quartz/notes/beta");
  });

  it("uses an empty body base path over a button path", () => {
    expect(
      resolveNotePath({ slug: "notes/beta", buttonBasePath: "/quartz", bodyBasePath: "" }),
    ).toBe("/notes/beta");
  });

  it("infers the base path from the current page", () => {
    expect(
      resolveNotePath({
        slug: "notes/beta",
        currentSlug: "notes/alpha",
        currentPath: "/quartz/notes/alpha",
      }),
    ).toBe("/quartz/notes/beta");
  });

  it("keeps the base path when linking to the home page", () => {
    expect(
      resolveNotePath({
        slug: "index",
        buttonBasePath: "/quartz",
        currentSlug: "notes/alpha",
        currentPath: "/quartz/notes/alpha",
      }),
    ).toBe("/quartz/");
  });

  it("keeps the GitHub Pages base path when linking from the home page", () => {
    expect(
      resolveNotePath({
        slug: "notes/beta",
        buttonBasePath: "/before-the-start-dnd-campaign-notes",
        currentSlug: "index",
        currentPath: "/before-the-start-dnd-campaign-notes/",
      }),
    ).toBe("/before-the-start-dnd-campaign-notes/notes/beta");
  });

  it("normalizes a trailing slash on the base path", () => {
    expect(resolveNotePath({ slug: "notes/beta", buttonBasePath: "/quartz/" })).toBe(
      "/quartz/notes/beta",
    );
  });

  it("works without a base path", () => {
    expect(
      resolveNotePath({
        slug: "notes/beta",
        currentSlug: "notes/alpha",
        currentPath: "/notes/alpha",
      }),
    ).toBe("/notes/beta");
  });
});
