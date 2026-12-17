const stripSlashes = (value: string) => value.replace(/^\/+/, "").replace(/\/+$/, "");

const cleanSlug = (slug: string) => stripSlashes(slug).replace(/\/index$/, "");

const cleanTargetSlug = (slug: string) => {
  const cleaned = cleanSlug(slug);
  return cleaned === "index" ? "" : cleaned;
};

const normalizeBasePath = (basePath: string): string => {
  const trimmed = stripSlashes(basePath);
  return trimmed.length === 0 ? "" : `/${trimmed}`;
};

const toBaseUrl = (baseUrl: string): string => {
  if (/^https?:\/\//i.test(baseUrl)) return baseUrl;
  if (baseUrl.startsWith("//")) return `https:${baseUrl}`;
  if (baseUrl.startsWith("/")) return `https://example.com${baseUrl}`;
  return `https://${baseUrl}`;
};

export const getBasePathFromBaseUrl = (baseUrl?: string): string => {
  if (!baseUrl) return "";

  try {
    const url = new URL(toBaseUrl(baseUrl));
    return normalizeBasePath(url.pathname);
  } catch {
    return "";
  }
};

const inferBasePath = (currentSlug: string, currentPath: string): string => {
  const slug = cleanSlug(currentSlug);
  if (slug.length === 0) return "";

  const path = stripSlashes(decodeURIComponent(currentPath));
  if (path === slug) return "";
  if (!path.endsWith(`/${slug}`)) return "";

  return normalizeBasePath(path.slice(0, -slug.length));
};

export interface NotePathOptions {
  slug: string;
  buttonBasePath?: string;
  bodyBasePath?: string;
  currentSlug?: string;
  currentPath?: string;
}

export const resolveNotePath = (options: NotePathOptions): string => {
  const configuredBasePath = options.bodyBasePath ?? options.buttonBasePath;
  const basePath =
    configuredBasePath !== undefined
      ? normalizeBasePath(configuredBasePath)
      : inferBasePath(options.currentSlug ?? "", options.currentPath ?? "");

  const target = cleanTargetSlug(options.slug);
  return target.length > 0 ? `${basePath}/${target}` : `${basePath}/`;
};
