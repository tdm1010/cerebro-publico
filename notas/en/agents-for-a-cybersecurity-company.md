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

## The challenge
The same alert has to be explained in one way to management and in another to a technician, and no client can see anything from another.

## What I did
- I led the project: architecture and guidance for the client’s team.
- We separated the work among specialists: alerts, score and compliance.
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
The design, the demo and the manual were delivered and accepted. The demo used sample data: it isn’t a system in production.

## What I learned
Which data can be seen is decided before the AI, never by the AI.

## Tools
Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
