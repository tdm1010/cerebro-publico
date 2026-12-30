---
id: app-testing-agent
tipo: proyecto
titulo: App Testing Agent
resumen: It uses the app like a person would
claves: test, testing, tester, qa, probar, pruebas, prueba, navegador, browser, payments, pagos, app, automatic, automatico, criterios, criteria, screenshots
origen: pagina
---

# App Testing Agent

## What it is
A payments fintech tested each change to its app by hand. I led a proof of concept of an agent that reads what should work, uses the app in a real browser and leaves evidence of each step. Dates: 2026.

## Project facts
- **Market**: Digital payments
- **Company**: A payments fintech with its own app
- **Stage**: Proof of concept, delivered and accepted
- **My role**: I led the project; a developer on the team wrote the code
- **Size**: 8 kinds of checks, 4 possible results and a report with 8 sections
- **Who it helps**: Any team that repeats the same checks by hand before each release

## The challenge
Before publishing a change, someone reviewed the app one criterion at a time, by hand, and had to repeat it every time.

## What I did
- I led the project. A developer on the team wrote the code.
- We gave the agent a fixed format: what is being tested, when it passes and how to get there.
- We separated chatting from testing, so it doesn’t open the browser without a reason.
- We made it save screenshots and a record of each step.

## Architecture, step by step
1. **What must work**
   - The acceptance criteria (A fixed format): With a fixed format, the test can be repeated the same way. Next: Turns them into scenarios.
2. **Agent**
   - Turns them into scenarios (Strands): Priority, previous conditions, steps and when it counts as blocked. Next: Reasons each step.
   - Reasons each step (Claude + Bedrock): It decides what to do on the screen it is seeing. Next: A real browser.
3. **Uses the app**
   - A real browser (Nova Act + Playwright): It clicks and types like a person. Only one sign-in attempt, so as not to lock accounts. Next: Keeps each step.
4. **Evidence**
   - Keeps each step (Screenshots and record): If someone doubts the result, they can see what happened. Next: Four possible results.
   - Four possible results (Report): Passed, failed, blocked or not run. Blocked isn’t the same as failed.

## Across the whole system
- It never shows or makes up passwords
- Minimum permissions (IAM)

## Why it is built this way
An agent can say “passed” by mistake. That is why it doesn’t only give a result: it also leaves the evidence.

## What was decided and why
- **A fixed format instead of free text**: The same test can be repeated tomorrow and compared.
- **A single sign-in attempt**: So as not to lock a real account by insisting.
- **One adjustment at a time**: If two are changed together, you don’t know which one helped.

## Result
The proof of concept was delivered and accepted. It runs on the tester’s computer. We didn’t measure how often it approves by mistake, so a person still has the last word.

## Numbers
- **8** kinds of checks
- **3** repeats in a row to flag a loop
- **120 s** default limit per run

## What I learned
“Blocked” isn’t the same as “failed”. Mixing them up blames the app for something it didn’t do.

## When each result is used
| Result | When | What to do next |
|---|---|---|
| Passed | There is enough evidence that it works | A person looks at the evidence and decides |
| Failed | The app did something other than expected | The development team reviews it |
| Blocked | No access, no permission, missing data or app down | Fix the obstacle and test again |
| Not run | That check never started | Run it before drawing conclusions |

## What the agent needs before testing
| Part | What it says | Required? |
|---|---|---|
| Title | What is being tested, in one line | Yes |
| Description | What the change is for | Yes |
| Acceptance criteria | Each one with its expected result | Yes |
| Developer guide | Which path to follow in the app | Yes |
| Extra context | Anything else worth knowing | No |

## In more detail
- **One test, start to finish**: The agent always follows the same six steps: check what it needs, sign in, get to the screen, do the main action, verify the result and save the evidence. If the request is missing a required part, it returns the list of errors and doesn’t open the browser.
- **What it does when it gets stuck**: An agent can click the same button forever. This one notices when the same action or the same image shows up three times in a row and flags it as a loop. Each run also has a default limit of 120 seconds.
- **What is kept as evidence**: Screenshots before, after and when something goes wrong, the browser trace, the log and the exact instruction the agent received. An index links each criterion to its own evidence, so nobody has to dig through loose images to check one result.
- **It checks more than what was written**: It works with written scenarios and with others that are only implied, such as a wrong value or a user without permission. It sorts them by priority and into eight kinds, including visual, navigation, permissions, data and things that used to work.
- **How the instructions were improved**: The instructions are split into five parts: behavior, checks, request format, sign-in and report. If the report is bad, only that part is touched. Each change starts with a guess about what will improve and is compared with and without the fixed format.
- **What was left out**: A shared version, where several testers use the same agent from one place, was proposed for a second phase and not built. The agent was also told never to do anything destructive in the app, so those cases still belong to a person.

## Tools
Strands Agents · Amazon Bedrock · Amazon Nova Act · Playwright

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
