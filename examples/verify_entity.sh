#!/usr/bin/env bash
set -euo pipefail

# 1. Verify an EU VAT number live against European Commission VIES
curl -s -X POST https://haoprotocol.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"verify_eu_vat","arguments":{"vat":"IE6388047V"}}}'

echo ""

# 2. Check a company across all 26 official registries + Big-6 Sanctions + Trade Controls
curl -s -X POST https://haoprotocol.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"verify_licensed_entity","arguments":{"name":"Apple Inc"}}}'
