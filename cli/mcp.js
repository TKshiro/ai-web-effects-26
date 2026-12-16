import { readFile } from "node:fs/promises";
import path from "node:path";
import { findEffect, loadRegistry, repoRoot } from "./registry.js";

const tools = [
  {
    name: "list_effects",
    description: "List PROTECH web-effect samples with slug, Japanese name, English name, and frameworks.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_effect",
    description: "Return the sample files for one effect. framework is html, react, or vue.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        framework: { type: "string", enum: ["html", "react", "vue"] },
      },
      required: ["slug"],
    },
  },
  {
    name: "get_prompt",
    description: "Return the AI prompt for one effect. variant is basic, custom, or fix.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        variant: { type: "string", enum: ["basic", "custom", "fix"] },
      },
      required: ["slug"],
    },
  },
];

function text(body) {
  return { content: [{ type: "text", text: body }] };
}

async function callTool(name, args) {
  args = args || {};
  if (name === "list_effects") {
    const list = await loadRegistry();
    const brief = list.map((e) => ({
      slug: e.slug, nameJa: e.nameJa, nameEn: e.nameEn, group: e.group, frameworks: e.frameworks, url: e.url,
    }));
    return text(JSON.stringify(brief, null, 2));
  }
  if (name === "get_effect") {
    const item = await findEffect(args.slug);
    if (!item) return text(`Not found: ${args.slug}`);
    const framework = args.framework || "html";
    const rels = item.files[framework] || [];
    if (!rels.length) return text(`${args.slug} has no ${framework} files. HTML only.`);
    const parts = [];
    for (const rel of rels) {
      const body = await readFile(path.join(repoRoot(), rel), "utf8");
      parts.push(`# ${rel}\n${body}`);
    }
    parts.push(item.url);
    return text(parts.join("\n\n"));
  }
  if (name === "get_prompt") {
    const item = await findEffect(args.slug);
    if (!item) return text(`Not found: ${args.slug}`);
    const variant = args.variant || "basic";
    const body = item.prompts[variant] || item.prompts.basic || "";
    return text(`${body}\n${item.url}`);
  }
  return { isError: true, content: [{ type: "text", text: `Unknown tool: ${name}` }] };
}

function handle(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || msg.id === undefined) return null;
  if (msg.method === "initialize") {
    return {
      jsonrpc: "2.0", id: msg.id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "protech-fx", version: "0.1.0" },
      },
    };
  }
  if (msg.method === "tools/list") {
    return { jsonrpc: "2.0", id: msg.id, result: { tools } };
  }
  if (msg.method === "tools/call") {
    return callTool(msg.params && msg.params.name, msg.params && msg.params.arguments).then((result) => ({
      jsonrpc: "2.0", id: msg.id, result,
    }));
  }
  if (msg.method === "ping") {
    return { jsonrpc: "2.0", id: msg.id, result: {} };
  }
  return {
    jsonrpc: "2.0", id: msg.id,
    error: { code: -32601, message: `Method not found: ${msg.method}` },
  };
}

export function serveMcp() {
  return new Promise((resolve) => {
    let buf = Buffer.alloc(0);
    const write = (obj) => {
      const json = JSON.stringify(obj);
      process.stdout.write(`Content-Length: ${Buffer.byteLength(json)}\r\n\r\n${json}`);
    };
    const take = async () => {
      while (true) {
        const sep = buf.indexOf("\r\n\r\n");
        if (sep < 0) return;
        const header = buf.slice(0, sep).toString("utf8");
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) { buf = buf.slice(sep + 4); continue; }
        const len = Number(match[1]);
        const start = sep + 4;
        if (buf.length < start + len) return;
        const raw = buf.slice(start, start + len).toString("utf8");
        buf = buf.slice(start + len);
        let msg;
        try { msg = JSON.parse(raw); } catch { continue; }
        const res = await handle(msg);
        if (res) write(res);
      }
    };
    process.stdin.on("data", (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      take();
    });
    process.stdin.on("end", () => resolve());
  });
}
