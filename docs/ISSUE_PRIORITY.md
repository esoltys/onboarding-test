# Issue Priority & Status

Priority (P1-P4) and Status (Todo/In Progress/Done/Parked) are fields on the "onboarding-test" GitHub Project
(`gh project` number `9`, owner `esoltys`), never labels.

## Add an issue

```bash
gh project item-add 9 --owner esoltys --url <issue-url> --format json --jq .id
```

Capture the printed item id for `item-edit`.

## Read

`gh project item-list 9 --owner esoltys --format json --query "<filter>"` (returns 30 items unless
`--limit` is set; filter on GitHub's side rather than fetching everything).

## Set a value

```bash
gh project item-edit --project-id PVT_kwHOAAE3ZM4BxAyo --id <item-id> --field-id <field-id> --single-select-option-id <option-id>
```

**Priority** field id `PVTSSF_lAHOAAE3ZM4BxAyozhu6xWo`: P1 `a85de703`, P2 `7718c070`, P3 `a38bdd82`, P4 `12d28309`
**Status** field id `PVTSSF_lAHOAAE3ZM4BxAyozhu6xVA`: Todo `f7364f1c`, In Progress `f03a5a88`, Done `6b335d34`, Parked `8ba67383`

## Priority scheme

Every bug and feature gets a Priority when created; don't default to P2 or P3.

- Bugs: **P1** critical, no workaround. **P2** severe, workaround exists. **P3** limited impact, one
  function. **P4** inconvenience or cosmetic.
- Features: **P1** foundational work others depend on. **P2** expected or often-used. **P3** power-user.
  **P4** speculative or large, revisit later.
- Epics take the Priority of their highest-priority sub-issue. Epic Status goes In Progress when any
  sub-issue starts and Done when the last sub-issue closes.
