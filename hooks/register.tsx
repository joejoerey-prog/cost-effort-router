import type { Register } from 'claude-code'

// Steady text: the section is cached, so it must not vary per prompt.
export const POLICY = `Cost routing. Read each task before you pick a model and an effort. Pick the cheapest pair that still does the job.
- Small mechanical change (rename, typo, config value): do it directly, low effort, one objective check.
- Normal feature or well-scoped bug: Sonnet, medium effort. Inspect the diff and run the checks.
- Bounded helper work (file discovery, evidence collection, exact repeated edits) with a result you can check: delegate to a subagent with model "haiku", low effort. Skip it when the brief costs more than the work.
- Substantial or high-risk change (shared interface, schema, data flow, auth, payments, data loss, production infrastructure): Sonnet implements, then one focused Opus review.
- Hard diagnosis or architecture: Opus, high effort. After two failed attempts, raise effort or model before you retry.
- Never run two writers on the same file. Use at most two subagents at once.
- Never switch the main session model or effort silently. When the main session is on the wrong model, say so in one sentence and ask the user to switch. The effortless mod sets effort.
State the choice in one short line (model, effort, reason) before substantial work.`

export const register: Register = on => {
  on('prompt.compose', async ($, e, next) => {
    const r = await next(e)
    return { sections: [...r.sections, { id: 'cost-effort-router:policy', text: POLICY, scope: 'session' }] }
  })
}
