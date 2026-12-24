# Hao Protocol — Remote MCP Server (`hao-mcp`)

> **One Neutral Place to Verify What's Real.**  
> Zero-install Remote Model Context Protocol (MCP) server unifying **26 official global public registries**, **EU VIES 27-state VAT**, **Big-6 Zero-PII Sovereign Sanctions**, **US BIS Export Controls**, **World Bank / MDB Debarred Firms**, **GLEIF Level-2 Corporate Ownership Trees**, and **Live US SEC EDGAR Filings** — every answer sealed with an offline-verifiable **Ed25519 (`HAO-ATT-1`) cryptographic receipt**.

- **Remote MCP Endpoint (Streamable HTTP / JSON-RPC 2.0):** `https://haoprotocol.com/mcp`
- **Official MCP Registry ID:** [`com.haoprotocol/hao-protocol`](https://registry.modelcontextprotocol.io/v0.1/servers/com.haoprotocol%2Fhao-protocol/versions/latest)
- **Live Verification Portal:** [haoprotocol.com](https://haoprotocol.com)
- **Printable 1-Page Proof Certificates:** [haoprotocol.com/certificate](https://haoprotocol.com/certificate?vat=IE6388047V)
- **Offline Ed25519 Receipt Verifier:** [github.com/haoprotocol/hao-verify](https://github.com/haoprotocol/hao-verify) · [haoprotocol.com/verify](https://haoprotocol.com/verify)
- **Public Verification Keys (JWKS):** `https://haoprotocol.com/.well-known/hao-keys.json`
- **OpenAPI 3.1 Spec:** `https://haoprotocol.com/openapi.json`
- **AI Discovery Manifests:** `https://haoprotocol.com/llms.txt` · `https://haoprotocol.com/.well-known/mcp.json` · `https://haoprotocol.com/.well-known/agent-card.json`

---

## Why AI Agents & Compliance Teams Use Hao Protocol

When an AI agent, treasury desk, compliance officer, or supplier onboarding workflow needs to check whether a company, bank, fintech, VASP, or VAT ID is real, licensed, sanctioned, export-controlled, or debarred:

1. **Zero Local Install:** Connects directly to `https://haoprotocol.com/mcp` over standard MCP Streamable HTTP (`2025-03-26`). No API keys required for free tier / sandbox discovery.
2. **26 Primary Official Registries in One Call:** Queries authoritative sovereign & multilateral registries directly (no third-party resold scrapes).
3. **Strict Zero-PII Architecture:** Sanctions, export controls, debarment, and historical entity snapshots strictly index **legal entities, firms, vessels, and aircraft only** (`0` private individuals).
4. **Offline Cryptographic Receipts (`HAO-ATT-1`):** Every REST and MCP response includes a canonical JSON payload signed with Hao Protocol's DNS-anchored Ed25519 key (`v=MCPv1; k=ed25519; p=r9KiNA2F2WvnZ4JpV2afwjd7dv85tzN9SoSrXbtAD3I=`). Anyone can verify the proof completely offline using [`hao-verify`](https://github.com/haoprotocol/hao-verify).

---

## Quick Start (Copy-Paste MCP Config)

### Claude Desktop / Claude Code / Cowork
Add to `claude_desktop_config.json` (or run `claude mcp add --transport http hao-protocol https://haoprotocol.com/mcp`):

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

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "hao-protocol": {
      "url": "https://haoprotocol.com/mcp"
    }
  }
}
```

### Windsurf / VS Code / Generic MCP Client

```json
{
  "servers": {
    "hao-protocol": {
      "type": "http",
      "url": "https://haoprotocol.com/mcp"
    }
  }
}
```

### Quick Live Test (`curl`)

```bash
curl -s -X POST https://haoprotocol.com/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "verify_eu_vat",
      "arguments": { "vat": "IE6388047V" }
    }
  }'
