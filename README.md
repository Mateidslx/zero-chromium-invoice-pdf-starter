# Zero-Chromium Invoice & Receipt PDF Generator Starter (~35 ms)

Generate crisp **A4 PDF invoices and receipts** with **exact `Decimal` math**, **EU VAT breakdown**, **7 currencies**, and **scannable SEPA EPC / payment QR codes** — without headless Chrome or Puppeteer (`~35 ms` server render, **`102.2 req/s`** under concurrency).

- **[Test Free in RapidAPI Playground ($0/mo Free Basic Tier, 150 req/mo) →](https://rapidapi.com/MateiDeSaintLeger/api/invoice-receipt-pdf-generator-api2/playground)**
- **[All 20 Deterministic RapidAPI Suites →](https://kai-docs.kai-apis.workers.dev/)**

## 60-Second cURL Quickstart

```bash
curl -s -X POST "https://invoice-receipt-pdf-generator-api2.p.rapidapi.com/v2/pdf/invoice" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: YOUR_RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: invoice-receipt-pdf-generator-api2.p.rapidapi.com" \
  -d '{
    "invoice_number": "INV-2026-042",
    "issue_date": "2026-12-23",
    "currency": "EUR",
    "template": "eu-vat-compliant",
    "seller": {"name": "Kai Studio SAS", "tax_id": "FR12345678901"},
    "buyer": {"name": "Acme GmbH", "tax_id": "DE987654321"},
    "items": [{"description": "Pro Plan", "quantity": 1, "unit_price": 49.5, "tax_rate": 20}],
    "iban": "FR7630006000011234567890189",
    "output": "raw"
  }' --output invoice.pdf
```

## Starters Included
- [`examples/generate-invoice.mjs`](examples/generate-invoice.mjs) — Node.js 18+ PDF generator
- [`examples/generate_invoice.py`](examples/generate_invoice.py) — Python stdlib PDF generator
