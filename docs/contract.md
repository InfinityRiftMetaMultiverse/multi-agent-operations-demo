# Agent control contract

[Overview](../README.md) · [Rules](../rules.js)

## Agents may spend without asking up to

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| $0 | $50 | $500 | 25 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "A-133",
  "in": "Pay software renewal",
  "m": 30
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "A-133",
  "result": "done",
  "out": "Finance agent paid $30",
  "why": "Within the $50 limit"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
