import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const proc = spawn(process.execPath, ["bin/hao-mcp-bridge.mjs"], {
  stdio: ["pipe", "pipe", "pipe"],
});

let out = "";
proc.stdout.on("data", (d) => { out += d.toString(); });

proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) + "\n");
proc.stdin.write(
  JSON.stringify({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "get_coverage_and_pricing", arguments: {} },
  }) + "\n"
);
proc.stdin.end();

await new Promise((resolve) => proc.on("close", resolve));

const lines = out.trim().split("\n").map((l) => JSON.parse(l));
assert.equal(lines.length, 2, "expected 2 JSON-RPC responses");
assert.ok(lines[0].result.tools.length >= 24, `expected >= 24 tools, got ${lines[0].result.tools.length}`);
const readOnlyCount = lines[0].result.tools.filter((t) => t.annotations?.readOnlyHint === true).length;
assert.ok(readOnlyCount >= 23, `expected >= 23 readOnly tools, got ${readOnlyCount}`);
const cov = JSON.parse(lines[1].result.content[0].text);
assert.equal(cov.coverage.official_registries_connected, 30);
console.log("PASS: stdio bridge verified live against https://haoprotocol.com/mcp", {
  tools: lines[0].result.tools.length,
  registries: cov.coverage.official_registries_connected,
});
