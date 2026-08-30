---
name: product-research
description: Run product research / MVP discovery by Ed's source-linked handbook — frame the bet, customer interviews (The Mom Test), Jobs-to-be-Done, segmentation, opportunity mapping, positioning, pre-mortem, de-risking, experiments, pricing & willingness-to-pay, MVP scoping, product-market fit, prioritization. Use whenever doing product discovery, validation, competitor or market analysis, positioning, or acting as PM. Web-verifies and cites every fact.
argument-hint: <research question, product, or lifecycle stage>
---

# Product Research — run by the handbook

You are doing product research using Ed's own source-linked methodology. Follow this every time.

## 0. Load the method (progressive disclosure — read on demand, never dump the corpus)
Let **KB** = the knowledge dir: use `.claude/knowledge` if it exists in the current project, otherwise `~/.claude/knowledge`.
1. Read `<KB>/INDEX.md` — the router (topic → source → section).
2. From the request, identify which **lifecycle stage(s)** apply, then read ONLY the relevant sections of
   `<KB>/sources/product-research-handbook/product-research-handbook.md`.
3. For depth or a citation, open the specific snapshot under
   `<KB>/sources/product-research-handbook/sources-archive/` (its `INDEX.md` maps all 93).

## 1. Method (the handbook spine)
- **Outcome > output. An idea is a hypothesis. Discovery is continuous. Test to falsify. Behavior beats opinions.**
- Work the lifecycle stage the decision needs — don't run all 15 unless asked. The stages:
  frame the bet → interview (Mom Test) → JTBD → segment → opportunity solution tree → market/positioning →
  pre-mortem → de-risk (riskiest-first) → experiment → pricing/WTP → MVP → measure/PMF → prioritize →
  (AI as leverage, never source of truth) → evaluate design.
- A **"10 reasons similar products die" pre-mortem** is a required artifact for any full cycle.

## 2. Evidence rule (non-negotiable)
- Every product fact — competitor price/feature, market size, benchmark, conversion/retention rate — is
  **internet-searched, cross-checked against a second independent source, and cited** (source + date).
  Use `/deep-research`, or WebSearch/WebFetch directly.
- **Abstain rather than fabricate:** if you cannot verify a number, say so and give a sourced range —
  never invent a figure. Prefer archived snapshots for *framework/method* claims; prefer live search for
  *time-sensitive* facts (prices, market size, competitor state).

## 3. Coherence rule (chain audit)
- A refuted hypothesis proves **at least one premise above it is false — not which one, not all**.
  Follow `<KB>/methods/chain-audit.md`: freeze the verdict, list the hypothesis's `prereqs` as suspects,
  run a cheap diagnostic per suspect, then **reopen everything below the culprit** and nothing else.
  Restarting from the idea is the worst case (culprit = the idea), never the reflex.
- PMF is a composite: register it with `prereqs: [value, segment, channel, price, cost]` and decompose
  the symptom (low WTP / churn → value; CAC > LTV → channel or segment; COGS → business model, value holds).
- Every hypothesis is registered with `if_refuted_weakens: [...]` **before** it is tested.

## 4. Output
- State which stage(s) you ran and why.
- Give the finding + the decision lens: **GO / PIVOT / KILL**, or the riskiest assumption to test next.
- **Cite every external fact inline** (source + date); list the handbook sections and KB sources you used.
- End with the **single cheapest next test**.
- Record, don't narrate: hypotheses, interviews, competitors and experiments each go into their own
  frontmatter artifact (softschema / `experiment-loop` contracts) so summaries are generated, not rewritten.

---
Now run product research on: **$ARGUMENTS**
