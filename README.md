# Agent control

**Infinity Rift**  ·  A supervisor and its team of agents

[Interactive demo](https://portfolio.infinityrift.com/projects/multi-agent-operations) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/multi-agent-operations#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Task routing at the default setting](docs/preview.png)

Raise the limit from $25 to $50. Watch the $30 software renewal clear while the $640 invoice stays on hold.

## Try a decision

Set **Agents may spend without asking up to** to **$0**, then **$500**. Follow **A-133** in the results.

| Setting | Decision | Reason |
|---|---|---|
| $0 | Finance agent prepared $30 | Over the $0 limit, so a person approves |
| $500 | Finance agent paid $30 | Within the $500 limit |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
