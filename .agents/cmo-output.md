# CMO brief: local managed IT landing pages under /managed-it

Date: 2026-12-14. Scope: conversion and messaging for seven pages, four cities (Anaheim, Santa Ana, Orange CA, Fullerton) and three industries at county level (construction companies and contractors; wholesale distribution and logistics; manufacturing). No code, data or page files were changed.

Sources read: `src/data/services/managedIt.ts`, `src/components/Services/ManagedItPage.tsx`, `ServiceBlocks.tsx`, `ServiceLeadForm.tsx`, `ThankYou.tsx`, `src/data/company.ts`, `src/utils/DataLayers/FeedbackData.ts` (reviews 1 and 2), `src/data/services/customSoftware.ts`, `instructions/SEO.md` section 9, `.claude/product-marketing-context.md`.

Facts the pages may use, and nothing beyond them:

- The BrightByte has built custom software since 2018.
- It is based in Irvine, and part of the engineering team works from offices in Europe. On the site Irvine is never called an "office".
- Managed IT costs from $55 per user per month. The hub lists what this price includes and what is billed separately.
- The team that supports computers also connects business systems, and each integration is quoted as a fixed-price project.
- The team has worked on projects under HIPAA and PCI DSS (confirmed by the owner, per the comment in `managedIt.ts`).
- Two named reviews exist, both from software projects: Russel Giambrone (TIG1 Strategies, PersoniWay AI assistant for field technicians) and Josh Austin (Green Way Texas AC, AI assistant for HVAC service).
- The public phone and email are the ones in `src/data/company.ts`.

Facts the pages may not claim: managed IT clients, client counts, response times, support hours, certifications, partner badges, awards, local client names, a local office, contract terms.

---

## 1. Funnel for a local page

### Where the visitor comes from

All seven pages get traffic from Google organic results and, if the owner runs them, Google Ads. The Map pack will show the Irvine Google Business Profile at best, so the city pages cannot count on the map for Anaheim or Fullerton searches. They have to win the organic results under the map. Search volumes were not measured, so the queries below are examples of intent only.

| Page type | Example queries | What the searcher has in mind |
|---|---|---|
| City | "IT support Anaheim", "managed IT services Anaheim", "IT company Santa Ana", "computer support Fullerton", "IT services Orange CA", "outsourced IT Santa Ana", "managed service provider Fullerton" | "Someone close enough to come over, at a price I can live with." Usually the owner or office manager of a company with no IT person, or one whose IT person just left. |
| Construction | "IT support for construction companies", "construction IT services Orange County", "managed IT for contractors", "IT for general contractors" | "Someone who gets that half my people are on job sites." |
| Distribution and logistics | "IT services for distribution companies", "warehouse IT support", "managed IT for logistics company Orange County", "ERP integration for distributors" | "Someone who keeps the warehouse shipping and gets orders out of email and into the system." |
| Manufacturing | "manufacturing IT support Orange County", "IT services for manufacturers", "IT support for machine shop", "IT for electronics manufacturer" | "Someone who will not break the shop floor and can answer my customer's security questions." |

A note on Orange, CA: the query "IT support Orange CA" mixes the city with the county. The page has to say "Orange, California" in the H1 and the lead so that Google and the reader see the city. Otherwise it competes with the hub and with every "Orange County" page.

### What the first screen must make clear

In the first screen the visitor should learn six things in about five seconds:

1. What the service is: IT support for a fixed monthly fee.
2. Who it is for: companies with 10 to 99 people, in the city or the industry named in the H1.
3. The price: from $55 per user per month, shown as a fact chip (the hub already does this).
4. Where we are: based in Irvine, with most work done remotely and on-site visits from Irvine. On city pages this has to be in the lead and cannot wait for the FAQ.
5. What other IT providers do not offer: our own developers connect your business systems. On industry pages it goes into the lead sentence. On city pages it goes into a fact chip or the second paragraph.
6. The next step: one button and the phone number next to it.

### The single conversion goal

The goal is a sent lead form. A click on the phone number counts as the same goal and is already tracked as `phone_click` and `phone-click`. Every other link on the page, such as the industry pages, the price block and the custom software page, should bring the visitor back toward the form. A page should never end on a link that leads away from it.

