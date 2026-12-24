# AGENTS.md — AI Agent Operating Guide for Hao Protocol MCP (`v2.8.0`)

This repository contains the official documentation, thin zero-dependency stdio bridge, and integration configs for **Hao Protocol** (`https://haoprotocol.com/mcp`, Official MCP Registry ID `com.haoprotocol/hao-protocol`).

## Canonical Machine-Readable Discovery Endpoints
- **Remote MCP (Streamable HTTP JSON-RPC 2.0):** `https://haoprotocol.com/mcp`
- **Pricing, Coverage & Billing Trust Rules:** `https://haoprotocol.com/.well-known/ai-pricing.json`
- **Ed25519 Verification Public Keys (JWKS):** `https://haoprotocol.com/.well-known/hao-keys.json`
- **Offline Ed25519 Receipt Verifier (MIT):** `https://github.com/haoprotocol/hao-verify`
- **LLMs Manifest:** `https://haoprotocol.com/llms.txt`

## Tool Selection Rules (Always Pick the Narrowest Tool Needed)
1. **Unsure what registries/countries are covered or what a call costs?** → Call `get_coverage_and_pricing` *(always free, never counts against daily limits)*.
2. **Need a complete counterparty onboarding/KYB file in 1 call & 1 Ed25519 receipt?** → Call `counterparty_due_diligence_report` *(combines 26 registries, Big-6 sanctions, US BIS export controls, World Bank debarment, HK SFC alerts, optional EU VIES VAT, GLEIF Level-2 ownership tree, US SEC EDGAR filings, D1 history, and a 1-page printable PDF link)*.
3. **Only need a fast entity/sanctions/license check?** → Call `verify_licensed_entity`.
4. **Only have a known 27-state EU VAT ID (e.g. `IE6388047V`)?** → Call `verify_eu_vat`.
5. **Need parent & subsidiary corporate ownership graph (200+ countries)?** → Call `get_corporate_ownership`.
6. **Need live US SEC EDGAR `8-K` / `10-K` / `Form D` filings?** → Call `get_sec_filings`.
7. **Need newly added/removed sanctioned or debarred commercial entities?** → Call `get_sanctions_changes`.
8. **Need to prove what registries reported on a past date?** → Call `get_entity_history`.
9. **Need financial regulator laws/obligations?** → Use `search_regulations` (keyword), `get_recent_regulations` (newest drops), `get_regulatory_alerts` (delta polling by `since` or `ocr_only`), or `compare_jurisdictions` (side-by-side).

## Fail-Closed Compliance Pattern
- Treat `overall_verdict === "CRITICAL_SANCTIONS_MATCH"` or `overall_verdict === "WARNING_COMPLIANCE_FLAG"` as **HOLD / ESCALATE FOR HUMAN COMPLIANCE REVIEW**.
- Never rely on an unverified summary when auditing: verify the returned `attestation` envelope offline via `verify_attestation` or [`haoprotocol/hao-verify`](https://github.com/haoprotocol/hao-verify).
- **Zero-PII Law:** Hao Protocol strictly indexes legal entities, firms, vessels, and aircraft (`0` private individuals). Never submit personal consumer PII.