```

---

## Complete Tool Catalog (17 Live Remote MCP Tools)

### KYB, Entity Verification & Corporate Intelligence
| Tool | Description |
| :--- | :--- |
| `verify_licensed_entity` | Unified verification across **26 official registries**: 6 financial regulators (`EU_ESMA`, `CH_FINMA`, `AE_VARA`, `CBN`, `BOG`, `BOT_TZ`), GLEIF Global LEI (200+ countries), EU VIES VAT (27 states), France INSEE/RNE, Norway Brreg, Finland PRH, Czech ARES, Estonia e-Business, Poland KRS, US FDIC Banks, US SEC EDGAR, US IRS 990, Big-6 Zero-PII Sanctions, US BIS Export Controls, World Bank/MDB Debarred Firms, and Hong Kong SFC Alerts. |
| `verify_eu_vat` | Live European Commission VIES VAT lookup across all **27 EU Member States** (returns legal name, registered address, active validity, and Ed25519 receipt). |
| `get_corporate_ownership` | Resolves **GLEIF Level-2 Corporate Ownership Trees** (Direct Parent, Ultimate Parent, and Direct Subsidiaries across 200+ countries) by LEI or company name. |
| `get_sec_filings` | Live **US SEC EDGAR** material filings (`8-K`, `10-K`, `10-Q`, `20-F`, `6-K`, `Form D`, `S-1`, `DEF 14A`) by ticker, CIK, or legal name with direct `sec.gov` archive URLs. |
| `get_sanctions_changes` | Twice-daily cryptographic **diff log** of commercial entity additions & removals across Big-6 Sanctions, US Trade CSL, World Bank Debarred Firms, HK SFC Alerts, and US SEC EDGAR. |
| `get_entity_history` | Point-in-time commercial entity archive proving what official registries reported on earlier dates (timestamped SHA-256 snapshots & status-change timelines). |

### Regulatory Compliance & Document Integrity
| Tool | Description |
| :--- | :--- |
| `search_regulations` | Search verified, zero-PII financial & fintech regulatory filings across **13 official regulators** (`US_FEDREG`, `UK_FCA`, `UK_BOE`, `EU_ESMA`, `CH_FINMA`, `AE_VARA`, `SARB`, `CBK`, `CMA_KE`, `CBN`, `BOG`, `SEC_GH`, `BOT_TZ`) with verbatim page-cited obligations and SHA-256 provenance. |
| `get_regulation_detail` | Fetch full structured CRIP v1.1.0 audit record, verbatim obligations, graph relations, extraction method, and SHA-256 provenance by `record_id`. |
| `list_regulators` | List all 13 active indexed financial regulators, jurisdictions, record counts, and corpus freshness metrics. |
| `get_recent_regulations` | Fetch the newest verified regulatory filings globally or by regulator. |
| `get_regulatory_alerts` | Poll regulatory change alerts filtered by date (`since`), `regulator`, `sector`, `signal` (`BINDING_RULE`, `CONSULTATION`, `ENFORCEMENT_NOTICE`), or `ocr_only`. |
| `compare_jurisdictions` | Compare verified regulatory filings and verbatim obligations side-by-side across multiple jurisdictions for any compliance topic (`stablecoin`, `remittance`, `crypto`, `payments`, `aml`, `fx`). |
| `verify_document_hash` | Check whether a document's SHA-256 hash matches an unmodified primary official government filing in the Hao ledger. |

### Attestation, Market Data & Official Wires
| Tool | Description |
| :--- | :--- |
| `verify_attestation` | Cryptographically verify any `HAO-ATT-1` Ed25519 receipt and optional payload hash cross-check. |
| `get_verified_market_data` | Live official ECB & 160-currency FX reference rates, US Treasury marketable yields, and public spot reference prices with Ed25519 receipt. |
| `get_live_world_news` | Real-time official institutional press wires (UN, Federal Reserve, SEC, ECB, Bank of England, USGS) separated strictly from public live media feeds. |
| `get_demand_gaps` | Anonymized, Zero-PII telemetry of unmet verification queries across jurisdictions (`Protocol P-06`). |

---

## 26 Connected Official Public Registries

| Category | Authoritative Official Sources |
| :--- | :--- |
| **Big-6 Sovereign Sanctions (Zero-PII Entities Only)** | US OFAC SDN (`US_OFAC_SDN`) · UN Security Council (`UN_SC_SANCTIONS`) · UK FCDO (`UK_FCDO_SANCTIONS`) · EU FSF (`EU_FSF_SANCTIONS`) · Swiss SECO (`CH_SECO_SANCTIONS`) · Canada GAC SEMA (`CA_GAC_SANCTIONS`) |
| **Export Controls, Debarment & Financial Warnings** | US Trade ITA Consolidated Screening List / BIS Entity List / UVL / MEU (`US_TRADE_CSL`) · World Bank & Cross-Debarred MDBs — AfDB, ADB, IDB, EBRD (`WORLD_BANK_DEBARRED`) · Hong Kong SFC Unlicensed/Suspicious Alerts (`HK_SFC_ALERTS`) |
| **Global Corporate, VAT & Ownership Registries** | GLEIF Global LEI & Level-2 Ownership (`GLEIF_GLOBAL`) · European Commission VIES 27-State VAT (`EU_VIES_VAT`) · US SEC EDGAR (`US_SEC_EDGAR`) · US FDIC Insured Banks (`US_FDIC_BANKS`) · US IRS Form 990 Nonprofits (`US_IRS_990`) · France INSEE/RNE (`FR_INSEE_RNE`) · Norway Brreg (`NO_BRREG`) · Finland PRH (`FI_PRH`) · Czech ARES (`CZ_ARES`) · Estonia e-Business (`EE_ARIREGISTER`) · Poland KRS (`PL_KRS`) |
| **Licensed Financial Regulators (6 Registers + 13 Policy Feeds)** | EU ESMA MiCA (`EU_ESMA`) · Swiss FINMA (`CH_FINMA`) · Dubai VARA (`AE_VARA`) · Central Bank of Nigeria (`CBN`) · Bank of Ghana (`BOG`) · Bank of Tanzania (`BOT_TZ`) |

---

## Dedicated AI-Search & Verification Hubs

- EU VIES VAT API & Hub: [haoprotocol.com/verify-eu-vat](https://haoprotocol.com/verify-eu-vat)
- Big-6 Sanctions Screening & Daily Diff: [haoprotocol.com/sanctions-screening](https://haoprotocol.com/sanctions-screening)
- World Bank & MDB Cross-Debarred Firms: [haoprotocol.com/world-bank-debarred](https://haoprotocol.com/world-bank-debarred)
- US BIS Export Controls (CSL): [haoprotocol.com/us-export-controls](https://haoprotocol.com/us-export-controls)
- GLEIF Corporate Ownership Trees: [haoprotocol.com/corporate-ownership](https://haoprotocol.com/corporate-ownership)
- Live US SEC EDGAR Filings API: [haoprotocol.com/sec-filings-api](https://haoprotocol.com/sec-filings-api)
- Hong Kong SFC Alert Feed: [haoprotocol.com/hk-sfc-alerts](https://haoprotocol.com/hk-sfc-alerts)
- KYB & Compliance MCP Server Guide: [haoprotocol.com/kyb-mcp-server](https://haoprotocol.com/kyb-mcp-server)

---

## Pricing & Commercial Access

- **Free Tier & Open Verification:** Instant browser checks, printable 1-page Ed25519 certificates, and sandbox MCP discovery require zero sign-up.
- **Autonomous Agent Pay-Per-Call (`x402`):** Standard HTTP `402 Payment Required` flow (`$0.03 / call`) for autonomous AI agents.
- **Unified SaaS Plans:** Starter (`$99/mo`), Pro (`$249/mo`), and Enterprise (`$499/mo`) covering all 26 official registries, 17 MCP tools, and 0% pass-through on metered external feeds — details at [haoprotocol.com/pricing](https://haoprotocol.com/pricing).

---

## Security, Neutrality & Contact

- **Zero-PII Guarantee:** Hao Protocol never ingests, caches, or resells private individual personal records in its commercial sanctions, debarment, or historical snapshots.
- **Independent Verification:** Never trust any screenshot or server claim blindly — verify every `HAO-ATT-1` Ed25519 receipt offline with [`haoprotocol/hao-verify`](https://github.com/haoprotocol/hao-verify).
- **Contact:** `support@haoprotocol.com` · [haoprotocol.com](https://haoprotocol.com)
- **License:** MIT
