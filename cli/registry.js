import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function repoRoot() {
  return root;
}

let cache;
export async function loadRegistry() {
  if (!cache) {
    cache = JSON.parse(await readFile(path.join(root, "registry.json"), "utf8"));
  }
  return cache;
}

export async function findEffect(slug) {
  const list = await loadRegistry();
  return list.find((e) => e.slug === slug) || null;
}

export const CTA = {
  ja: "この動きをプロに任せる → https://ai.pro-tech.jp/contact",
  en: "Hand this motion to a pro → https://ai.pro-tech.jp/contact",
};
