# Quality Obsessed

[Project site](https://quality-obsessed.gvaste.dev/) · [Español](https://quality-obsessed.gvaste.dev/es/)

Polish finished work without losing what people already rely on. The [Agent Skills](https://agentskills.io/) entry works on its own. Start with a working product, command or document and a task someone actually needs to finish.

> Polish the booking demo before launch. Show me what got better.

Try booking Saturday, handle a rejection and switch to Sunday. Keep the email and confirmation. If a change makes the demo clearer by disabling Saturday up front, it also removes the chance to recover. Drop that change. A better edit offers Sunday beside the rejection and keeps the email. Label the simulation while keeping both outcomes available.

## How it works

1. Follow the result to its next use. Change one decision and finish again.
2. Keep the original as the base. Find the most expensive trip away from the task to look something up or make a correction.
3. Bring the evidence and the correction to the decision. Fix one costly interruption at a time. Replay the protected paths first, then compare the same case.
4. Show the gain, what survived and what remains unverified. Stop when there is no demonstrable friction left.

Use it for hands-on improvements. Skip new designs, reviews, sign-off and specified fixes.

## Install

The Skills CLI installs the published release. For local changes, use the manual instructions below.

```powershell
npx skills@1.5.15 add gvastethecreator/quality-obsessed-skill
```

For manual project installation, copy or link `SKILLS/quality-obsessed` to the host's skill directory:

| Host | Project location | User location | Typical explicit invocation |
|---|---|---|---|
| Codex | `.agents/skills/quality-obsessed` | `~/.agents/skills/quality-obsessed` | Run `/skills`, mention `$quality-obsessed`, or choose it from the skill picker |
| Claude Code | `.claude/skills/quality-obsessed` | `~/.claude/skills/quality-obsessed` | `/quality-obsessed` |
| OpenCode | `.opencode/skills/quality-obsessed` | `~/.config/opencode/skills/quality-obsessed` | Ask the agent to load `quality-obsessed`; OpenCode uses its native skill tool |
| Generic Agent Skills host | `.agents/skills/quality-obsessed` when supported | Host-specific | Use the host's explicit skill mechanism |

OpenCode also discovers Claude-compatible `.claude/skills` and agent-compatible `.agents/skills` locations. See the official [Codex skills](https://developers.openai.com/codex/skills), [Claude Code skills](https://code.claude.com/docs/en/slash-commands), and [OpenCode Agent Skills](https://dev.opencode.ai/docs/skills) documentation for host-specific discovery and permissions.

After copying the complete folder, verify discovery through the host rather than assuming the path worked: use `/skills` in Codex, `/quality-obsessed` in Claude Code, `opencode debug skill` in OpenCode, or the equivalent skill inventory in a generic host.

## Package layout

[SKILL.md](./SKILLS/quality-obsessed/SKILL.md) contains the entire workflow. It requires no other skill, script or review panel. The MIT license and optional host metadata travel with the package.

The previous workflow's reference files and [evaluation catalog](./evals/cases.json) remain bundled for existing repository checks. The current entry does not load them. The older catalog separates three independent judgments:

- task_state: `completed | blocked` — whether the requested work completed. Use `blocked` only when an external constraint prevents meaningful continuation.
- artifact_verdict: `win | tie | loss | not-assessed` — whether the artifact beats the baseline or acceptance target. Use `not-assessed` when no honest comparison is available.
- verification_state: `verified | limited | unverified` — whether claims have complete proof, partial proof with named gaps, or no usable proof.

## Validate

Install the repository's validation dependency and run the complete quality gate. The installed skill bundle itself remains dependency-free.

```powershell
pnpm install --frozen-lockfile
pnpm run check
```

It validates the skill contract and behavioral catalog, runs the Node test suite, copies the full package once into a clean relocation sandbox, verifies hashes, and checks the installed license. Host paths are documentation contracts. Discovery is verified separately so repeated copies do not masquerade as four independent host tests. No paid model call runs in CI.

The pinned Skills CLI discovery smoke performs no model call and confirms that the repository source resolves to exactly one skill, including on case-sensitive filesystems:

```powershell
pnpm run smoke:discovery
```

This repository is the canonical source. Compare any installed copy before relying on it:

```powershell
node scripts/compare-skill-copy.mjs SKILLS/quality-obsessed <installed-skill-path>
```

Managed workspace installations should use direct junctions or symbolic links to `SKILLS/quality-obsessed`, so one canonical package owns the files. The workspace bootstrap and audit tooling owns those links; this package does not maintain a second physical mirror.

## Support

If this workflow helps you ship more honest work, support its maintenance through [GitHub Sponsors](https://github.com/sponsors/gvastethecreator) or [Ko-fi](https://ko-fi.com/gvaste). Security reports belong in the private channel documented in [SECURITY.md](SECURITY.md).

