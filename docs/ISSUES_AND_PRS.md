# Creating Issues & Pull Requests

1. **Inspect templates** under `.github/ISSUE_TEMPLATE/` and `.github/PULL_REQUEST_TEMPLATE.md`.
   - Always use the Markdown templates (`bug_report.md`, `feature_request.md`, `epic.md`). Never the
     YAML forms (`*.yml`): those are public issue forms for outside users. Never apply a `user request` label.
2. **Analyse the code** to fill every section accurately.
3. **Format bodies** as single unwrapped lines per paragraph or bullet (GitHub renders single newlines
   as hard breaks). Write the body to a scratch file and pass `--body-file`.
4. **Milestone**: never a closed one. Default to the lowest open, unreleased milestone
   (`gh api repos/esoltys/onboarding-test/milestones -q '.[].title'`). Never attach a milestone to a PR.
5. **Create**: bugs `gh issue create --label bug ...`; features no label; epics titled `Epic: ...`,
   then `gh issue edit <epic> --add-sub-issue <id1>,<id2>`. Never list sub-issues in the epic body.
6. **Project**: add the issue to the board, set Status `Todo` and a Priority per
   [ISSUE_PRIORITY.md](ISSUE_PRIORITY.md). Never use `P1`-`P4` labels.
7. **No AI attribution** in issue or PR bodies, commits or comments.
