---
id: lost-order-alerts
tipo: proyecto
titulo: Lost Order Alerts
resumen: A design: it warns before the customer calls
claves: orders, pedidos, lost, perdidos, food, alimentos, erp, teams, alerts, avisos, sales, ventas, vendedores, cdc
origen: pagina
---

# Lost Order Alerts

## What it is
In a food company, some orders got lost between the sales app and the management system, and nobody found out in time. I designed the architecture of a solution to detect them and warn in Teams. Dates: 2026.

## Project facts
- **Market**: Food
- **Company**: A food company that sells through field salespeople
- **Type of work**: Architecture design and proposal
- **My role**: Technical lead: I designed the architecture, the plan and the costs
- **Size**: Thousands of orders a day and hundreds of salespeople, watched every 15 minutes
- **Who it helps**: Any business where an order is born in one system and fulfilled in another

## The challenge
Some orders didn’t arrive and others got blocked. They were discovered in manual reviews, when the customer was already waiting.

## What I did
- I designed the architecture, the plan and the costs, as technical lead.
- I put detection first and left the chat as support.
- I chose simple rules instead of machine learning: the problem is clear and has to be explainable.
- I wrote what the agent does answer and what it doesn’t.

## Architecture, step by step
It is an architecture design.
1. **Two systems**
   - The sales app (Its database): Where the order is born. Next: Copies what changed.
   - The ERP (Management system): Where it should arrive. Sometimes it doesn’t, or it gets blocked. Next: Copies what changed.
2. **Only the changes**
   - Copies what changed (AWS DMS): It reads the change log, without loading the production systems. Next: The complete order.
   - The complete order (Iceberg + Athena): It joins what the app says with what the ERP says. Next: Reviews every 15 minutes, Helps to investigate.
3. **It warns by itself**
   - Reviews every 15 minutes (EventBridge + Lambda): Fixed rules: it didn’t arrive in 20 minutes, or it is blocked. It doesn’t repeat alerts. Next: Alert in the team’s chat.
   - Helps to investigate (Bedrock + MCP): It uses fixed queries. The model doesn’t write SQL. Next: Alert in the team’s chat.
4. **Where they already are**
   - Alert in the team’s chat (Microsoft Teams): If there is nothing to warn about, silence. Each salesperson sees only their own.

## Across the whole system
- An alarm if the copy stops: silence would look like “all good”
- AWS and Azure as code (Terraform)

## Why it is built this way
Alerts first and the chat later. If you have to ask, the order is already lost.

## What was decided and why
- **Rules and not machine learning**: If it can be explained with a rule, it is safer.
- **Read the changes, without touching the systems**: So as not to slow down the ones that sell.
- **Watch the watcher**: The most important alarm is the one that says the copy stopped.

## What could fail and how the design handles it
- **The first design revolved around the chat**: In the third version I turned it around: first the alert.

## Result
A complete architecture, with its plan and its costs. It is designed to check every 15 minutes what was checked by hand twice a day.

## Numbers
- **15 min** between checks, by design
- **5** types of alert
- **100 %** of what the manual check finds, as a goal
- **≤ 8 s** to answer 90 % of the questions, as a goal

## What I learned
The value is usually in the alert, not in the chat.

## The five alerts and who gets them
| Alert | What happened | Who acts |
|---|---|---|
| Never arrived | Over 20 minutes and still not in the ERP | Internal support team |
| Held by credit | The customer’s credit stops the order | Credit |
| Held by stock | There isn’t enough product to fill it | Demand planning |
| Held by a sales rule | It breaks a commercial condition | Sales |
| Held by logistics | It can’t be scheduled for delivery | Logistics |

## What the assistant answers and what it doesn’t
| Question | Answers it? | Why |
|---|---|---|
| What happened to this order? | Yes | It sees the order in both systems |
| What does this block code mean? | Yes | It has the catalog and the area to call |
| Which of my orders today are missing? | Yes | The query filters by salesperson |
| What was the exact technical error? | No | That lives in logs it doesn’t read |
| When does the truck arrive? | No | It isn’t connected to transport or the warehouse |
| How are sales trending? | No | That is analysis, a different project |

## In more detail
- **A lost order, step by step**: A salesperson takes an order and it never reaches the ERP. Once it is 20 minutes old, the next check catches it and marks it as new. The team gets a message, asks the assistant about that order, and moves the alert to investigating, escalated and then resolved.
- **Before: two checks a day**: One person compared both systems by hand twice a day, about 8 minutes each time. The work was short. The wait was the problem: an order that failed right after a check stayed hidden until the next one. The design checked every 15 minutes, around 96 times a day.
- **What the message says**: Each message carries the total, the count by type of problem, the first ten orders affected and a link to ask about them. The list stops at ten on purpose, so it can be read at a glance. The rest stays in a table that can be audited later.
- **How it is tested, in the plan**: First, four made-up scenarios: three should warn and the healthy order should stay quiet. Then, 100 random orders compared between the source and the copy. After that, three days in parallel with the manual check and two weeks with 10 to 15 people. It is the test plan of the design.
- **The riskiest part went first**: Reading only the changes depends on permissions, on the database edition and on a maintenance window. If any of those is missing, everything else waits. That is why the plan started with a single pilot table, before building the alerts or the assistant.
- **A tool that promised too much**: One of the four tools was going to explain why an order didn’t arrive. But it only sees the state of the order, not the internal logs of the integration. I renamed it to inspect the order, so nobody would expect a root cause it can’t give.
- **What is up to a person**: The assistant warns and explains. Resending an order, changing data or escalating a case is up to a person. To grow to the whole company, the design already notes what comes next: company sign-in, more than one availability zone and access to the integration logs.

## Tools
AWS DMS · Apache Iceberg · Amazon Athena · AWS Lambda · Amazon Bedrock · MCP · Microsoft Teams · Terraform

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
