import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const bin = path.join(root, "bin", "protech-fx.js");

function run(args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [bin, ...args], {
      cwd: root,
      env: { ...process.env, PROTECH_FX_NO_OPEN: "1", ...env },
    });
    let out = "";
    let err = "";
    child.stdout.on("data", (c) => { out += c; });
    child.stderr.on("data", (c) => { err += c; });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, out, err }));
  });
}

function frame(obj) {
  const json = JSON.stringify(obj);
  return `Content-Length: ${Buffer.byteLength(json)}\r\n\r\n${json}`;
}

test("list prints slug, Japanese name, and English name", async () => {
  const { code, out } = await run(["list"]);
  assert.equal(code, 0);
  assert.match(out, /sticky-header/);
  assert.match(out, /追従ヘッダー/);
  assert.match(out, /Sticky header/);
  assert.match(out, /HTMLのみ/);
});

test("list --json is an array of effects", async () => {
  const { code, out } = await run(["list", "--json"]);
  assert.equal(code, 0);
  const data = JSON.parse(out);
  assert.ok(data.length > 40);
  assert.ok(data.some((e) => e.slug === "mouse-stalker" && e.frameworks.includes("react")));
});

test("add copies html files and refuses to overwrite", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "pfx-"));
  const first = await run(["add", "sticky-header", "--dir", dir]);
  assert.equal(first.code, 0);
  assert.match(first.out, /書き込み/);
  assert.match(first.out, /この動きをプロに任せる → https:\/\/ai\.pro-tech\.jp\/contact/);
  assert.match(first.out, /https:\/\/ai\.pro-tech\.jp\/tools\/web-effects\/sticky-header/);
  const file = path.join(dir, "sticky-header", "index.html");
  await access(file);
  const second = await run(["add", "sticky-header", "--dir", dir]);
  assert.match(second.out, /スキップ/);
  const react = await run(["add", "sticky-header", "--react", "--dir", dir]);
  assert.match(react.out, /Effect\.jsx/);
  const jsx = await readFile(path.join(dir, "sticky-header", "Effect.jsx"), "utf8");
  assert.match(jsx, /export function/);
});

test("prompt prints the basic instruction and the contact line", async () => {
  const { code, out } = await run(["prompt", "loading-animation", "--variant", "basic"]);
  assert.equal(code, 0);
  assert.match(out, /ローディング|スピナー|カップ|読み込み/);
  assert.match(out, /この動きをプロに任せる → https:\/\/ai\.pro-tech\.jp\/contact/);
  const en = await run(["prompt", "loading-animation", "--lang", "en"]);
  assert.match(en.out, /Hand this motion to a pro/);
});

test("mcp initialize handshake", async () => {
  const child = spawn(process.execPath, [bin, "mcp"], { cwd: root });
  let buf = Buffer.alloc(0);
  const reply = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("mcp timeout")), 5000);
    child.stdout.on("data", (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      const sep = buf.indexOf("\r\n\r\n");
      if (sep < 0) return;
      const header = buf.slice(0, sep).toString();
      const m = header.match(/Content-Length:\s*(\d+)/i);
      if (!m) return;
      const len = Number(m[1]);
      const start = sep + 4;
      if (buf.length < start + len) return;
      clearTimeout(timer);
      resolve(JSON.parse(buf.slice(start, start + len).toString()));
    });
    child.on("error", reject);
  });
  child.stdin.write(frame({
    jsonrpc: "2.0", id: 1, method: "initialize",
    params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } },
  }));
  const msg = await reply;
  assert.equal(msg.id, 1);
  assert.equal(msg.result.serverInfo.name, "protech-fx");
  assert.equal(msg.result.protocolVersion, "2024-11-05");
  child.kill();
});
