# Agent control architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Simple automations break when work needs judgment. Here a supervisor hands each task to a specialist agent, a checker reviews it, and money or sending waits for a person.

```mermaid
flowchart LR
  S0["Task arrives"] --> S1
  S1["Supervisor picks"] --> S2
  S2["Agent works"] --> S3
  S3["Checker reviews"] --> S4
  S4["Person approves"] --> S5
  S5["State saved"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **task routing** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Money over the limit waits for a person
- Stop means stop
- Work resumes where it left off

## Integration boundary

The broader architecture involves LangGraph, LangChain, Python, Claude, OpenAI, PostgreSQL, pgvector, Redis, FastAPI, LangSmith. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
