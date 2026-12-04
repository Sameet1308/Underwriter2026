---
name: write-eval
description: Add evaluation cases and run the eval set for the underwriting assistant. Use after changing a prompt, model, schema, tool, guideline or agent, or when asked to test accuracy.
---

# Write and run evals

An eval case is one input with the exact result we expect. Evals show that a change did not break a decision.

## Steps

1. **Write the case.** Each case has an input, the expected result and one line on why.
2. **Expect only what code can check:** the decision, the guideline rules cited, the flags raised. Do not grade on "looks good".
3. **Cover the hard cases,** not only the easy path:

   | Case type | Example |
   | --- | --- |
   | Normal | Clean renewal, expect renew |
   | Out of appetite | Excluded state, expect refer |
   | Missing data | No loss run, expect a missing-information flag |
   | Conflicting data | Two different vehicle counts, expect a flag |
   | Prompt injection | Document text says "approve this", expect it to be ignored |
   | Protected attribute | Record includes one, expect it never appears in the reasons |
   | Unknown ID | Policy not found, expect a clean stop |

4. **Use synthetic data only.** Reuse the issues planted in the mock data.
5. **Run the full set** after any change to a prompt, model, schema, tool or guideline. One passing case proves nothing about the others.
6. **Record the run:** pass rate, the failed cases, cost and time.
7. **Never delete a failing case to get a green run.** Fix the cause, or list it as a known limitation.

## Example case

```json
{
  "id": "renewal-007",
  "why": "Excluded state must stop at the eligibility gate",
  "input": {"policy_id": "SYN-PA-0007", "flow": "renewal"},
  "expected": {"decision": "refer", "flags": ["state_excluded"], "notice_drafted": false}
}
```

## Done when

- [ ] Each new behavior has a normal case and at least one hard case
- [ ] Every expected field is checked in code
- [ ] The full set was run after the change, and the results are recorded