### Gaps in the hub funnel that local pages must not repeat

1. **The button promises something different from the process.** The hero and the form say "Get a quote", but the subtitle promises a 30-minute call, and the onboarding steps put the quote after an audit. The visitor expects a price and gets a sales call. Local pages should name the real next step in the button or directly under it.
2. **It is unclear who pays for the audit.** The onboarding step "Audit" does not say whether it is free. This is a question for the owner. Until it is answered, local pages should not use the word "audit" in a CTA.
3. **The page has two conversion points across eleven blocks.** One is in the hero and one is the form at the bottom. A reader who makes up their mind at the price block has to scroll past four more blocks. Local pages need a CTA after the pain or systems block and another after the price block.
4. **Company size is never stated.** The visitor cannot tell whether a 12-person shop or an 80-person plant is the target. Local pages should say "10 to 99 people" in the lead or a fact chip.
5. **The integrations block is generic.** CRM, accounting and point of sale do not speak to a contractor or a distributor. Industry pages have to name the systems in their own terms: job costing, estimating, warehouse scanning, purchase orders, the shop floor.
6. **The hub still carries the dropped niche.** It has the healthcare block, the HIPAA FAQ answer and the keywords "HIPAA IT support Orange County" and "IT support for dental offices Orange County". Local pages must contain no medical or dental content. The hub itself needs a follow-up decision (see "For PM Agent").
7. **The switching fear gets one sentence.** The most common reason to stay with a bad provider is that "they have all our passwords". The hub covers it in one line of the "Takeover" step. Local pages need a short block or FAQ answer about how a takeover works.
8. **There are no people on the page.** The visitor never sees who answers the phone. The owner has said this does not matter to him, but it is the cheapest trust element still missing (see section 6).
9. **The thank-you page always goes back to /managed-it.** A visitor from the Anaheim page lands on the hub after sending the form. The leads should also be marked in Telegram so the owner can tell a city lead from an industry lead. `Page:` already carries the URL, and a `serviceName` such as "Managed IT, Anaheim" would make it readable at a glance.
10. **The header phone shows only on /managed-it** (SEO.md section 9). It has to show on all seven local pages too.

---

## 2. Offer and CTA

### Primary CTA

- **City pages: "Get your monthly IT price".** People searching "IT support Anaheim" are comparing providers, and price is the first thing they want. The button names the end result of the process, which is a fixed monthly price, and the microcopy names the first step honestly.
- **Industry pages: "Book a free 30-minute call".** These buyers have a mixed problem: IT plus systems that do not talk to each other. They want to explain it to someone before they ask for numbers. The call is the real first step, so the button promises exactly what happens next.

The hero button and the form submit button carry the same wording on a given page.

### Microcopy under the primary button

The text goes on one line under the button or next to the phone link.

- City pages: "Free 30-minute call first. After we review your setup, we send a fixed monthly price."
- Industry pages: "We talk about your IT and the systems you use. After we review your setup, we send a fixed monthly price."

Before publishing, the owner has to confirm that the review of the setup is free. If it is paid, the second sentence becomes "After the call, we tell you what the review covers and what it costs."

### Secondary CTA

1. **Phone.** The hero already shows "or call +1 (305) 528-2091". It stays on every local page.
2. **Text link "See what the price includes".** It anchors to the price block and helps visitors who are not ready to talk. It goes in the hero under the fact chips.

### Where CTAs go on the page

| Block | CTA |
|---|---|
| Hero | Primary button, phone, text link to the price block |
| After the pains block (industry) or the "How we work in [City]" block (city) | Primary button with one line of context, for example "Tell us which systems you use and we will tell you what we can connect." |
| After the price block | Primary button, plus the low-commitment offer if the owner approves it |
| Final form (`#request`) | Form with the same button text |
| FAQ, last answer | Link "Send us your question" to `#request` |

On mobile, a fixed bottom bar with "Call" and the primary CTA is worth testing after launch. It is a code change, and the IT agent should estimate it.

### Low-commitment offer

The offer is worth adding, but only in a form the team can fully deliver remotely. A visitor who is unhappy with the current provider and is not ready for a sales call needs a smaller step. A free check is also the fastest way to start conversations while the company has no local reviews. Nobody has confirmed on-site capacity, so the offer must not involve visiting the office.

