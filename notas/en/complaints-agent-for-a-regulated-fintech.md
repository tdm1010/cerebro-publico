---
id: complaints-agent-for-a-regulated-fintech
tipo: proyecto
titulo: Complaints Agent for a Regulated Fintech
resumen: A design: security came first
claves: complaints, quejas, requests, solicitudes, tickets, support, soporte, customer, service, fintech, regulated, regulada, personal, data, datos, personales, guardrails, human, escalate, escalar
origen: pagina
---

# Complaints Agent for a Regulated Fintech

## What it is
A regulated fintech answered complaints and requests by hand. I designed an agent that removes personal data before the AI sees it and passes to a person whatever it isn’t sure about. It is a design: it wasn’t built. Dates: 2026.

## Project facts
- **Market**: Financial services
- **Company**: A regulated fintech that serves people and businesses
- **Stage**: Design and proposal, not built
- **My role**: I designed the architecture, the security, the plan and the proposal
- **Size**: A few hundred tickets a month, and a plan of 21 milestones and 182 tasks
- **Who it helps**: Any regulated business that wants AI to answer customers without exposing their data

## The challenge
Complaints from people and from companies arrived mixed, with different rules. A chatbot without controls wasn’t an option.

## What I did
- I designed the architecture, the security, the plan and the proposal.
- I removed the personal data before the model: what doesn’t get in can’t leak.
- I calculated confidence in code, so the model doesn’t decide whether to believe itself.
- I added a switch that sends everything to people if something goes wrong, and a spending limit.

## Architecture, step by step
It is a design: it was not built.
1. **Secure entry**
   - A new ticket (Help desk): Complaints and requests from people and companies, all mixed together. Next: Checks who is calling.
   - Checks who is calling (WAF + API Gateway): It verifies the signature and rejects old messages. Next: Hides personal data.
2. **Before the AI**
   - Hides personal data (Amazon Comprehend): Card, ID and phone number are replaced with a mark. What doesn’t go in can’t leak. Next: Queue.
   - Queue (Amazon SQS): If something fails, the ticket isn’t lost. Next: Classifies and answers.
3. **Agent**
   - Classifies and answers (Strands + AgentCore): Four tools: classify, search, answer and escalate. Next: Searches the official answers, Code decides.
   - Searches the official answers (Bedrock Knowledge Base): With a filter, so a person doesn’t get a rule for companies.
4. **How sure is it?**
   - Code decides (Confidence in code): The model doesn’t decide whether to believe itself. For companies, the bar is higher. Next: Answers, Passes it to a person.
5. **Two ways out**
   - Answers (Guardrails): The answer is reviewed once more before it goes out.
   - Passes it to a person: With a summary, so they don’t start from zero.

## Across the whole system
- A switch that turns the agent off in 30 seconds
- It stops if spending spikes
- A record that can’t be deleted (CloudTrail)
- Everything as code (Terraform)

## Why it is built this way
In a regulated company, security is designed first and with the security team at the table.

## What was decided and why
- **One agent with four tools**: The flow is short. Several agents would have been harder to audit.
- **Higher demands for companies**: There, a mistake costs more, so it passes to a person sooner.
- **Modules that can be removed**: The client adjusts the scope without breaking the base.

## Result
It reached a proposal, with a threat analysis and an incident manual. There are no results, because it wasn’t built.

## Numbers
- **75** reference tickets planned for every change
- **30+** threats reviewed in the design
- **12** kinds of incident in the guide
- **182** tasks in the work plan

## What I learned
In a regulated sector, security is designed first, with the client’s security team at the table.

## What it had to pass before launch
| Test | With what | What it had to meet |
|---|---|---|
| Reference set | 75 tickets with the right answer | 85 % correct category, zero data leaks |
| Every category | 100 made-up tickets | Cover people and businesses |
| End to end | 18 tickets | Some solved, some passed to a person |
| Attacks | 20 attempts to trick it | Block them all |
| Load | 500 tickets an hour for half an hour | Keep up without rejecting any |

## Going live a little at a time
| Stage | Tickets for the agent | To move on |
|---|---|---|
| First 24 hours | 10 % | Few errors, on time, no serious incidents |
| Next 24 hours | 50 % | The same conditions, with more volume |
| Full launch | 100 % | Formal launch notice, then shared watch |
| Next 72 hours | 100 % | Both teams on watch, checking every two hours |

## In more detail
- **Two tickets, two endings**: A person asks something that is in the official documents. The agent finds it, the code gives it high confidence and the reply goes out. A business sends an unusual claim. The search finds little, confidence drops and a person gets it, with the category and the reason already written.
- **Where the confidence comes from**: It mixes three signals: how good the document it found is, how clearly the ticket fits a category, and whether the reply makes sense with both. The third one weighs less than the other two. The weights were a starting point, to be tuned with real tickets.
- **The test that can stop a release**: The 75 reference tickets, 40 from people and 35 from businesses, would run on every change. Eight carried personal data on purpose. If the category score fell or a single piece of data got through, the change didn’t go out. Each result was saved with its prompt version.
- **How long each thing is kept**: The agent’s memory lasts 24 hours. The ticket, already without personal data, is deleted after 30 days. The audit log stays for seven years and can’t be erased. They are different on purpose: one is for answering, another for operating and the last one for explaining what happened.
- **What to do when something breaks**: The design came with more than 30 threats reviewed and a guide for 12 kinds of incident, half about infrastructure and half about data. Each of the nine alarms pointed to a page of that guide. An alarm that doesn’t say what to do only wakes people up.
- **What would change with more tickets**: With a few hundred tickets, the document search is about 70 % of the estimated cloud cost, and it costs the same if nobody writes. With ten times more tickets, the total would grow by less than half. At low volume, the search is the first thing to review.
- **What was left out**: This version only covered the help desk. WhatsApp, the app, long-term memory and recovery in another region stayed for later. The agent also had closed topics: it doesn’t give investment or legal advice, even if the customer insists.

## Tools
Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
