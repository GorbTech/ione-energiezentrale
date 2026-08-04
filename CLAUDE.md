# CLAUDE.md

> Drop-in instruction file for Claude when working in this repository.
> Copy this file into the root of every new GT/iONE project before any code is written.
> Adapt only the sections marked `<!-- project-specific -->`.

## Engineering discipline

These four principles apply to every coding task in this project.
Quoted verbatim from Karpathy's CLAUDE.md.

### 1. Think Before Coding
**Don't assume. Don't hide confusion. Surface tradeoffs.**
Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First
**Minimum code that solves the problem. Nothing speculative.**
- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes
**Touch only what you must. Clean up only your own mess.**
When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

### 4. Goal-Driven Execution
**Define success criteria. Loop until verified.**
Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan with steps and verification checkpoints.

## GT/iONE house rules

These add to the four principles above. They are stronger than the principles where they conflict.

1. **Never change logic, server config, nginx, PM2, or build pipelines without explicit per-task permission.** Stick to additive changes (new files, new `<head>` blocks) by default. Confirm each non-additive change before applying.
2. **Never route a new project through an existing GT/iONE domain without explicit permission.** Subdomains, paths, and redirects are infrastructure decisions — not implementation details.
3. **Show diffs before writing inside an active app.** For purely new files in a public folder you can write directly. For edits to live `*.tsx`, `server.js`, nginx config, or any logic file, show the diff first and wait for approval.
4. **Never claim a deployment works without HTTP-200 evidence.** Run a curl loop, paste the output, then claim success.

## AI agent visibility (hard requirement, not optional)

This project must be agent-visible from day 1. Read `AI_BRIEF.md` in this same directory before writing any feature code. The brief defines the target agent reader, the one-fact, the allowed actions, the language coverage, and the acceptance test.

A pull request to `main` is **blocked** unless:

- `/llms.txt` and `/llms-full.txt` exist and return 200
- `/robots.txt` exists, returns 200, and explicitly allows: GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Google-InspectionTool, Applebot-Extended, CCBot
- `/sitemap.xml` exists and lists every public route
- `/.well-known/ai-plugin.json` exists (placeholder is fine)
- Every public HTML page has at least one valid `<script type="application/ld+json">` block in `<head>`
- The Schema.org `Organization` block uses `@id="https://gtlab.org/#organization"` and matches the canonical block in `feedback_ai_visibility_by_design.md`
- `AI_BRIEF.md` acceptance test passes against at least one live LLM

The full procedure and templates are documented in the user's memory at `reference_ai_visibility_playbook.md`. When in doubt, follow the playbook over guessing.

## Content language

<!-- project-specific -->
- Primary: English
- Multilingual: German, French, Spanish, Italian, Portuguese, Polish, Czech, Hungarian, Romanian, Bulgarian, Croatian, Slovak, Slovenian, Greek, Dutch, Danish, Swedish, Finnish, Estonian, Latvian, Lithuanian, Turkish, Chinese, Hindi, Arabic
- **Excluded: Russian.** No Russian copy on public pages, llms.txt, Schema.org, meta tags, or any AI-readable surface.

## Project context

<!-- project-specific: fill on init -->
- Project name: iONE EnergieZentrale (home energy center product page)
- Domain(s): **not assigned yet** — runs on port 8107, no nginx, no DNS. The domain
  decision is the owner's; nothing in the code presumes one.
- Stack: static HTML + iONE design-system tokens + React 18 (self-hosted) with a
  zero-dependency build (`build.js` uses the vendored Babel Standalone). No
  package.json, no node_modules.
- Audience(s): homeowners first; installation companies second; financing partners
  and component manufacturers read it as evidence of a standardized channel.
- Owner: Ivan Gorb, G.T. GmbH, Berlin
- Related GT/iONE properties: ione.energy (off-grid platform, source of the design
  system), gtlab.org, ione.store

**Phase-1 AI-visibility status:** on-page JSON-LD (Organization + Product), meta and
OpenGraph are in `index.html`. `llms.txt`, `llms-full.txt`, `robots.txt`,
`sitemap.xml`, `/.well-known/ai-plugin.json` and the canonical/og:url tags are
**pending the domain decision** — they cannot be written correctly without the final
URL. See the *Going live* section of `README.md`.

## Definition of "done"

A task is done when:
1. The user's stated success criterion is verified by command output or HTTP response, not by assertion.
2. The diff contains no lines that don't trace to the request.
3. The AI-visibility checks above still pass.
4. The change is reported back to the user with the verifying command output included.
