# AgentForge — Free Sample Pack

**Teach your AI coding agent to code like a senior engineer.**

A 3-file preview of [AgentForge](https://dedyclan.gumroad.com/l/agentforge), the
production-grade rules pack that makes Cursor, Claude Code, Windsurf, and Copilot
follow real engineering discipline — not generic AI slop.

---

## Why rules files?

AI coding agents are powerful but undisciplined. Without guardrails they:
- Ship `any`-typed code and skip error handling
- Write tests that assert nothing
- Ignore security at every boundary
- Refactor working code because it "looks nicer"

AgentForge fixes that with opinionated, machine-readable rules files. Your agent
*reads* them before every task — and behaves like a senior engineer on your team.

## What's in this sample

| File | What it enforces |
|---|---|
| `AGENTS.md` | The master discipline contract (full version, not a teaser) |
| `rules/general/security.mdc` | Security at every boundary — input validation, auth, secrets, dependency hygiene |
| `rules/general/testing.mdc` | Tests that *prove* behavior: assertion-first, no tautologies, coverage that means something |
| `rules/frontend/typescript.mdc` | Strict TypeScript: no `any`, exhaustive matching, typed errors, no `@ts-ignore` |

## Install (30 seconds)

```bash
# Copy the rules into your project
mkdir -p .cursor/rules
cp -r rules/* .cursor/rules/

# Copy the discipline contract to the project root
cp AGENTS.md .
```

Works with any agent that reads `.cursor/rules/` or `AGENTS.md` — Cursor, Claude
Code, Windsurf, Copilot, and more. If your tool uses a different rules directory
(e.g. `CLAUDE.md`, `.windsurf/rules/`), see the full pack's installer which
handles all of them automatically.

## The full pack

[**Get AgentForge**](https://dedyclan.gumroad.com/l/agentforge) — **$29 one-time, free v1.x updates.**

- **24 rules files** across 7 categories: general, frontend, backend, testing,
  AI agents, DevOps, database
- **Workflow procedures** for features, bugfixes, and code review — your agent
  follows the same process a senior engineer would
- **Project templates** to bootstrap disciplined codebases
- **One-command installer** (`install.sh`) that drops rules + AGENTS.md into any
  project and any agent tool
- **License**: use it in unlimited personal and commercial projects

If the sample pack makes your agent noticeably better in one afternoon, the full
pack will change how you ship code.

---

**AgentForge** — original work, licensed for use in your own projects per the
included LICENSE. Questions? Open an issue.
