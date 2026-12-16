import { copyFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { CTA, findEffect, loadRegistry, repoRoot } from "./registry.js";
import { serveMcp } from "./mcp.js";

const VERSION = "0.1.0";

function help(lang) {
  if (lang === "en") {
    return `protech-fx ${VERSION}
Copy a PROTECH web-effect sample into your project.

Usage
  protech-fx list [--json] [--lang ja|en]
  protech-fx add <slug...> [--html|--react|--vue] [--dir <path>] [--force]
  protech-fx prompt <slug> [--variant basic|custom|fix]
  protech-fx open <slug>
  protech-fx mcp
  protech-fx --help
  protech-fx --version

--html is the default. React and Vue exist for the guide effects.
Samples without those files are marked HTML only.
`;
  }
  return `protech-fx ${VERSION}
PROTECHのWebエフェクト見本を、自分のプロジェクトへコピーします。

使い方
  protech-fx list [--json] [--lang ja|en]
  protech-fx add <slug...> [--html|--react|--vue] [--dir <path>] [--force]
  protech-fx prompt <slug> [--variant basic|custom|fix]
  protech-fx open <slug>
  protech-fx mcp
  protech-fx --help
  protech-fx --version

標準は --html です。作り方のある見本は React と Vue もあります。
それ以外は HTML のみ、と list に出ます。
`;
}

function parse(argv) {
  const opt = {
    lang: "ja", json: false, framework: "html", dir: process.cwd(),
    force: false, variant: "basic", help: false, version: false, rest: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opt.help = true;
    else if (a === "--version" || a === "-v") opt.version = true;
    else if (a === "--json") opt.json = true;
    else if (a === "--force") opt.force = true;
    else if (a === "--html") opt.framework = "html";
    else if (a === "--react") opt.framework = "react";
    else if (a === "--vue") opt.framework = "vue";
    else if (a === "--lang") opt.lang = argv[++i] || "ja";
    else if (a === "--dir") opt.dir = argv[++i] || process.cwd();
    else if (a === "--variant") opt.variant = argv[++i] || "basic";
    else opt.rest.push(a);
  }
  if (opt.lang !== "ja" && opt.lang !== "en") opt.lang = "ja";
  return opt;
}

function t(lang, ja, en) {
  return lang === "en" ? en : ja;
}

export async function listText(lang) {
  const list = await loadRegistry();
  const groups = [];
  for (const item of list) {
    const name = lang === "en" ? item.groupEn : item.group;
    let g = groups.find((x) => x.name === name);
    if (!g) { g = { name, items: [] }; groups.push(g); }
    g.items.push(item);
  }
  const lines = [];
  for (const g of groups) {
    lines.push(g.name);
    for (const item of g.items) {
      const only = item.frameworks.length === 1
        ? t(lang, "  HTMLのみ", "  HTML only")
        : "  HTML / React / Vue";
      lines.push(`  ${item.slug}  ${item.nameJa}  ${item.nameEn}${only}`);
    }
  }
  return lines.join("\n");
}

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

export async function addEffects(slugs, opt) {
  const lines = [];
  for (const slug of slugs) {
    const item = await findEffect(slug);
    if (!item) {
      lines.push(t(opt.lang, `見つかりません: ${slug}`, `Not found: ${slug}`));
      continue;
    }
    const rels = item.files[opt.framework] || [];
    if (!rels.length) {
      lines.push(t(opt.lang,
        `${slug} は HTML のみです。--html でコピーできます。`,
        `${slug} is HTML only. Copy it with --html.`));
      lines.push(item.url);
      continue;
    }
    for (const rel of rels) {
      const src = path.join(repoRoot(), rel);
      const dest = path.join(opt.dir, slug, path.basename(rel));
      if (await exists(dest) && !opt.force) {
        lines.push(t(opt.lang, `スキップ（既にあります） ${dest}`, `skip (exists) ${dest}`));
        continue;
      }
      await mkdir(path.dirname(dest), { recursive: true });
      await copyFile(src, dest);
      lines.push(t(opt.lang, `書き込み ${dest}`, `wrote ${dest}`));
    }
    lines.push(item.url);
  }
  lines.push(CTA[opt.lang]);
  return lines.join("\n");
}

export async function promptText(slug, opt) {
  const item = await findEffect(slug);
  if (!item) return { code: 1, text: t(opt.lang, `見つかりません: ${slug}`, `Not found: ${slug}`) };
  const variant = opt.variant || "basic";
  let body = item.prompts[variant] || "";
  const lines = [];
  if (!body) {
    lines.push(t(opt.lang,
      `${variant} の文はありません。基本の文を出します。`,
      `No ${variant} prompt. Showing the basic one.`));
    body = item.prompts.basic || "";
  }
  lines.push(body);
  lines.push(item.url);
  lines.push(CTA[opt.lang]);
  return { code: 0, text: lines.join("\n") };
}

function openUrl(url) {
  if (process.env.PROTECH_FX_NO_OPEN === "1") return;
  const platform = process.platform;
  const cmd = platform === "darwin" ? "open" : platform === "win32" ? "cmd" : "xdg-open";
  const args = platform === "win32" ? ["/c", "start", "", url] : [url];
  try {
    const child = spawn(cmd, args, { stdio: "ignore", detached: true });
    child.on("error", () => {});
    child.unref();
  } catch { /* printing the URL is enough */ }
}

export async function run(argv) {
  const opt = parse(argv);
  if (opt.version) {
    console.log(VERSION);
    return 0;
  }
  if (opt.help || opt.rest.length === 0) {
    console.log(help(opt.lang));
    return 0;
  }
  const cmd = opt.rest[0];
  if (cmd === "list") {
    if (opt.json) console.log(JSON.stringify(await loadRegistry(), null, 2));
    else console.log(await listText(opt.lang));
    return 0;
  }
  if (cmd === "add") {
    const slugs = opt.rest.slice(1);
    if (!slugs.length) {
      console.error(t(opt.lang, "slug を指定してください。", "Pass at least one slug."));
      return 1;
    }
    console.log(await addEffects(slugs, opt));
    return 0;
  }
  if (cmd === "prompt") {
    const slug = opt.rest[1];
    if (!slug) {
      console.error(t(opt.lang, "slug を指定してください。", "Pass a slug."));
      return 1;
    }
    const out = await promptText(slug, opt);
    console.log(out.text);
    return out.code;
  }
  if (cmd === "open") {
    const slug = opt.rest[1];
    const item = slug ? await findEffect(slug) : null;
    if (!item) {
      console.error(t(opt.lang, `見つかりません: ${slug || ""}`, `Not found: ${slug || ""}`));
      return 1;
    }
    console.log(item.url);
    openUrl(item.url);
    return 0;
  }
  if (cmd === "mcp") {
    await serveMcp();
    return 0;
  }
  console.error(t(opt.lang, `不明なコマンド: ${cmd}`, `Unknown command: ${cmd}`));
  console.log(help(opt.lang));
  return 1;
}

export async function readPackageVersion() {
  const pkg = JSON.parse(await readFile(path.join(repoRoot(), "package.json"), "utf8"));
  return pkg.version;
}
