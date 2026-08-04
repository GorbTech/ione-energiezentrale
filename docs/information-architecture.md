# iONE — Information Architecture

**Version 1.0 · Frozen · 2026-08-04**

This document freezes the structure of the iONE web platform. Structure means
routes and the sections inside them. It does not mean copy, imagery or layout.

**The rule this document exists to enforce: no route and no top-level section is
added, removed or renamed in 1.0.** Copy is rewritten as often as it needs to be.
Structure is not.

---

## 1. Why one platform and not four sites

Four audiences read the same product. Four sites would mean four domains, four
sitemaps, four `llms.txt` files and four sets of facts that drift apart within a
quarter. One platform with three routes keeps a single source of truth and lets
a fact be corrected once.

What changes between routes is **the depth of information**, never the design
system, never the brand, and never the facts.

---

## 2. The four questions

Every route answers exactly one question. A section that answers two questions
belongs in two routes, written differently. A section that answers none is
decoration and does not ship.

| Route | Question it answers | Reader |
|---|---|---|
| `/` | Why do I need this? | Homeowner |
| `/professional` | How does it work? | Installer, engineer, OEM, bank |
| `/developers` | How do I connect to it? | Integrator, device manufacturer |
| *(external)* | Why can money be made here? | Investor |

Investor material is **not** a route on this platform. It already exists at
`invest.ione.energy` and `pitchdeck.gtlab.org`. A third investor surface would
diverge from those two, and mixing investor economics with consumer pricing on
one URL is a problem that has to be undone later. `/` links out; it does not
duplicate.

---

## 3. Frozen structure

### `/` — Home

Answers: *Why do I need this?*

```
Hero
Why iONE
How it works
Compare
Configure
```

### `/professional` — Professional

Answers: *How does it work?*

```
Why Open Platform
System
Standards
Installation
Technology
```

### `/developers` — Developers

Answers: *How do I connect to it?*

```
Coming soon
```

`/developers` ships as a single honest placeholder. It becomes real when at
least one endpoint exists. Publishing `API · MQTT · Modbus` before those exist
would be the same mistake as advertising an app that has not been built.

---

## 4. Rules that come with the freeze

**4.1 A route is a URL, not a toggle.**
`/`, `/professional` and `/developers` are separate addresses. Each has its own
`<title>`, meta description and canonical, its own entry in `sitemap.xml` and its
own section in `llms.txt`. A client-side switch that does not change the address
is invisible to search engines and to LLM agents — that is, invisible to exactly
the readers `/professional` and `/developers` exist for.

The view switcher stays, but it is a convenience for someone already inside. The
URLs are the product.

**4.2 A route falls back, it does not blank.**
Where a section has no route-specific copy, it renders the Home copy. An empty
Professional screen teaches the reader that the other routes are empty, and there
is no second chance at that impression.

**4.3 Professional cites the standard, not the marketing.**
Every technical claim on `/professional` resolves to a clause in
`ione-standard-v1.md` or to a datasheet. If it resolves to neither, it is
marketing and belongs on `/`.

**4.4 One fact, one place.**
A number that appears in two documents is a number that will be wrong in one of
them. Shared facts live in the documents in this folder; the site quotes them.

---

## 5. Where the current site stands against this structure

The site as built today has one route and eight sections. This is the delta the
freeze creates. **No part of it is implemented yet — the site is not touched
until these documents are agreed.**

| Today on `/` | Goes to | Note |
|---|---|---|
| Hero | `/` Hero | unchanged |
| A different category | `/` Why iONE + Compare | splits: the argument stays, the two-column table becomes Compare |
| The system | `/professional` System | |
| Delivery and partners | `/professional` Installation | |
| Technology | `/professional` Technology | |
| Monthly economics | — | see open question 1 |
| Final CTA | — | see open question 2 |
| Configure | `/` Configure | unchanged |
| *(new)* | `/` How it works | does not exist yet |
| *(new)* | `/professional` Why Open Platform | `open-platform.md` |
| *(new)* | `/professional` Standards | `ione-standard-v1.md` |

### Open questions

1. **Monthly economics** is not in the frozen list. It is an illustrative case of
   what Configure computes live. Fold it into Configure as its opening, or drop
   it?
2. **Final CTA** is not in the frozen list. It is arguably a page element rather
   than a section — the closing block of `/` before the footer. Treat it as page
   furniture and leave it outside the section count, or drop it?

Both are decisions for the owner. Until they are made, neither section is moved
or deleted.

---

## 6. Documents this platform renders

| Document | Becomes |
|---|---|
| `manifesto.md` | `/` Why iONE |
| `open-platform.md` | `/professional` Why Open Platform |
| `ione-standard-v1.md` | `/professional` Standards, and a public PDF |
| `content-architecture.md` | how route-specific copy is stored and resolved |
| `editorial-rules.md` | voice, claims policy, what may not be promised |
| `information-architecture.md` | this document |

The site is a rendering of these documents. When the two disagree, the document
is right and the site is a bug.
