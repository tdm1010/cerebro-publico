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
In a food company, some orders got lost between the sales app and the management system, and nobody found out in time. I designed the solution that detects them and warns in Teams. It is a design: it wasn’t built. Dates: 2026.

## The challenge
Some orders didn’t arrive and others got blocked. They were discovered in manual reviews, when the customer was already waiting.

## What I did
- I designed the architecture, the plan and the costs, as technical lead.
- I put detection first and left the chat as support.
- I chose simple rules instead of machine learning: the problem is clear and has to be explainable.
- I wrote what the agent does answer and what it doesn’t.

## Architecture, step by step
It is a design: it was not built.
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
It reached a proposal, with a two-day workshop planned to try it. There are no results, because it wasn’t built.

## What I learned
The value is usually in the alert, not in the chat.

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
