import fs from "node:fs";

const res = await fetch("https://invoice-receipt-pdf-generator-api2.p.rapidapi.com/v2/pdf/invoice", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": "invoice-receipt-pdf-generator-api2.p.rapidapi.com",
  },
  body: JSON.stringify({
    invoice_number: "INV-2026-042",
    issue_date: "2026-12-23",
    currency: "EUR",
    template: "eu-vat-compliant",
    seller: { name: "Kai Studio SAS", tax_id: "FR12345678901" },
    buyer: { name: "Acme GmbH", tax_id: "DE987654321" },
    items: [{ description: "API Pro Plan", quantity: 1, unit_price: 99.0, tax_rate: 20 }],
    iban: "FR7630006000011234567890189",
    output: "raw",
  }),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
fs.writeFileSync("invoice.pdf", Buffer.from(await res.arrayBuffer()));
console.log("Saved invoice.pdf");
