# Shared AI Working Agreement

## Repository Facts
- `towananika/towananika.github.io` is a public repository.
- GitHub Pages publishes directly from the repository root.
- Active sites under the root (including `remitech/`, `nacha/`, and `hibiki/`) are live and must keep their URLs and directory layout.
- Post management data (such as `remitech/owner/posts/`) is stored in Cloudflare Worker KV, not in this repository.

## Rules for All AI Tools
- Keep the existing directory structure and GitHub Pages source unchanged by default.
- Never commit drafts, KPI data, internal notes, or secrets to this public repository.
- Before proposing any change to the publishing root, folder layout, or full replacement of an existing file, state the concrete impact first (which live URLs or existing rules would stop working or be lost).
- Base code patches on the actual file contents (for example `remitech/plan/plan.js` or `remitech/posts-core.js`) and keep diffs minimal.
- For clipboard copy UI, use `navigator.clipboard.writeText()` with a `textarea` fallback and show explicit success/failure feedback.

## AIL
```
ail@0.4 doc:AGENTS.md asof:2026-12-14
claim: role = 全AI共通の前提の正本 (CLAUDE.md は @AGENTS.md で読む) | src: remitech 2026-12-14 | conf: high
claim: pages.source = repo root; site/ だけの公開に変えない | src: PR 1194 | conf: high
claim: public repo → 下書き・KPI実数・秘密を入れない | src: memory 保存方針 | conf: high
```
