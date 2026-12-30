---
id: agent-for-soil-diagnosis
tipo: proyecto
titulo: Agent for Soil Diagnosis
resumen: Technical documents and field data, in one answer
claves: agriculture, agricola, campo, soil, suelo, suelos, crops, cultivos, agtech, agro, mongodb, pgvector, farm
origen: pagina
---

# Agent for Soil Diagnosis

## What it is
An agricultural technology company wanted AI answers based on its own documents and data. I led a proof of concept of an agent that chooses where to look: in the documents or in the field data. Dates: 2025.

## The challenge
The knowledge was in documents, and the measurements were in a database. A generic chat didn’t know either one.

## What I did
- I led the project.
- We separated two tools: one for documents and one for data.
- We compared two ways of searching by meaning, in cost and performance.
- We compared the answers with and without the company’s documents.

## Architecture, step by step
1. **The question**
   - The company’s app: It sends the question and receives the answer. Next: Decides where to look.
2. **Agent**
   - Decides where to look (Strands + AgentCore): It chooses between two tools: documents or data. Next: Reasons and writes, Technical documents, Data from the field, History.
   - Reasons and writes (Amazon Bedrock): With no fine-tuning: good context was enough for this stage.
3. **Two tools**
   - Technical documents (Aurora + pgvector): We compared it with a separate search engine, in cost and performance.
   - Data from the field (MongoDB): The database the company already had.
   - History (DynamoDB): Outside the agent, so it isn’t lost when it restarts.

## Across the whole system
- Secrets kept separately (Secrets Manager)
- Everything as code (CloudFormation)

## Why it is built this way
Documents and data are different questions. With two separate tools, you know where each answer came from.

## What was decided and why
- **The database they had, with vectors**: It was compared with a separate search engine, in cost and performance.
- **Without training a model of their own**: First you have to find out whether good context is enough.

## Result
The proof of concept was delivered and accepted, with a manual of how the agent should behave. The screen for users was out of scope.

## What I learned
Before adding another search engine, compare it with the database you already have.

## Tools
Strands Agents · Amazon Bedrock AgentCore · Aurora PostgreSQL · MongoDB · DynamoDB

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
