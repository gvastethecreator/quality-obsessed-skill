import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const repoRoot = path.resolve(import.meta.dirname, "..");

test("README documents portable Agent Skills usage across supported hosts", async () => {
  const readme = await readFile(path.join(repoRoot, "README.md"), "utf8");
  for (const text of [
    "Agent Skills",
    "Codex",
    "Claude Code",
    "OpenCode",
    ".agents/skills",
    "~/.agents/skills/quality-obsessed",
    ".claude/skills",
    ".opencode/skills",
    "pnpm run check",
    "pnpm run smoke:discovery",
    "npx skills@1.5.15 add",
    "compare-skill-copy.mjs",
    "task_state: `completed | blocked`",
    "artifact_verdict: `win | tie | loss | not-assessed`",
    "verification_state: `verified | limited | unverified`",
    "https://developers.openai.com/codex/skills",
  ]) {
    assert.match(readme, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.doesNotMatch(readme, /~\/\.codex\/skills/);
  assert.match(readme, /clean relocation sandbox/i);
  assert.match(readme, /add gvastethecreator\/quality-obsessed-skill$/m);
});

test("all repository Markdown links resolve locally", async () => {
  const markdownFiles = [
    path.join(repoRoot, "README.md"),
    path.join(repoRoot, "SKILLS", "README.md"),
    path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
  ];

  for (const file of markdownFiles) {
    const content = await readFile(file, "utf8");
    const links = [...content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)]
      .map((match) => match[1].trim().replace(/^<|>$/g, ""))
      .filter((link) => !/^(?:https?:|mailto:|#)/i.test(link));
    for (const link of links) {
      const target = path.resolve(
        path.dirname(file),
        link.split("#", 1)[0].split("?", 1)[0],
      );
      await assert.doesNotReject(access(target), `${file} -> ${link}`);
    }
  }
});

test("polish ends on observable user value without a loop quota", async () => {
  const readme = await readFile(path.join(repoRoot, "README.md"), "utf8");
  const skill = await readFile(
    path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
    "utf8",
  );
  const examples = await readFile(
    path.join(
      repoRoot,
      "SKILLS",
      "quality-obsessed",
      "references",
      "examples.md",
    ),
    "utf8",
  );
  const persistence = await readFile(
    path.join(
      repoRoot,
      "SKILLS",
      "quality-obsessed",
      "references",
      "persistence.md",
    ),
    "utf8",
  );

  assert.match(readme, /no demonstrable friction left/i);
  assert.doesNotMatch(readme, /requires a review panel/i);
  assert.match(skill, /remaining changes are matters of taste/i);
  assert.match(skill, /Change one thing/i);
  assert.match(examples, /substantial unbounded mission/i);
  assert.match(examples, /does not require a durable goal/i);
  assert.match(readme, /one costly interruption at a time/i);
  assert.match(skill, /what you couldn't test/i);
  assert.match(skill, /Call a tie a tie/i);
  assert.match(persistence, /minimum_valid_loops: 0/);
  assert.match(persistence, /Stop when the accepted outcome and applicable evidence are complete/i);
  assert.doesNotMatch(persistence, /Do not stop before Loop 10/i);
  assert.doesNotMatch(readme, /30 valid loops|Loop 30/i);
});

test("the entry stands alone while the previous routing contract remains portable", async () => {
  const [readme, skill, orchestration, metadata] = await Promise.all([
    readFile(path.join(repoRoot, "README.md"), "utf8"),
    readFile(
      path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "references",
        "orchestration.md",
      ),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "agents",
        "openai.yaml",
      ),
      "utf8",
    ),
  ]);

  assert.doesNotMatch(skill, /references\//i);
  assert.match(skill, /Skip new designs, reviews, sign-off and specified fixes/i);
  assert.match(orchestration, /local multi-step plan alone does not require it/i);
  assert.match(readme, /requires no other skill, script or review panel/i);
  assert.match(orchestration, /routing_policy: capability-and-evidence-adaptive/);
  assert.match(orchestration, /delegation_policy: optional-when-value-exceeds-handoff/);
  assert.match(orchestration, /orchestrator_authority: direct-execution-or-capability-route/);
  assert.match(orchestration, /route_record: actual-dispatch-only/);
  assert.match(orchestration, /handoff_contract: deliverable-dependencies-surface-proof-return/);
  assert.match(orchestration, /quality_floor: acceptance-contract-and-required-gates/);
  assert.match(orchestration, /model_policy: no-required-provider-family-tier-or-reasoning-level/);
  assert.match(orchestration, /harness_policy: capability-mapping-without-command-assumptions/);
  assert.match(orchestration, /route_requirements: artifact-access-authority-context-and-proof/);
  assert.match(orchestration, /route_preference: best-evidenced-capability-fit/);
  assert.match(orchestration, /cost_policy: optimize-after-quality-floor/);
  assert.match(orchestration, /escalation_trigger: failed-gate-mixed-verdict-or-material-uncertainty/);
  assert.match(orchestration, /escalation_policy: repair-retry-reroute-or-independent-review/);
  assert.match(orchestration, /execution_communication: action-first-minimal-context/);
  assert.match(orchestration, /review_trigger: high-risk-ambiguous-subjective-independence-or-user-requested/);
  assert.match(orchestration, /low_risk_acceptance: focused-proof-and-orchestrator-reconciliation/);
  assert.match(orchestration, /review_verdict: accept \| repair \| reset/);
  assert.match(orchestration, /task_local_verification: diff-first-diagnostic-only-when-blocking/);
  assert.match(orchestration, /interim_typecheck: only-when-next-edit-depends-on-diagnostic/);
  assert.match(orchestration, /full_verification_trigger: integration-boundary-or-final-batch/);
  assert.match(orchestration, /full_verification_suite: risk-selected-checks-once-per-final-batch/);
  assert.match(orchestration, /parent_reverify: reuse-matching-evidence-rerun-on-drift-or-gap/);
  assert.match(orchestration, /verification_hierarchy: leaf-evidence-parent-reconciliation-scoped-integration/);
  assert.match(metadata, /polish this through real use/i);
  assert.doesNotMatch(
    [skill, orchestration].join("\n"),
    /^(?:low_risk|detailed_execution|important_judgment)_(?:model|reasoning)\s*:/im,
  );
});

test("the current scope excludes new designs and the prior creative contract stays intact", async () => {
  const [skill, creative] = await Promise.all([
    readFile(
      path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "references",
        "creative-search.md",
      ),
      "utf8",
    ),
  ]);

  assert.match(skill, /Skip new designs/i);
  for (const contract of [
    "creative_search: diverge-prototype-compare-commit",
    "creative_trigger: explicit-creative-standout-greenfield-or-direction-risk",
    "direction_count: three-materially-distinct",
    "direction_distance: thesis-structure-or-behavior-not-cosmetic",
    "prototype_policy: cheapest-representative-artifact",
    "selection_basis: user-value-signature-feasibility-proof",
    "hybrid_policy: no-default-hybrid",
    "signature_move: one-memorable-useful-move",
    "subtraction_move: remove-one-generic-or-diluting-element",
    "blind_audience_read: brief-hidden-perception-test",
    "blind_read_fields: understood-action-memory-mismatch",
  ]) {
    assert.match(creative, new RegExp(contract.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")));
  }
});

test("public guidance separates incremental polish from the previous batch contract", async () => {
  const [readme, skill, examples] = await Promise.all([
    readFile(path.join(repoRoot, "README.md"), "utf8"),
    readFile(
      path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "references",
        "examples.md",
      ),
      "utf8",
    ),
  ]);
  const publicProse = [readme, skill, examples].join("\n");

  assert.doesNotMatch(
    publicProse,
    /\b(?:one|single|a\s+single)\s+(?:better|superior)\s+direction\b/i,
  );
  assert.doesNotMatch(publicProse, /model label as quality proof/i);
  assert.match(examples, /integration boundary or final batch/i);
  assert.match(skill, /Replay the protected paths first/i);
  assert.match(readme, /what remains unverified/i);
  assert.match(readme, /entry does not load them/i);
  assert.match(readme, /contains the entire workflow/i);
  assert.match(readme, /Replay the protected paths first/i);
  assert.match(readme, /compare the same case/i);
  assert.doesNotMatch(publicProse, /fixed model sequence/i);
});

test("discovery targets working artifacts and leaves panels in the previous examples", async () => {
  const readme = await readFile(path.join(repoRoot, "README.md"), "utf8");
  const skill = await readFile(
    path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
    "utf8",
  );
  const examples = await readFile(
    path.join(repoRoot, "SKILLS", "quality-obsessed", "references", "examples.md"),
    "utf8",
  );
  const metadata = await readFile(
    path.join(repoRoot, "SKILLS", "quality-obsessed", "agents", "openai.yaml"),
    "utf8",
  );

  assert.match(skill, /^description:.*Polish finished work through real use/im);
  assert.match(skill, /change one decision on the way back/i);
  assert.match(readme, /working product, command or document/i);
  assert.match(readme, /handle a rejection and switch to Sunday/i);
  assert.match(readme, /keeping both outcomes available/i);
  assert.match(examples, /Professional VFX Artist \/ Technical Director/i);
  assert.match(examples, /internal self-review, not independent review/i);
  assert.match(metadata, /without losing working paths/i);
});

test("evidence matrix defines the mandatory adversarial autopsy gate", async () => {
  const evidence = await readFile(
    path.join(
      repoRoot,
      "SKILLS",
      "quality-obsessed",
      "references",
      "evidence.md",
    ),
    "utf8",
  );

  const row = evidence
    .split(/\r?\n/)
    .find((line) => /^\|\s*Adversarial autopsy\s*\|/.test(line));
  assert.ok(row, "missing Adversarial autopsy gate row");
  for (const term of ["location", "harm", "cause", "cut/fix", "proof", "severity"]) {
    assert.match(row, new RegExp(term, "i"));
  }
  for (const contract of [
    "pending_evidence: unmet",
    "gate_retention: keep-applicable-visible",
    "oracle_observe: named-artifact-or-seam",
    "oracle_success: marker-after-all-assertions",
    "absence_control: known-positive-must-fail",
    "supplied_figure: measure-independently",
  ]) {
    assert.match(evidence, new RegExp(contract.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("before and after comparisons protect working paths", async () => {
  const [readme, skill, protocol, codeProfile] = await Promise.all([
    readFile(path.join(repoRoot, "README.md"), "utf8"),
    readFile(
      path.join(repoRoot, "SKILLS", "quality-obsessed", "SKILL.md"),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "references",
        "protocol.md",
      ),
      "utf8",
    ),
    readFile(
      path.join(
        repoRoot,
        "SKILLS",
        "quality-obsessed",
        "references",
        "code-profile.md",
      ),
      "utf8",
    ),
  ]);

  assert.match(readme, /## How it works/);
  assert.match(skill, /original as the base/);
  assert.match(skill, /less obvious entry points, recovery, retained state and any machine consumers/i);
  assert.match(skill, /repair or drop your edit/i);
  assert.match(skill, /Count the whole trip again/i);
  assert.match(protocol, /milestone_provenance: current-run-or-durable-evidence-ledger/);
  assert.match(
    protocol,
    /Prior captured evidence is not re-execution/,
  );
  assert.match(
    codeProfile,
    /structural_self_check: inspect-ad-hoc-branches-thin-wrappers-and-avoidable-sprawl/,
  );
});
