# Agent control

**Infinity Rift**  ·  A supervisor and its team of agents

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-agent-operations) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-agent-operations#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Task routing at the default setting](docs/preview.png)

Raise the approval limit and trace what happens to invoice 771.

## Try a decision

Set **Agents may spend without asking up to** to **$0**, then **$500**. Follow **A-133** in the results.

| Setting | Decision | Reason |
|---|---|---|
| $0 | Finance agent prepared $30 | Over the $0 limit, so a person approves |
| $500 | Finance agent paid $30 | Within the $500 limit |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. This example isolates a workflow pattern from private work. The public scenario and records are illustrative. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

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

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