Proposed wording, pending the owner's go-ahead:

> **Free remote IT check.** Send us your company's domain name. We check whether your email is protected against spoofing, when your domain expires, and how your website certificate is set up, and we email you a short list of what to fix. You do not need to give us any passwords.

The whole check runs on public records (SPF, DKIM, DMARC, domain expiry, SSL), so it needs no access and no visit. It also produces a real finding for most small companies.

A second version should be offered only if the owner confirms that someone has the time to do it: "On a 30-minute screen-share call, we walk through your Microsoft 365 or Google Workspace security settings with you and send a written list of what to change."

Owner questions: is the check free, who does it, and how quickly does the report go out? Until those are answered, the page must not promise a turnaround time.

---

## 3. Industry pages

### 3.1 Construction companies and contractors

**Buyer:** owner or president of a general or specialty contractor. The office manager or controller is often the person who fills in the form.

**Three IT pains that make them search**

1. Crews come and go, and every new hire needs an account, a phone or tablet and access to plans. When someone leaves, nobody removes the access.
2. The same job data gets typed two or three times: from estimating into project management, then into accounting and payroll. Job costing is always late or wrong.
3. Email fraud around payments: a fake "change of bank details" email from a supplier or subcontractor. The office suspects its mailboxes are not protected.

**Three objections and the answers**

| Objection | Answer from the facts |
|---|---|
| "You have no construction clients here." | That is true, and the page says so plainly. The team has built software since 2018, including an AI assistant for field technicians and one for HVAC service crews, and both clients left named reviews. Field work and office work on different systems is the problem those projects solved. |
| "Half my people are on job sites. Who helps them?" | Most help is remote: accounts, email, phones and tablets, updates. Work that has to be done in the office is done on site, and we come out from Irvine. The on-site part needs the owner's confirmation; see "For PM Agent". |
| "IT companies fix computers. They don't touch my software." | Our own developers connect estimating, project and accounting systems. Each connection is a fixed-price project quoted before work starts. |

**H1 options**

1. IT support for construction companies and contractors in Orange County (recommended)
2. Managed IT services for Orange County contractors and their field crews
3. IT support for Orange County construction companies, from the office to the job site

**Lead:** We run the email, accounts, computers and phones of your office and crews for a fixed monthly fee starting at $55 per user, and our own developers connect your estimating, project and accounting software so your team stops typing the same job data twice.

### 3.2 Wholesale distribution and logistics

**Buyer:** operations manager or COO. In companies under 50 people it is the owner, with the controller or CFO deciding on price.

**Three IT pains that make them search**

1. Scanners, label printers and warehouse Wi-Fi drop out, and shipping stops until someone fixes them.
2. Orders arrive by email, PDF or a customer portal and are typed into the ERP by hand. Mistakes show up as wrong shipments.
3. No one owns the systems. The person who set up the ERP or the network has left, and nobody knows the passwords or how things are connected.

**Three objections and the answers**

| Objection | Answer from the facts |
|---|---|
| "If the warehouse goes down at 6 a.m., who picks up?" | This is the weakest point today, because support hours and response time are not yet set. The honest answer is "Support hours and response time are written into the agreement". The page must not invent hours. It is a question for the owner, and the most important one for this niche. |
| "Our ERP is old, and nobody wants to touch it." | Our developers work with business systems every day. We look at what the ERP can export and import, and we quote a connection as a fixed-price project, so you know the cost before anything changes. |
| "Switching providers means losing access to everything." | Takeover is a step of its own: we collect access and documentation, set up monitoring and backups, and keep the domain registered in your company's name. |

**H1 options**

1. IT support for wholesale distributors and logistics companies in Orange County (recommended)
2. Managed IT services for Orange County distributors and warehouses
3. IT support for Orange County warehouses, with orders connected to your ERP

**Lead:** We keep your office and warehouse computers, scanners, Wi-Fi and email working for a fixed monthly fee starting at $55 per user, and our own developers connect your ERP with orders, shipping and accounting so your staff stop copying orders by hand.

### 3.3 Manufacturing (metal fabrication, electronics, medical device makers)

**Buyer:** owner, plant manager or VP of operations. At electronics and medical device makers the quality manager is often the one who asks for IT help, because customers send security questionnaires.

