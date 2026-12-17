---
name: ventablk-documents
description: Use when preparing a proposal, quote, agreement, invoice, receipt or welcome note for a ventablk.co client. Fills the four HTML templates from one data file and prints PDFs. Never create other client paperwork.
---

# Client documents

There are exactly four: **proposal** (2 pages), **agreement** (1), **invoice or receipt** (1) and **welcome** (1). The owner
decided this on 17 Dec 2026: clients don't read more paperwork. The templates and instructions are in `documents/README.md`.
The Figma versions are on the "Client documents" page of `MZRXoiQ4cf1Q8nKB7L23NX`.

## Steps

1. Agency details: `documents/agency.local.js` (git-ignored). If it's missing, copy `agency.js` and ask the owner for the values.
2. `cp -r documents/clients/example documents/clients/<client>`. Client folders are git-ignored; never force-add them.
3. Fill `data.js` from what the client actually said, with prices and packages from `agency/SERVICES.md`.
   Only quote a price that is set there. If a price is "to confirm", ask the owner.
4. Run `node documents/make-pdf.mjs documents/clients/<client>`. It lists every empty field; empty fields print highlighted.
5. Open each PDF and check:
   - names, the arithmetic (stages add up to 100%, totals and amounts in words);
   - dates and validity;
   - that no page overflows.
6. Hand the PDFs to the owner. **Never send anything to a client yourself.**

## Rules

- Don't promise rankings, leads or outcomes, or add services the client didn't agree to.
- An invoice becomes a receipt by setting `paid: true`, `paid_on` and `paid_by`, then printing again.
- The agreement is plain-language. Have a lawyer read it once before it is first used for real.
