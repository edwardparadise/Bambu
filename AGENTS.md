# BAMBU Interiors website repository instructions

These instructions apply to Work, Codex, human contributors and handovers between environments. Use the [development register](docs/development-register.md) for the current website checkpoint and the [README quality gate](README.md#quality-gate-before-release) for validation. This is a public repository. Record publishable status here and keep any sensitive decision and evidence in the authorised private BAMBU development register.

## Start or resume work

1. Fetch the remote branch heads. Read the development register for this workstream and inspect open pull requests or recorded in-progress branches before editing. Compare the recorded commit with the current branch head and review newer commits to reconcile any difference. Keep any local changes intact.
2. Resume at the latest verified checkpoint **for the task and environment**. Capture the exact base SHA. A GitHub head, a locally tested release and a deployed release each require their own evidence. If a checkpoint is missing or stale, reconstruct it from repository history, diffs, available test evidence and observed environment state, then record it before resuming edits.
3. Give each active workstream one owner and record the scope, branch and owner or session in a draft PR, issue or the register before editing. Use separate branches and worktrees or isolated checkouts. Agree ownership before anyone changes overlapping files or behaviour. Use one integration owner for shared interfaces, review intervening commits and run the affected checks before integration.

## Record milestones and handovers

Update the development register in Git after each meaningful delivery, decision, test or deployment milestone and at any material blocker. Record consequential business and technical decisions when they are made, with the decision, rationale, owner or approval, and current status. Link supporting evidence in its approved location. Keep credentials, private client information and private commercial terms in authorised company systems.

Checkpoint early during long sessions and before context rollover, usage exhaustion or transfer to another agent or environment. Commit and push the scoped work and the register entry to the shared remote branch or draft PR. Leave work in progress on its isolated branch and identify any incomplete or failing work. Re-open the entry and verify that the recorded commits and evidence are reachable from the receiving environment. If you cannot publish, preserve the work locally and identify the publication blocker. The receiving session verifies or recovers the checkpoint before modifying that workstream. Use the repository links and full SHAs in the conversation handoff.

Each entry should record:

- Date, workstream, owner, status and branch or PR.
- Base SHA and full implementation SHA or range. Git history supplies the SHA for a commit containing the entry itself.
- Completed work, decisions and supporting evidence.
- Test commands or CI links, results, target environment and any checks still pending.
- If relevant, the verified deployment SHA and environment, smoke-test results and rollback reference.
- Outstanding requirements, blockers, next concrete action and who owns it.