**Three IT pains that make them search**

1. Shop floor computers run old Windows versions because the machines depend on them. They cannot be updated, and they sit on the same network as the office.
2. Production data reaches the ERP on paper or in spreadsheets, so nobody sees the real job status until the end of the day.
3. A customer sends a security questionnaire or a supplier requirement, and nobody in the company can answer it.

**Three objections and the answers**

| Objection | Answer from the facts |
|---|---|
| "Don't touch the machine PCs." | We start by listing every device and how it is connected, and we agree with you in writing which machines we leave alone. Nothing on the shop floor changes without your approval. This is a description of the method, and the IT agent should confirm it matches how the team works. |
| "Our customers ask about security. You have no certifications." | That is true, and the page says nothing about certifications. The team has worked on projects under HIPAA and PCI DSS and knows how to document access control, encryption, logs and backups, which is what most questionnaires ask about. |
| "Defense and regulated work needs special rules." | The page states who it fits: metal fabrication, electronics and medical device makers. It says plainly that defense work under CMMC is not offered. The page also makes no FDA claims. |

**H1 options**

1. IT support for manufacturers in Orange County (recommended)
2. Managed IT services for Orange County machine shops, electronics and medical device makers
3. IT support for Orange County manufacturers that keeps the shop floor running

**Lead:** We support the office and shop floor computers, network, email and backups of your plant for a fixed monthly fee starting at $55 per user, and our own developers connect production data with your ERP so you can see where each job stands.

A naming note for all three industries: no specific software brands should appear in the copy until the team confirms it has worked with them. "Estimating software" and "your ERP" are safe; a named product is a promise.

---

## 4. City pages

### What makes a city page persuasive without an office in that city

1. **Honesty about distance, said early.** The page states in the lead that we are based in Irvine and work in the named city. A buyer who finds out later that there is no Anaheim office feels misled. A buyer told up front decides on the merits.
2. **An explanation of how the work actually happens.** Most requests are remote, so the distance matters only for on-site work. One short block, "How we work with companies in Anaheim", covers remote help, on-site visits from Irvine and how staff reach support.
3. **Content written for that city.** Near-duplicate city pages are what Google treats as doorway pages. Each page needs its own lead, its own FAQ answers and links to the industry pages that match the city's business mix. The writer has to check that mix and must not invent it. The working assumption is manufacturing and distribution for Anaheim and Fullerton, and construction and manufacturing for Santa Ana, to be verified.
4. **The same price and the same included list as the hub.** Visible price is the strongest local argument, because most local providers do not publish one.
5. **The developers.** No local IT company in the competitor review offers this, and it holds in every city.
6. **No local imitation.** The page uses no Anaheim address, no "your Anaheim neighbors", no stock photos of the city and no Anaheim area code. The schema uses `areaServed` for the city and the Irvine address from `company.ts`.

### H1 options (Anaheim)

1. Managed IT services and IT support in Anaheim, CA (recommended, closest to the query)
2. IT support for Anaheim companies with 10 to 99 employees
3. Managed IT services in Anaheim from $55 per user per month

### The honest way to say "based in Irvine"

Use:

> We are based in Irvine and support companies in Anaheim. Most requests are handled remotely, and when the work has to be done in your office, we come out from Irvine.

On the Orange page, write "Orange, California" in full the first time, so the reader does not take it for the county.

Do not use: "local Anaheim IT company", "our Anaheim office", "Anaheim-based", "right around the corner", or a driving time. The last one would be an invented number.

---

## 5. Price presentation

**The rule:** the price never stands alone. It always comes with three things: the word "starting", the list of what it includes, and the list of what is billed separately. The hub's three-column price block does this well, and local pages should reuse it unchanged.

**The comparison without naming competitors.** One sentence under the price:

> Orange County IT providers that publish their prices list $110 to $179 a month per user or per device, and some require a monthly minimum of $2,500 to $4,000.

Accuracy note: SEO.md section 9 records $157 per user plus device and mailbox fees, $179 per user and $110 per device. "Per user" alone would be wrong for the $110 figure, so the sentence keeps "per user or per device". The source table in SEO.md is dated 14.12.2026, and the page copy should be re-checked whenever it is edited.

