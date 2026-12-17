import { createRequire } from 'module';

createRequire(import.meta.url);

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/note-url.ts
var stripSlashes = (value) => value.replace(/^\/+/, "").replace(/\/+$/, "");
var normalizeBasePath = (basePath) => {
  const trimmed = stripSlashes(basePath);
  return trimmed.length === 0 ? "" : `/${trimmed}`;
};
var toBaseUrl = (baseUrl) => {
  if (/^https?:\/\//i.test(baseUrl)) return baseUrl;
  if (baseUrl.startsWith("//")) return `https:${baseUrl}`;
  if (baseUrl.startsWith("/")) return `https://example.com${baseUrl}`;
  return `https://${baseUrl}`;
};
var getBasePathFromBaseUrl = (baseUrl) => {
  if (!baseUrl) return "";
  try {
    const url = new URL(toBaseUrl(baseUrl));
    return normalizeBasePath(url.pathname);
  } catch {
    return "";
  }
};

// src/random-note.ts
var markdownExtensions = [".md", ".markdown"];
var excludedSlugPrefixes = ["tag/", "tags/", "folder/", "folders/"];
var excludedSlugs = ["tag", "tags", "folder", "folders"];
var normalizePath = (value) => typeof value === "string" ? value.replace(/\\/g, "/").toLowerCase() : "";
var normalizeSlug = (value) => typeof value === "string" ? value.replace(/^\/+/, "").replace(/\/+$/, "") : "";
var getTitle = (file) => {
  const frontmatter = file.frontmatter;
  if (typeof frontmatter?.title === "string" && frontmatter.title.trim().length > 0) {
    return frontmatter.title;
  }
  if (typeof file.slug === "string") {
    const parts = file.slug.split("/");
    return parts.at(-1) ?? file.slug;
  }
  return "Untitled";
};
var isMarkdownVaultFile = (file) => {
  const filePath = normalizePath(file.filePath ?? file.relativePath);
  return markdownExtensions.some((extension) => filePath.endsWith(extension));
};
var isContentPage = (file) => {
  if (!isMarkdownVaultFile(file)) return false;
  const explicitPageType = file.pageType ?? file.type;
  if (typeof explicitPageType === "string" && explicitPageType !== "content") {
    return false;
  }
  const slug = normalizeSlug(file.slug);
  if (excludedSlugs.includes(slug)) return false;
  if (excludedSlugPrefixes.some((prefix) => slug.startsWith(prefix))) return false;
  return true;
};
var getRandomNoteCandidates = (allFiles, currentSlug, includeCurrentPage = false) => {
  const normalizedCurrentSlug = typeof currentSlug === "string" ? currentSlug : void 0;
  return allFiles.filter((file) => typeof file.slug === "string").filter(isContentPage).filter((file) => includeCurrentPage || file.slug !== normalizedCurrentSlug).map((file) => ({
    slug: file.slug,
    title: getTitle(file)
  }));
};

// src/components/styles/random-note.scss
var random_note_default = '.random-note {\n  align-items: center;\n  background: transparent;\n  border: 0;\n  color: var(--darkgray);\n  cursor: pointer;\n  display: inline-flex;\n  height: 2rem;\n  justify-content: center;\n  padding: 0;\n  width: 2rem;\n}\n.random-note:hover, .random-note:focus-visible {\n  color: var(--secondary);\n}\n.random-note:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\n.random-note:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n\n.random-note-die {\n  border: 1.75px solid currentColor;\n  border-radius: 4px;\n  box-sizing: border-box;\n  flex: 0 0 auto;\n  height: 1.25rem;\n  padding: 2px;\n  position: relative;\n  width: 1.25rem;\n}\n\n.random-note-dot {\n  background: currentColor;\n  border-radius: 50%;\n  display: none;\n  height: 3px;\n  left: 50%;\n  position: absolute;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  width: 3px;\n}\n\n.random-note-dot-1 {\n  left: 25%;\n  top: 25%;\n}\n\n.random-note-dot-2 {\n  left: 50%;\n  top: 25%;\n}\n\n.random-note-dot-3 {\n  left: 75%;\n  top: 25%;\n}\n\n.random-note-dot-4 {\n  left: 25%;\n  top: 50%;\n}\n\n.random-note-dot-5 {\n  left: 50%;\n  top: 50%;\n}\n\n.random-note-dot-6 {\n  left: 75%;\n  top: 50%;\n}\n\n.random-note-dot-7 {\n  left: 25%;\n  top: 75%;\n}\n\n.random-note-dot-8 {\n  left: 50%;\n  top: 75%;\n}\n\n.random-note-dot-9 {\n  left: 75%;\n  top: 75%;\n}\n\n.random-note[data-face="1"] .random-note-dot-5,\n.random-note[data-face="2"] .random-note-dot-1,\n.random-note[data-face="2"] .random-note-dot-9,\n.random-note[data-face="3"] .random-note-dot-1,\n.random-note[data-face="3"] .random-note-dot-5,\n.random-note[data-face="3"] .random-note-dot-9,\n.random-note[data-face="4"] .random-note-dot-1,\n.random-note[data-face="4"] .random-note-dot-3,\n.random-note[data-face="4"] .random-note-dot-7,\n.random-note[data-face="4"] .random-note-dot-9,\n.random-note[data-face="5"] .random-note-dot-1,\n.random-note[data-face="5"] .random-note-dot-3,\n.random-note[data-face="5"] .random-note-dot-5,\n.random-note[data-face="5"] .random-note-dot-7,\n.random-note[data-face="5"] .random-note-dot-9,\n.random-note[data-face="6"] .random-note-dot-1,\n.random-note[data-face="6"] .random-note-dot-3,\n.random-note[data-face="6"] .random-note-dot-4,\n.random-note[data-face="6"] .random-note-dot-6,\n.random-note[data-face="6"] .random-note-dot-7,\n.random-note[data-face="6"] .random-note-dot-9 {\n  display: block;\n}';

// src/components/scripts/random-note.inline.ts
var random_note_inline_default = 'var s=t=>t.replace(/^\\/+/,"").replace(/\\/+$/,""),d=t=>s(t).replace(/\\/index$/,""),m=t=>{let e=d(t);return e==="index"?"":e},g=t=>{let e=s(t);return e.length===0?"":`/${e}`};var p=(t,e)=>{let n=d(t);if(n.length===0)return"";let r=s(decodeURIComponent(e));return r===n||!r.endsWith(`/${n}`)?"":g(r.slice(0,-n.length))},l=t=>{let e=t.bodyBasePath??t.buttonBasePath,n=e!==void 0?g(e):p(t.currentSlug??"",t.currentPath??""),r=m(t.slug);return r.length>0?`${n}/${r}`:`${n}/`};var o="quartz-random-note-pending-face",w=()=>String(Math.floor(Math.random()*6)+1),h=t=>{let e=t.dataset.notes;if(!e)return[];try{let n=JSON.parse(e);return Array.isArray(n)?n.filter(r=>typeof r.slug=="string"&&r.slug.length>0):[]}catch{return[]}},y=async()=>{try{return new Set(Object.keys(await fetchData))}catch{return null}},N=async t=>{let e=await y();return e?t.filter(n=>e.has(n.slug)):t},P=(t,e)=>{let n=l({slug:t,buttonBasePath:e.dataset.basepath,bodyBasePath:document.body?.dataset.basepath,currentSlug:e.dataset.currentSlug??"",currentPath:window.location.pathname});return new URL(n,window.location.origin)},S=async(t,e)=>{let n=P(t,e);if(window.spaNavigate){await window.spaNavigate(n,!1);return}window.location.assign(n)},i=()=>{let t=document.querySelectorAll("[data-random-note]"),e=[],n=sessionStorage.getItem(o);n&&sessionStorage.removeItem(o);for(let r of t){if(n&&(r.dataset.face=n),r.dataset.randomNoteBound==="true")continue;r.dataset.randomNoteBound="true";let f=h(r);r.toggleAttribute("disabled",f.length===0);let c=async()=>{let a=await N(h(r));if(a.length===0)return;let u=a[Math.floor(Math.random()*a.length)];u&&(sessionStorage.setItem(o,w()),await S(u.slug,r))};r.addEventListener("click",c),e.push(()=>r.removeEventListener("click",c))}window.addCleanup&&window.addCleanup(()=>e.forEach(r=>r()))};typeof document<"u"&&(i(),document.addEventListener("nav",i),document.addEventListener("render",i));\n';
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, o2, r2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((o2 = i2.constructor) && null != o2.getDerivedStateFromError && (i2.setState(o2.getDerivedStateFromError(n2)), r2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), r2 = i2.__d), r2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout;

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/RandomNote.tsx
var isDevServe = (ctx) => {
  const argv = ctx?.argv;
  return argv?.serve === true;
};
var dieDots = Array.from({ length: 9 }, (_, index) => /* @__PURE__ */ u2("span", { class: `random-note-dot random-note-dot-${index + 1}` }));
var RandomNote_default = ((opts) => {
  const { className = "", label = "Open a random note", includeCurrentPage = false } = opts ?? {};
  const Component = (props) => {
    const notes = getRandomNoteCandidates(props.allFiles, props.fileData?.slug, includeCurrentPage);
    const basePath = isDevServe(props.ctx) ? "" : getBasePathFromBaseUrl(props.cfg?.baseUrl);
    return /* @__PURE__ */ u2(
      "button",
      {
        type: "button",
        class: classNames("random-note", className, props.displayClass),
        "aria-label": label,
        title: label,
        "data-random-note": true,
        "data-notes": JSON.stringify(notes),
        "data-basepath": basePath,
        "data-current-slug": props.fileData?.slug,
        "data-face": "1",
        children: /* @__PURE__ */ u2("span", { class: "random-note-die", "aria-hidden": "true", children: dieDots })
      }
    );
  };
  Component.css = random_note_default;
  Component.afterDOMLoaded = random_note_inline_default;
  return Component;
});

export { RandomNote_default as RandomNote };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map