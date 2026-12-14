---
paths:
  - "**/*.html"
  - "**/*.css"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.tsx"
---

# Frontend & Posting Manager Rules

- Clipboard actions must use `navigator.clipboard.writeText()` with a fallback textarea path for non-HTTPS or restricted webview contexts, and surface clear copy-success/failure feedback.
- Verify UI fixes on the changed component/file only; avoid bundling unrelated refactors in the same diff.