**Why the price is lower.** A low price without a reason reads as bait. The facts allow one honest reason:

> Part of our engineering team works from our offices in Europe, which keeps the monthly price lower.

The owner has to approve this sentence, because it also tells the reader that some of the people who help them are not in California.

**A worked example** helps the buyer more than the rate. It is derived from the confirmed price, so it is arithmetic and not an invented figure: "A 20-person company starts at $1,100 a month before software licenses." It can be used only if the owner agrees, and only with "starts at".

**Minimums.** Question for the owner: is there a monthly minimum, and if so, how much? At $55 a 10-person company pays $550, which is a fifth of the lowest published competitor minimum. There are three options.

- **No minimum.** Then the page says "No monthly minimum". This is the strongest line on the page against competitors, but it is a commitment.
- **A minimum.** Then it is stated in the price block, because hiding it until the quote would be the bait the page is trying to avoid.
- **Undecided.** Then the page says nothing about minimums at all, and the FAQ answer about price stays as on the hub.

---

## 6. Trust without proof

### Available now

1. The price is published, with what it includes and what is billed separately. Most local competitors publish neither.
2. The company is based in Irvine, and that statement is consistent across the footer, schema and Google Business Profile.
3. There is a public phone number and email, and a real person calls back.
4. The software team has worked since 2018.
5. Two named client reviews with photos and companies. Both come from software projects for field service work, and the hub labels them honestly as such. They fit the construction page best.
6. The PersoniWay case: an AI assistant and ticketing for field technicians.
7. The team has project experience under HIPAA and PCI DSS. On manufacturing pages it is useful as proof of documentation habits; elsewhere it is dropped.
8. Integrations are quoted at a fixed price before work starts.
9. The fixed monthly price is written into the agreement.
10. The domain stays registered in the client's name, which answers the lock-in fear.
11. The onboarding process is described step by step.

### Missing

- managed IT clients in the US and reviews from them;
- published support hours and response time;
- contract length and cancellation terms;
- names and photos of the people who answer support;
- a Google Business Profile with reviews (the owner is setting it up);
- a Microsoft partner program membership and other vendor partner listings;
- business insurance, which buyers ask about in contracts;
- a Clutch profile;
- IT certifications;
- a local area code, which the owner has decided against.

### Order to obtain them

1. **Support hours and response time.** The owner only has to decide; nothing needs to be bought or earned. Distribution and manufacturing buyers ask this first.
2. **Contract terms in one line,** for example month to month or the notice period. This is also an owner decision.
3. **Names and photos of the two or three people** who handle support and on-site work. This is a day of work.
4. **A live Google Business Profile** with reviews from software clients who know the team.
5. **First managed IT clients on pilot terms.** In return for the price, they agree to a written review and a short case after a set period. This is the only real source of local proof.
6. **The Microsoft partner program entry level and business insurance.** These are paperwork and money, not time.
7. **Clutch profile,** then certifications once there is someone to hold them.

Until then, the pages say nothing about the missing items. The page does not use placeholders such as "certified technicians" or "trusted by local businesses".

---

## 7. Form

The fields stay fixed: name and email required, company, phone and one free text field optional. The privacy checkbox and the error text stay as they are.

| Page | Title | Subtitle | Placeholder of the free field | Button |
|---|---|---|---|---|
| City (Anaheim) | Get your monthly IT price | Tell us how many people work at your company and what is not working. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price. | For example: 25 people in Anaheim, Microsoft 365, our IT person left | Get your monthly IT price |
| Construction | Tell us about your office and your crews | Tell us how many people work in the office and in the field, and which software you use for estimating, projects and accounting. We will call or write back to set up a free 30-minute call. | For example: 30 people, 12 in the field, Microsoft 365, job costs typed into accounting by hand | Book a free 30-minute call |
| Distribution and logistics | Tell us about your warehouse and your systems | Tell us how many people and locations you have, and where orders get stuck. We will call or write back to set up a free 30-minute call. | For example: 40 people, one warehouse, scanners lose Wi-Fi, orders copied from email into the ERP | Book a free 30-minute call |
| Manufacturing | Tell us about your plant and your systems | Tell us how many people work in the office and on the floor, and what your customers ask about security. We will call or write back to set up a free 30-minute call. | For example: 60 people, old Windows PCs on the machines, a customer sent a security questionnaire | Book a free 30-minute call |

