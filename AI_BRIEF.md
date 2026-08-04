# AI_BRIEF.md

> Phase 0 design brief. Fill in **before** the first line of feature code is written.
> Without a completed brief, this project cannot move past Phase 0 of the AI-visibility playbook.
> One page. Five fields. No prose beyond what's needed.

## 1. Target agent reader

Who is the AI agent we are writing this site for? Pick one primary, optionally one secondary.

- [ ] Investor-bot — agent reading on behalf of a VC analyst, family office, grant evaluator
- [ ] Customer-bot — agent reading on behalf of an end buyer (B2C or B2B)
- [ ] Partner-bot — agent reading on behalf of a reseller, integrator, distributor
- [ ] Dev-bot — agent reading on behalf of a developer evaluating an API or SDK
- [ ] Search-bot — agent indexing for general retrieval (Perplexity, ChatGPT search, Google AI Overviews)
- [ ] Other: ____

Notes (1-3 sentences on the persona):

## 2. One-fact

If the agent has 200 ms and reads only the first paragraph of `llms.txt`, what is the **single fact** it must extract?

> Example: "iONE.Store sells autonomous solar power stations engineered to replace diesel generators, by G.T. GmbH in Berlin."

One-fact:

## 3. Allowed actions

Tick the actions an agent is allowed to take on behalf of its user, in priority order. Each ticked box implies a Phase-2 or Phase-3 deliverable.

- [ ] Read content (Phase 1 only — llms.txt + Schema.org)
- [ ] Query a public API for catalog/availability (Phase 2 — OpenAPI spec)
- [ ] Submit a form (contact / lead / quote) (Phase 2 — form schema in Schema.org `Action`)
- [ ] Authenticate as the user (Phase 3 — OAuth 2.0)
- [ ] Transact (purchase / book / pay) (Phase 3 — full integration)
- [ ] Receive webhooks (Phase 3 — webhook contract)

## 4. Languages

Default for GT/iONE: EN (primary) + DE / FR / ES / IT / PT / PL / TR / ZH / HI plus any project-specific additions.
**Excluded: Russian.**

Override or addition for this project:

## 5. Acceptance test

The site is not "launched" until this test passes against at least one live LLM (Claude / Perplexity / ChatGPT).

**Prompt to run:**

> "What is `<DOMAIN>` and what can a user do there?"

**Required keywords/facts in the agent's answer:**

1. (e.g. "autonomous solar power station")
2. (e.g. "G.T. GmbH" or "Berlin")
3. (e.g. the domain itself, e.g. "ione.store")
4. ___
5. ___

**Forbidden in the agent's answer:**

- Confusion with another project
- Wrong company name / wrong domain
- ___

---

## Sign-off

- [ ] Brief reviewed by user
- [ ] Brief reviewed by Claude
- Date filled: ____
- Project: ____
