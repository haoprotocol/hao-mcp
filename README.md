<p align="center">
  <img src="./assets/hao-og-mcp.png" alt="Hao Protocol — Remote Streamable HTTP MCP Server (34 Official Registries · 31 MCP Tools)" width="100%" />
</p>

# Hao Protocol — Global KYB, Sanctions & Registry Verification MCP Server (`v4.5.0`)

> **One Neutral Place to Verify What's Real.**  
> Before an AI agent onboards, wires, contracts with, or cites a company, **Hao Protocol** verifies it directly against **34 authoritative global public registries** and seals every answer with an offline-verifiable **Ed25519 (`HAO-ATT-1`) cryptographic provenance receipt** *(not a qualified eIDAS signature)*.

- **Remote MCP Endpoint (Streamable HTTP JSON-RPC 2.0):** `https://haoprotocol.com/mcp`
- **Official MCP Registry ID:** [`com.haoprotocol/hao-protocol@4.5.0`](https://registry.modelcontextprotocol.io/v0.1/servers/com.haoprotocol%2Fhao-protocol/versions/latest)
- **Canonical Machine-Readable Pricing & Coverage:** `https://haoprotocol.com/.well-known/ai-pricing.json`
- **Free 14-Day Client Console & API Key (No Card):** [haoprotocol.com/account](https://haoprotocol.com/account) · [Interactive AI & MCP Hub](https://haoprotocol.com/agents)
- **Live Verification Portal & 1-Page Printable Proof Certificates:** [haoprotocol.com](https://haoprotocol.com) · [Sample PDF Proof](https://haoprotocol.com/certificate?vat=IE6388047V)
- **Offline Ed25519 Receipt Verifier (MIT, Zero Dependencies):** [github.com/haoprotocol/hao-verify](https://github.com/haoprotocol/hao-verify) · [Browser Verifier](https://haoprotocol.com/verify)
- **Public Verification Keys (JWKS & DNS TXT):** `https://haoprotocol.com/.well-known/hao-keys.json`
- **Discovery Manifests:** [llms.txt](https://haoprotocol.com/llms.txt) · [mcp.json](https://haoprotocol.com/.well-known/mcp.json) · [agent-card.json](https://haoprotocol.com/.well-known/agent-card.json) · [openapi.json](https://haoprotocol.com/openapi.json)

---

## Global Official Coverage (34 Registries · 31 MCP Tools)

| Region / Domain | Authoritative Official Sources |
| :--- | :--- |
| **Global Identity, Ownership & Offshore Risk** | **GLEIF Global LEI & Level-2 Ownership Trees** (200+ countries) · **World Bank & Cross-Debarred MDBs** (AfDB, ADB, IDB, EBRD) · **ICIJ Offshore Leaks Corporate Entities** (810K+ entities across Panama/Pandora/Paradise/Bahamas Papers — ODbL 1.0, 0 private individuals) |
| **Big-6 Zero-PII Sovereign Sanctions** | **US OFAC SDN** · **UN Security Council** · **UK FCDO** · **EU FSF** · **Swiss SECO** · **Canada GAC SEMA** *(strictly legal entities, firms, vessels & aircraft — 0 private individuals)* |
| **Export Controls, Insolvency & Regulatory Alerts** | **US Trade ITA Consolidated Screening List** (BIS Entity List, UVL, MEU, SSI, CMIC) · **France DILA BODACC Insolvencies** (3.4M+ commercial court bankruptcies & liquidations, legal entities only) · **Hong Kong SFC Alerts** · **Twice-Daily Cryptographic Diff Log** |
| **North America (US & Canada)** | **US SEC EDGAR** (10,317 issuers + live `8-K`, `10-K`, `10-Q`, `20-F`, `Form D`, `S-1`) · **US FDIC Insured Banks** · **US IRS Form 990 Nonprofits** · **US Federal Register** · **Canada Federal Corporations (ISED / CRA Business Numbers)** |
| **United Kingdom & Europe (27 EU + UK + CH + NO)** | **UK Companies House + Zero-PII Corporate Beneficial Owners (PSCs)** (5.49M+ UK entities, Crown OGL v3.0) · **Switzerland Zefix Federal Commercial Register** (650K+ Swiss entities, UID/CHID) · **European Commission VIES 27-State VAT** · **EU TED Public Procurement Contracts** (27 EU states) · **EU ESMA MiCA** · **France INSEE/RNE** · **Norway Brreg** · **Finland PRH** · **Czech ARES** · **Estonia e-Business** · **Poland KRS** · **UK FCA & BoE** · **Swiss FINMA** |
| **Asia-Pacific, Middle East & Africa** | **Singapore ACRA Official UEN Registry** (`data.gov.sg`, corporate entities only) · **Australia Business Register (ABR / ABN Lookup)** · **Hong Kong SFC Alerts** · **Dubai VARA** · **Central Bank of Nigeria (CBN)** · **Bank of Ghana (BoG)** · **SEC Ghana** · **South African Reserve Bank (SARB)** · **Central Bank of Kenya (CBK) & CMA KE** · **Bank of Tanzania (BoT)** |

---

## Complete Tool Catalog (31 MCP Tools · 30 Read-Only + Continuous Watchlist)

All 30 read-only query tools declare MCP `readOnlyHint: true` and `idempotentHint: true` annotations so MCP clients can call them safely without destructive-action prompts. (In addition to the 28 core corporate, sanctions, VAT, ownership, and regulatory tools below, 3 optional sealed-evidence ledger tools — `search_living_cases`, `get_case_study_dossier`, and `query_verified_knowledge_atoms` — are exposed on the same endpoint.)

### Flagship Discovery, 1-Call Dossier & Watchlist Monitoring
| Tool | What It Answers | Cost / Tier |
| :--- | :--- | :--- |
| **`get_coverage_and_pricing`** | Lists all 34 connected official registries, jurisdiction coverage, tool routing guide, pricing, and billing trust rules. **Call first.** | **Always Free (No Key)** |
| **`counterparty_due_diligence_report`** | **Complete global KYB dossier in 1 call & 1 Ed25519 receipt:** 34-registry identity & licensing (incl. UK CH + Zero-PII Corporate PSCs, Switzerland Zefix, Singapore ACRA, Australia ABR, Canada ISED) + Big-6 Sanctions + US BIS + World Bank + HK SFC + France BODACC insolvency + ICIJ Offshore Leaks + EU TED public tenders + optional EU VIES VAT + GLEIF L2 ownership + US SEC EDGAR filings + D1 history + 1-page printable PDF link. | Free discovery (10/day) · $0.03 x402 · Credits / SaaS |
| **`monitor_company`** | Continuous per-company compliance watchlist (`start`, `list`, `check_now`, `alerts`, `stop`) with SHA-256 baseline diffing and optional HMAC-SHA256 signed webhooks. | Free discovery · SaaS |

### Targeted Single-Purpose Verification Tools
| Tool | What It Answers |
| :--- | :--- |
| `verify_licensed_entity` | Fast single-step entity existence, financial licensing, UK CH, Switzerland Zefix, Singapore ACRA, Australia ABR, Canada ISED, Big-6 sanctions, export-control & debarment screening across 34 registries. |
| `verify_uk_company` | Direct live lookup against **UK Companies House** (5.49M+ entities, status, incorporation date, SIC codes, registered office) plus **Zero-PII Corporate Beneficial Owners (PSCs)** (legal entities only; natural persons redacted). |
| `verify_swiss_company` | Direct live lookup against **Switzerland Zefix** (Swiss Federal Office of Justice) returning official UID (`CHE-...`), CHID, legal seat, status, SHAB date & cantonal excerpt URL. |
| `verify_singapore_company` | Direct live lookup against **Singapore ACRA** (`data.gov.sg`) returning official UEN, active/deregistered status, entity type, issue date & address (corporate entities only). |
| `verify_australia_company` | Direct live lookup against **Australia Business Register (ABR)** returning official 11-digit ABN, active/cancelled status, entity type & state/postcode (corporate entities only). |
| `verify_canada_company` | Direct live lookup against **Canada Federal Corporations (ISED)** returning corporation number, CRA Business Number (BN), active/dissolved status & official record URL. |
| `check_france_insolvency` | Live **France BODACC** official commercial court bankruptcy, liquidation & redressement notices (strictly legal entities — 0 natural persons). |
| `get_eu_public_contracts` | Live **EU TED** official European Union public procurement contracts and government tenders won across all 27 EU states. |
| `screen_offshore_entities` | Screen 810,000+ offshore corporate entities from **ICIJ Offshore Leaks** (Panama/Pandora/Paradise/Bahamas Papers — corporate entities only, ODbL attribution). |
| `verify_eu_vat` | Lightweight live 27-state European Commission VIES VAT lookup (validity, legal name, registered address). |
| `get_corporate_ownership` | Multi-level **GLEIF Level-2** relationship tree (Direct Parent, Ultimate Parent & Direct Subsidiaries across 200+ countries). |
| `get_sec_filings` | Live **US SEC EDGAR** material filings (`8-K`, `10-K`, `10-Q`, `20-F`, `Form D`, `S-1`) with direct `sec.gov` links. |
| `get_sanctions_changes` | Automated twice-daily cryptographic diff of newly added & removed commercial entities across Big-6 Sanctions, US BIS, World Bank, HK SFC & SEC. |
| `get_entity_history` | Point-in-time historical snapshots from Hao Protocol's Zero-PII D1 Archive proving prior registry state. |
| `verify_document_hash` | Match a PDF's SHA-256 hash against unmodified primary official government filings across 13 regulators. |
| `verify_attestation` | Verify any `HAO-ATT-1` Ed25519 receipt & optional payload hash **(always free)**. |

### Global Financial Regulations, Official Wires & Market Data
| Tool | What It Answers |
| :--- | :--- |
| `search_regulations` | Keyword/concept full-text search across 349 verified filings from 13 financial regulators with verbatim page-cited obligations. |
| `get_regulation_detail` | Complete CRIP v1.1.0 audit record, verbatim obligations & SHA-256 provenance for one `record_id`. |
| `list_regulators` | All 13 indexed financial regulators, jurisdictions & live record counts. |
| `get_recent_regulations` | Reverse-chronological feed of newest verified regulatory filings (no keyword required). |
| `get_regulatory_alerts` | Automated delta polling filtered by ISO date (`since=YYYY-MM-DD`), signal class, or `ocr_only=true` scanned central bank PDFs. |
| `compare_jurisdictions` | Side-by-side regulatory comparison across multiple jurisdictions for any compliance topic. |
| `get_verified_market_data` | Live official ECB & 160-currency FX rates, US Treasury yields & public spot references with Ed25519 receipt. |
| `get_live_world_news` | Real-time official institutional press wires (UN, Fed, SEC, ECB, BoE, USGS) separated strictly from public media feeds. |
| `get_demand_gaps` | Anonymized Zero-PII telemetry of unmet verification queries across jurisdictions (`Protocol P-06`). |

---

## Connect in Under 30 Seconds (Zero Install)

### Claude Code / Claude Desktop / Cowork
```bash
claude mcp add --transport http hao-protocol https://haoprotocol.com/mcp
```
Or copy [`integrations/claude-desktop.json`](./integrations/claude-desktop.json):
```json
{
  "mcpServers": {
    "hao-protocol": {
      "type": "http",
      "url": "https://haoprotocol.com/mcp"
    }
  }
}
```

### Ready-Made Client Configs & `n8n` Workflow
- **Cursor:** [`integrations/cursor.json`](./integrations/cursor.json)
- **Windsurf:** [`integrations/windsurf.json`](./integrations/windsurf.json)
- **VS Code:** [`integrations/vscode.json`](./integrations/vscode.json)
- **Gemini CLI:** [`integrations/gemini-cli.json`](./integrations/gemini-cli.json)
- **Cline:** [`integrations/cline.json`](./integrations/cline.json)
- **n8n Supplier Screening Workflow (Import-Ready):** [`integrations/n8n/supplier-kyb-screening-workflow.json`](./integrations/n8n/supplier-kyb-screening-workflow.json)

### Optional Local `stdio` Bridge (Zero Dependencies, Node 20+)
For clients that only speak local `stdio`, this repo includes a transparent `< 90`-line forwarder (`bin/hao-mcp-bridge.mjs`) and `Dockerfile` that forwards every JSON-RPC frame directly to `https://haoprotocol.com/mcp`:
```bash
node bin/hao-mcp-bridge.mjs
# Optional commercial API key:
HAO_API_KEY=hao_sk_... node bin/hao-mcp-bridge.mjs
```

### Live `curl` Test
```bash
curl -s -X POST https://haoprotocol.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"counterparty_due_diligence_report","arguments":{"name":"Apple Inc","vat":"IE6388047V","ticker_or_cik":"AAPL"}}}'
```

---

## Transparent Pricing & Buyer Trust Rules

- **Free Discovery Tier:** `get_coverage_and_pricing`, `tools/list`, and `verify_attestation` are **always free**. Plus **10 free daily tool calls** with zero sign-up, instant browser lookups & printable 1-page PDF certificates, and a passwordless **14-day free Client Console & API key (500 calls, zero card required)** at [haoprotocol.com/account](https://haoprotocol.com/account).
- **One Universal Prepaid Credit Balance (Zero Subscription):** Top up **$15**, **$50**, or **$100** (credits never expire) to pay **$0.03/call** across all 28 built-in MCP tools past free quota and **wholesale + 10%** on paid external registries (or **BYOK at $0** markup) — auto-refunded on errors or empty hits. Autonomous agents can also pay **$0.03 USDC (Base)** per call via `x402`.
- **Optional Monthly Volume & Watchlist Plans:** **Builder ($29/mo · 2,500 calls · 10 watchlists)** · **Business ($129/mo · 15,000 calls · 100 watchlists)** · **Enterprise ($399/mo · 100,000 calls · 1,000 watchlists)** covering all **28 MCP tools**, **34 official global registries**, and **859,865 edge-cached corporate & offshore entities**, with seamless overflow to your Credit Balance. Canonical JSON: `https://haoprotocol.com/.well-known/ai-pricing.json`.
- **Zero-Charge Trust Rules:** Failed calls and upstream timeouts are **never charged**. Empty/not-found hits are **never charged** on metered tiers. Identical queries repeated on the same UTC day are deduplicated and billed at most once.

---

## Licensing, Zero-PII & Cryptographic Notice

- **Code License (MIT):** All bridge code, integration configs, and the offline verifier ([`haoprotocol/hao-verify`](https://github.com/haoprotocol/hao-verify)) are MIT-licensed so any compliance team can audit exactly what is sent and verified.
- **Hosted Data & Service Terms:** The curated multi-registry corpus, daily diff ledger, and hosted API at `https://haoprotocol.com` are governed by [Terms of Service](https://haoprotocol.com/terms) and [Privacy Policy](https://haoprotocol.com/privacy).
- **Zero-PII Architecture:** Commercial sanctions, export controls, debarment, and historical entity archives strictly store **legal entities, firms, vessels, and aircraft only** (`0` private individuals).
- **Provenance Receipts:** `HAO-ATT-1` Ed25519 receipts provide cryptographic tamper-evidence anchored to `haoprotocol.com` DNS TXT (`v=MCPv1; k=ed25519; p=r9KiNA2F2WvnZ4JpV2afwjd7dv85tzN9SoSrXbtAD3I=`); they are provenance attestations and **not** qualified eIDAS electronic signatures.

**Contact:** `support@haoprotocol.com` · [haoprotocol.com](https://haoprotocol.com)
