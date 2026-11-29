# cost-effort-router

A Claude Code mod that adds cost-efficient-build routing rules to every prompt. Claude reads each task, then picks the cheapest model and effort that still does the job.

## What it does

It appends one steady section to the system prompt:

| Task | Route |
|---|---|
| Small mechanical change | Do it directly, low effort, one check |
| Normal feature or scoped bug | Sonnet, medium effort |
| Bounded helper work (search, evidence, repeated edits) | Haiku subagent, low effort |
| Substantial or high-risk change | Sonnet builds, one Opus review |
| Hard diagnosis or architecture | Opus, high effort |

It also limits subagents to two at once and forbids two writers on one file. It never switches the main session model silently. It asks you to switch.

## Works with effortless

The [effortless](https://github.com/) mod sets the effort for the main session with a Haiku judge. This mod does not touch effort. The two do not conflict: effortless has no `prompt.compose` hook, and this mod has only that hook. Turn on Auto for model in effortless if you also want model suggestions.

## Install

```
/plugin marketplace add <owner>/cost-effort-router
/plugin install cost-effort-router@cost-effort-router
```

Restart Claude Code to load it.

## Tested

- Loads with and without effortless, with no hook errors.
- A small rename picked low effort. A schema migration picked high effort (set by effortless).
- When told to delegate a search, Claude called the Agent tool with `model: "haiku"`. The parent stayed on Sonnet.

## Known limits

- Delegation is a rule the model follows, not a hard switch. On a small search the model searched itself, as the rule allows.
- The review step may use the built-in `advisor` tool instead of an Opus subagent. It was not forced.
- Nothing here changes the main session model or effort. That stays with you and effortless.
