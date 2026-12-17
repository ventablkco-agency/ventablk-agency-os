# Client documents

Four documents, nothing more. Everything else (handover notes, monthly updates) is a short
WhatsApp message or email.

| When | Document | Pages | Replaces |
|---|---|---|---|
| After the first call | `proposal.html` | 2 | Portfolio, offer sheet, quotation |
| When they say yes | `agreement.html` | 1 | 2-page agreement |
| Each payment stage | `invoice.html` | 1 | Invoice and receipt (set `paid: true`) |
| Same day as the yes | `welcome.html` | 1 | Welcome email, brief, asset checklist, kickoff |

## Make a set for a client

1. Once per computer: `cp agency.js agency.local.js`, fill in your email, phone, legal name, city, UPI
   and PAN/GSTIN there. `agency.local.js` is git-ignored, so your details never reach this public repo.
   Leave `agency.js` blank.
2. `cp -r clients/example clients/<client>` (git-ignored: client files stay on your machine) and edit `clients/<client>/data.js`.
3. Once per machine: `npm i -D playwright-core` here (or set `PLAYWRIGHT_CORE`), and `CHROME_PATH` if Chrome isn't found.
   Then `node make-pdf.mjs clients/<client>` writes PDFs to `clients/<client>/pdf/` and lists every
   field still empty. Empty fields print highlighted, so nothing half-filled goes out unnoticed.
4. Invoice stages: change `invoice.no`, `milestone`, `items`, then run `node make-pdf.mjs clients/<client> invoice`.
   After payment set `paid: true`, `paid_on`, `paid_by` and run it again: it prints as a receipt.

Preview in a browser: open `proposal.html?data=clients/<client>/data.js`.

## Before the first real use

- Have a lawyer read `agreement.html` once. It is written in plain language on purpose.
- Prices and packages come from `../agency/SERVICES.md`. Change them per client in `data.js`.
- The Care Plan has no separate contract: clause 9 of the agreement covers it.

## Figma

The same four documents, as editable components: [Client Document Templates, page "Client documents"](https://www.figma.com/design/MZRXoiQ4cf1Q8nKB7L23NX/VENTABLK-%E2%80%94-Client-Document-Templates?node-id=43-2).
The "v1 archive (do not send)" page there holds the old designs.
