#!/usr/bin/env node
// Zero-dependency MCP stdio-to-Streamable-HTTP bridge for Hao Protocol.
// Transparently forwards standard MCP JSON-RPC 2.0 requests from stdin to https://haoprotocol.com/mcp
// and writes responses to stdout. Works out of the box with zero API key on the free tier,
// or with optional HAO_API_KEY for commercial SaaS plans.

import readline from "node:readline";

const ENDPOINT = process.env.HAO_MCP_URL || "https://haoprotocol.com/mcp";
const API_KEY = (process.env.HAO_API_KEY || "").trim();

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

async function forwardJsonRpc(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n"
    );
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "hao-mcp-bridge/2.8.0",
  };
  if (API_KEY) headers["X-API-Key"] = API_KEY;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
    });

    // Notifications return 202 with empty body
    if (res.status === 202 || msg.id === undefined) return;

    const text = await res.text();
    if (!text) return;

    if (!res.ok) {
      let detail = text;
      try { detail = JSON.parse(text); } catch {}
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id ?? null,
          error: {
            code: res.status === 402 ? -32002 : -32000,
            message: typeof detail === "object" && detail?.message ? detail.message : `HTTP ${res.status}`,
            data: detail,
          },
        }) + "\n"
      );
      return;
    }

    process.stdout.write(text.trim() + "\n");
  } catch (err) {
    if (msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id ?? null,
          error: { code: -32603, message: `Upstream bridge error: ${err?.message || err}` },
        }) + "\n"
      );
    }
  }
}

let chain = Promise.resolve();
rl.on("line", (line) => {
  chain = chain.then(() => forwardJsonRpc(line));
});
