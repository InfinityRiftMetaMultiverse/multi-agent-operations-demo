# A supervisor and its team of agents

Simple automations break when work needs judgment. Here a supervisor hands each task to a specialist agent, a checker reviews it, and money or sending waits for a person.

**What it changes:** Work that crosses departments moves without constant handoffs.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-agent-operations)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Task arrives"] --> S1
  S1["Supervisor picks"] --> S2
  S2["Agent works"] --> S3
  S3["Checker reviews"] --> S4
  S4["Person approves"] --> S5
  S5["State saved"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Agents may spend without asking up to" set to $50:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| A-131 | Research three suppliers for copper pipe | Done | Research agent finished, sources checked | The checker found a source for each claim |
| A-132 | Pay invoice 771 | Needs a person | Finance agent prepared $640 | Over the $50 limit, so a person approves |
| A-133 | Pay software renewal | Done | Finance agent paid $30 | Within the $50 limit |
| A-134 | Follow up with a lead who replied "stop" | Stopped | Sales agent stopped | The person opted out, so nothing is sent |
| A-135 | Research a supplier; machine restarted at step 3 | Done | Research agent resumed at step 3 | Saved state means steps 1 and 2 did not run twice |

Move the slider on the page and the results change.

## Rules it never breaks

- Money over the limit waits for a person
- Stop means stop
- Work resumes where it left off

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use LangGraph, LangChain, Python, Claude, OpenAI, PostgreSQL, pgvector, Redis, FastAPI, LangSmith. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
