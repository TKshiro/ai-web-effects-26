import { mkdir, readFile, readdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const effects = path.join(root, "effects");
const site = "/agent/tools/web-effects";

const vol3Slug = {
  typing: "typing-animation",
  "text-reveal": "text-animation",
  gradient: "gradient-animation",
  marquee: "infinite-slider",
  zoom: "image-zoom",
  loading: "loading-animation",
  toggle: "toggle-switch",
  float: "floating-label",
  password: "password-toggle",
  valid: "form-validation",
  file: "file-upload",
  like: "like-button",
  copy: "copy-button",
  more: "load-more",
  sheet: "bottom-sheet",
  swipe: "swipe-delete",
};

const vol1Guides = new Set([
  "mouse-stalker", "scroll-animation", "hamburger-menu", "accordion", "modal",
  "carousel", "tabs", "hover-effects", "dark-mode-toggle", "glassmorphism",
  "page-transition", "count-up",
]);

function bare(folder) {
  return folder.replace(/^\d+-/, "");
}

function slugFor(group, folder) {
  const b = bare(folder);
  if (group === "vol3" && vol3Slug[b]) return vol3Slug[b];
  return b;
}

function groupLabel(key) {
  if (key === "vol1") return { ja: "Vol.1 基本", en: "Vol.1 basics" };
  if (key === "vol2") return { ja: "Vol.2 上質", en: "Vol.2 refined" };
  return { ja: "Vol.3 定番UI", en: "Vol.3 standard UI" };
}

async function readNames(file) {
  const html = await readFile(file, "utf8");
  const h1 = html.match(/<h1>([\s\S]*?)<\/h1>/);
  const block = h1 ? h1[1] : "";
  const en = (block.match(/<span[^>]*lang="en"[^>]*>([\s\S]*?)<\/span>/) || [, ""])[1].trim();
  const ja = block.replace(/<span[\s\S]*?<\/span>/, "").replace(/<[^>]+>/g, "").trim();
  const prompt = (html.match(/<pre[^>]*>([\s\S]*?)<\/pre>/) || [, ""])[1].replace(/\s+/g, " ").trim();
  return { ja, en, prompt };
}

async function detailPrompts(slug) {
  try {
    const html = await readFile(path.join(site, slug + ".html"), "utf8");
    const blocks = [...html.matchAll(/<p class="fxd-label">([^<]+)<\/p><pre>([\s\S]*?)<\/pre>/g)];
    const out = {};
    for (const m of blocks) {
      const label = m[1];
      const text = m[2].trim();
      if (label.startsWith("基本")) out.basic = text;
      else if (label.startsWith("数値")) out.custom = text;
      else if (label.startsWith("うまく")) out.fix = text;
    }
    return out.basic ? out : null;
  } catch {
    return null;
  }
}

function escapeTpl(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

async function writeFramework(dir, slug) {
  const css = await readFile(path.join(dir, "style.css"), "utf8");
  const js = await readFile(path.join(dir, "script.js"), "utf8");
  const html = await readFile(path.join(dir, "index.html"), "utf8");
  const stage = (html.match(/<div class="stage"[^>]*>([\s\S]*?)<\/div>\s*(?:<h2>|<\/main>)/) || [, ""])[1];
  const markup = `<div class="stage">${stage || ""}</div>`;
  const reactDir = path.join(dir, "react");
  const vueDir = path.join(dir, "vue");
  await mkdir(reactDir, { recursive: true });
  await mkdir(vueDir, { recursive: true });
  const name = slug.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("");
  const react = `import { useEffect, useRef } from "react";

const css = \`${escapeTpl(css)}\`;
const html = \`${escapeTpl(markup)}\`;
const script = \`${escapeTpl(js)}\`;

export function ${name}() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    root.innerHTML = html;
    const style = document.createElement("style");
    style.setAttribute("data-protech-fx", ${JSON.stringify(slug)});
    style.textContent = css;
    document.head.appendChild(style);
    try { (new Function(script))(); } catch (e) { /* sample script */ }
    return () => style.remove();
  }, []);
  return <div ref={ref} />;
}
`;
  const vue = `<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
const root = ref(null);
let style;
const css = \`${escapeTpl(css)}\`;
const html = \`${escapeTpl(markup)}\`;
const script = \`${escapeTpl(js)}\`;
onMounted(() => {
  root.value.innerHTML = html;
  style = document.createElement("style");
  style.setAttribute("data-protech-fx", ${JSON.stringify(slug)});
  style.textContent = css;
  document.head.appendChild(style);
  try { (new Function(script))(); } catch (e) { /* sample script */ }
});
onBeforeUnmount(() => { if (style) style.remove(); });
</script>
<template><div ref="root"></div></template>
`;
  await writeFile(path.join(reactDir, "Effect.jsx"), react);
  await writeFile(path.join(vueDir, "Effect.vue"), vue);
  await copyFile(path.join(dir, "style.css"), path.join(reactDir, "effect.css"));
}

async function walk(dir) {
  const names = await readdir(dir, { withFileTypes: true });
  return names.filter((d) => d.isDirectory()).map((d) => d.name).sort();
}

const entries = new Map();

async function addEntry(groupKey, folder, dir) {
  const slug = slugFor(groupKey, folder);
  if (entries.has(slug)) return;
  const names = await readNames(path.join(dir, "index.html"));
  const isGuide = dir.includes(`${path.sep}guides${path.sep}`);
  const number = (folder.match(/^(\d+)/) || [, ""])[1];
  let url;
  const prompts = await detailPrompts(slug);
  if (prompts) url = `https://ai.pro-tech.jp/tools/web-effects/${slug}`;
  else if (groupKey === "vol2") url = `https://ai.pro-tech.jp/tools/web-effects-20${number ? "#effect-" + number : ""}`;
  else if (groupKey === "vol3") url = `https://ai.pro-tech.jp/tools/web-effects-3${number ? "#effect-" + number : ""}`;
  else url = `https://ai.pro-tech.jp/tools/web-effects${number ? "#effect-" + number : ""}`;
  const rel = path.relative(root, dir).split(path.sep).join("/");
  const files = {
    html: ["index.html", "style.css", "script.js"].map((f) => `${rel}/${f}`),
    react: [],
    vue: [],
  };
  if (isGuide) {
    await writeFramework(dir, slug);
    files.react = [`${rel}/react/Effect.jsx`, `${rel}/react/effect.css`];
    files.vue = [`${rel}/vue/Effect.vue`];
  }
  const g = isGuide && vol1Guides.has(slug) ? "vol1" : isGuide && groupKey === "guides" ? "vol3" : groupKey;
  const label = groupLabel(g === "guides" ? "vol3" : g);
  entries.set(slug, {
    slug,
    nameJa: names.ja,
    nameEn: names.en,
    group: label.ja,
    groupEn: label.en,
    frameworks: isGuide ? ["html", "react", "vue"] : ["html"],
    files,
    prompts: prompts || { basic: names.prompt, custom: "", fix: "" },
    url,
  });
}

for (const folder of await walk(path.join(effects, "guides"))) {
  const key = vol1Guides.has(folder) ? "vol1" : "vol3";
  await addEntry(key, folder, path.join(effects, "guides", folder));
}
const vol1 = await walk(effects);
for (const folder of vol1) {
  if (folder === "guides" || folder === "vol2" || folder === "vol3") continue;
  await addEntry("vol1", folder, path.join(effects, folder));
}
for (const folder of await walk(path.join(effects, "vol2"))) {
  await addEntry("vol2", folder, path.join(effects, "vol2", folder));
}
for (const folder of await walk(path.join(effects, "vol3"))) {
  await addEntry("vol3", folder, path.join(effects, "vol3", folder));
}

const list = [...entries.values()];
await writeFile(path.join(root, "registry.json"), JSON.stringify(list, null, 2) + "\n");
console.log("registry", list.length, "with react", list.filter((e) => e.frameworks.includes("react")).length);
