import { describe, expect, it, vi } from "vitest";
import type { QuartzComponentProps } from "@quartz-community/types";

vi.mock("../src/components/styles/random-note.scss", () => ({ default: "" }));
vi.mock("../src/components/scripts/random-note.inline.ts", () => ({ default: "" }));

import RandomNote from "../src/components/RandomNote";

const files = [
  { slug: "notes/alpha", filePath: "notes/alpha.md", frontmatter: { title: "Alpha" } },
  { slug: "notes/beta", filePath: "notes/beta.md", frontmatter: { title: "Beta" } },
] as Array<Record<string, unknown>>;

const renderButton = (props: Record<string, unknown>) => {
  const Component = RandomNote({ label: "Open a random note" });
  const vnode = Component(props as QuartzComponentProps) as { props: Record<string, unknown> };
  return vnode.props;
};

describe("RandomNote baseUrl", () => {
  it("embeds the configured baseUrl subpath on the button", () => {
    const props = {
      allFiles: files,
      fileData: { slug: "notes/alpha" },
      cfg: { baseUrl: "username.github.io/quartz" },
    };

    expect(renderButton(props)["data-basepath"]).toBe("/quartz");
  });

  it("does not prefix the subpath during local serve", () => {
    const props = {
      allFiles: files,
      fileData: { slug: "notes/alpha" },
      cfg: { baseUrl: "username.github.io/quartz" },
      ctx: { argv: { serve: true } },
    };

    expect(renderButton(props)["data-basepath"]).toBe("");
  });

  it("leaves the base path empty for a root deployment", () => {
    const props = {
      allFiles: files,
      fileData: { slug: "notes/alpha" },
      cfg: { baseUrl: "username.github.io" },
    };

    expect(renderButton(props)["data-basepath"]).toBe("");
  });
});
