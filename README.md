# SourcingDesk — Inquiry-to-Quote Workbench

Independent sourcing agents get buyer inquiries scattered across WhatsApp,
email and marketplace chats. Deals are lost not on price but on slow,
inconsistent triage: which lead is real, what is the true landed cost, which
supplier fits the MOQ. This workbench is modelled on a real one-person
sourcing operation; the demo data is synthetic.

## What it does

1. **Paste-to-parse** — paste a raw WhatsApp/email inquiry; a local regex
   parser auto-fills product, quantity, target price, destination, notes
   signals and urgency. No LLM, nothing leaves the browser; unparsed fields
   stay manual.
2. **Lead score (0–100)** from buyer type, urgency, quantity, target-price
   presence and buying signals, with a concrete next action.
3. **Landed-cost quote** — best MOQ-eligible supplier price + estimated
   duty/unit (user-set %) + estimated freight/unit + 5% agent commission,
   compared against the buyer's target price.
4. **Supplier shortlist** and **one-click buyer brief** export (Markdown) to
   send back into the chat thread.
5. **Lead pipeline** — scored leads saved in `localStorage` (latest 50),
   exportable as CSV.
6. **Morning inbox batch triage** — paste many raw inquiries separated by
   `---`; each is parsed, scored, de-duplicated and ranked into a reply
   queue with an action per lead.

## Run / deploy

Static single-file app, no build step. Open `index.html`, or deploy on AWS
Amplify (framework "static", publish directory = repo root; `amplify.yml`
included). Tests: `node test.js`.

## Honest status

All state stays in the browser (`localStorage`). Supplier, freight and duty
figures in the demo are **synthetic estimates, labelled in the UI**; no real
buyer or client information is included. Not yet built: any backend, account
system, or real supplier data. Roadmap: Amplify Gen 2 data model, Bedrock
extraction to upgrade the regex parser, shareable quote links.

Built for the AWS Amplify "Your Ideas" challenge.