The other three city pages use the Anaheim pattern with their own city in the placeholder. For Orange, the placeholder says "in Orange" without "County".

The thank-you page steps for `managed-it` already match these promises. Its "Back to the page" link should return the visitor to the page they came from.

---

## 8. Rules for the copywriter

1. **Do say where we are in the first screen:** "based in Irvine" plus how the city is served. Do not write anything that suggests an office in the city or in Orange County outside Irvine, and do not call Irvine an "office".
2. **Do give every price its context:** "starting at $55 per user per month", next to what it includes and what is billed separately. Do not show the number alone or call it "affordable" or "low cost".
3. **Do not claim** clients, client counts, response times, support hours, years of managed IT experience, certifications, partner status, awards or local client names. If a sentence needs one of these to work, rewrite the sentence or cut it.
4. **Do name the real next step** in or under every button: a free 30-minute call, then a fixed monthly price after the review. Do not use "free audit" until the owner confirms the audit is free.
5. **Do write about the integrations in the industry's own words:** job costing, purchase orders, warehouse scanning, shop floor. Do not name software brands we have not worked with.
6. **Do write a unique lead, at least one unique block and unique FAQ answers** for each city page. Do not copy one city page into another with the name swapped.
7. **Do follow the style rules.** Use American English, plain words and full sentences. Use no em dashes, no exclamation marks and no "not X but Y" constructions. Avoid "leverage", "seamless", "robust", "cutting-edge", "solutions", "unlock" and "empower", and do not put "MSP" in headings.
8. **Do answer objections directly,** including the uncomfortable ones: no local clients yet, and part of the team in Europe. Do not hide them in the FAQ or make them sound smaller than they are.
9. **Do not mention medical or dental offices, HIPAA as a service, or defense work** on any of the seven pages. The manufacturing page may mention HIPAA and PCI DSS project experience only as proof of documentation habits.
10. **Do end each block with a reason to go to the form.** Do not end the page on a link that leads away from it, and do not add a second form or a newsletter offer.

---

## Questions for the owner

1. Is the setup review (the "Audit" step) free?
2. Support hours and response time: the most important open item for distribution and manufacturing.
3. Monthly minimum: none, a set amount, or undecided.
4. May the page say that the offices in Europe keep the price lower?
5. May the page use the example "a 20-person company starts at $1,100 a month before licenses"?
6. Free remote IT check: approve the public-records version; also decide whether the screen-share version is offered and who does it.
7. Who does on-site work in Anaheim, Santa Ana, Orange and Fullerton, and is it billed hourly? The hub already promises visits from Irvine.
8. Contract length and cancellation terms in one line.

## For PM Agent

The CTAs are "Get your monthly IT price" on city pages and "Book a free 30-minute call" on industry pages. Each uses the same wording in the hero and on the form button, with microcopy that names the call and the fixed price after the review.

Contradictions in the repo that the PM should resolve before the build:

- `instructions/SEO.md` section 9 says "Отдельные страницы под города не делаем". It has to be updated, since the owner now wants four city pages.
- The hub (`managedIt.ts`) still has the medical and dental block, the HIPAA FAQ answer, and the keywords "HIPAA IT support Orange County" and "IT support for dental offices Orange County", although the owner has dropped that niche. It also says "Offices that handle patient or card data" in the audience cards.
- `.claude/product-marketing-context.md` is out of date: it still says Raleigh, compliance AI and 50 to 500 employees. It should not be used as a source for these pages.
- The hub promises on-site visits from Irvine. City pages depend on that promise, so it has to be confirmed (question 7).
- `ThankYou.tsx` always links back to `/managed-it`.
- The header phone shows only on `/managed-it`.
- A per-page `serviceName` in the lead message would show the page in Telegram at a glance. The IT agent should decide how, without changing the form fields.

Implementation notes:

- The local pages can reuse `ServiceHero`, `ServiceBlock`, `CardGrid`, `Steps`, `Faq`, `Testimonials`, the price block and `ServiceLeadForm` with new content objects.
- The new blocks per page are the pains block, the systems block (industry pages) or "How we work in [City]" (city pages), and one or two mid-page CTAs.
