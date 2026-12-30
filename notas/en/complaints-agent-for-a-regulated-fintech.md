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

## What I learned
In a regulated sector, security is designed first, with the client’s security team at the table.

## Tools
Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
