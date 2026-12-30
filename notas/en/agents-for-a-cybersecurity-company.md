---
id: agents-for-a-cybersecurity-company
tipo: proyecto
titulo: Agents for a Cybersecurity Company
resumen: Many clients, without mixing their data
claves: cybersecurity, ciberseguridad, security, alerts, alertas, compliance, cumplimiento, tenant, multicliente, isolation, score, puntaje
origen: pagina
---

# Agents for a Cybersecurity Company

## What it is
A cybersecurity company wanted to explain alerts, scores and compliance to many clients, without mixing their data. I led the design, a demo with sample data and the handover to its team. Dates: 2025.

## Project facts
- **Market**: Cybersecurity
- **Company**: A managed security company that watches over many customers
- **Type of work**: Design and demonstration, delivered
- **My role**: I led the project: architecture and guidance for the client’s team
- **Size**: Three specialists designed, one working in the demonstration, on two infrastructure modules
- **Who it helps**: Any company that gives its customers a score nobody knows how to read

## The challenge
The same alert has to be explained in one way to management and in another to a technician, and no client can see anything from another.

## What I did
- I led the project: architecture and guidance for the client’s team.
- We designed three specialists: alerts, score and compliance. The one for the score worked in the demo.
- We put permissions and tone as settings, outside the prompt.
- We left reusable infrastructure modules, so they could continue on their own.

## Architecture, step by step
1. **Who asks**
   - Each client company: They ask about their alerts, their score or their compliance. Next: Which company it is.
2. **Before the AI**
   - Which company it is (AWS Lambda): It is decided here, in code. The model doesn’t choose which data it opens. Next: How to talk to it.
   - How to talk to it (Language and level): Management and technicians need different answers. It is a setting, not text in the prompt. Next: Alerts, Score, Compliance.
3. **A specialist**
   - Alerts (Strands): It explains what happened and how serious it is. Next: Only that company’s data.
   - Score (Strands): It explains why it went up or down. Next: Only that company’s data.
   - Compliance (Strands): It explains what is missing. Next: The guides.
4. **What it consults**
   - Only that company’s data (Separate per client): They arrive already filtered.
   - The guides (RAG): To explain with the correct source.

## Across the whole system
- Runs with no servers of its own (Bedrock AgentCore)
- Reusable modules, so their team could continue (Terraform)

## Why it is built this way
With many clients in the same system, the serious mistake is mixing them. That is why the identity is resolved before the AI.

## What was decided and why
- **Specialists instead of one that does everything**: Each one is tested and improved separately.
- **Permissions and tone outside the prompt**: They change without touching the agent.

## Result
The design, the demo and the manual were delivered and accepted. In the demo, with sample data, the agent explained what the risk score means and what to do first.

## Numbers
- **1–100** the risk score the agent explains
- **3 → 1** specialists designed, and working in the demonstration
- **3** weeks in the original plan

## What I learned
Which data can be seen is decided before the AI, never by the AI.

## What the delivery included
| Part | State at delivery | Detail |
|---|---|---|
| Score specialist | Working | Explained the score with sample data |
| Infrastructure as code | Delivered | Two modules, with a manual |
| Customer data | Simulated | A stand-in service answered with examples |
| Alerts and compliance specialists | Designed | Would be added on the same base |
| Search in the guides | Designed | Part of the architecture |

## One score, two readers
| What they need | Management | Technical team |
|---|---|---|
| The question | How worried should I be? | What do I fix first? |
| The answer | What it means for the business | Which findings lower the score |
| The advice | Priorities and why | Steps, in order |
| The data underneath | The same | The same |

## In more detail
- **It started with a number**: Customers got a risk score from 1 to 100 and didn’t know what to do with it. A number without an explanation creates calls, not action. The first specialist had one job: say what the score means, what is behind it and what to do first.
- **The design got simpler along the way**: As the work moved forward, the team chose one shared cloud environment, with each customer separated in the application and in the database. Tools that several specialists needed, such as search and reports, went into a common block. That way the main agent isn’t loaded with everything.
- **Three steps to put it in the cloud**: First, the base: a place to store the program and its permissions. Then the program is packaged and uploaded. Only at the end is the agent registered. A switch keeps that last step off until the package exists, because registering an agent without a program fails.
- **How to add another specialist**: The manual explains it: copy the folder of the first one, change its tools and settings, write its instructions and register it with the coordinator. The infrastructure doesn’t change. That was the point of the handover, that the client’s team could grow it without calling us.
- **The answer appears as it is written**: The person doesn’t wait in front of an empty screen. The text arrives in pieces, and when the agent goes to look something up, it says so. It is a small detail, but in a long answer it makes the difference between waiting and thinking it broke.
- **The limits were written first**: The project was planned in three weeks, so the limits were written before starting: no training with live data, no moving existing systems and no connection to the sales system. Since the real data could take time, the plan allowed sample data, agreed with the client. That way nothing held up the work.

## Tools
Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
