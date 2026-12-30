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

## What I learned
“Blocked” isn’t the same as “failed”. Mixing them up blames the app for something it didn’t do.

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
