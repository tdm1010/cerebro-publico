---
id: lakehouse-analyst-agent
tipo: proyecto
titulo: Lakehouse Analyst Agent
resumen: Ask your company’s data anything
origen: pagina
---

# Lakehouse Analyst Agent

## What it is
You ask your company’s data in Teams or WhatsApp. The agent confirms who you are, writes the SQL and explains the result, with only what your role lets you see. It already works with sample data. Dates: 2026.

## The challenge
Business teams wait days for a report just to answer one question. And when a chat is connected to the company’s data, a new problem shows up: who can see what?

## What I did
- I designed and coded all of it: the agent, the channels, the permissions and the infrastructure.
- I separated the agent from the channels. Each channel has an adapter that translates its messages, so WhatsApp came in without touching the agent.
- I put the permissions in the data, by company, by table and by column. If a question needs something you can’t see, the agent says so before writing the query.
- I solved identity for each case: in Teams you use your work account, and in WhatsApp only registered numbers can ask.
- I gave each channel its own format. In Teams you sort a table and turn its pages without calling the AI again.
- I made it remember the conversation, and work in the background so a long query doesn’t get cut off.

## Architecture, step by step
1. **Channels**
   - Question in Teams (Azure Bot Service): Each channel has its own adapter. If one fails, the other keeps working. Next: Company sign-in.
   - Or in WhatsApp (SNS + SQS): Only registered numbers get in. If something fails, the message waits in a queue. Next: Company sign-in.
2. **Who you are**
   - Company sign-in (Entra ID + Cognito): You sign in once with your work account. AWS, not the agent, decides your company and your role. Next: Credentials that expire.
   - Credentials that expire (AWS STS): The agent has no access to the data with its own identity. It uses yours, for a while. Next: Understands and writes SQL.
3. **Agent**
   - Understands and writes SQL (Strands + AgentCore): It has four tools: list companies, list tables, describe a table and query. It knows how the tables join. Next: Remembers and pages, Which tables and columns.
   - Remembers and pages (DynamoDB): It keeps the last seven turns. Sorting or seeing more rows doesn’t call the model again.
4. **Permissions**
   - Which tables and columns (Lake Formation): Permissions go by labels. Three rules do the work of more than 18. Next: Runs the query.
5. **Data**
   - Runs the query (Amazon Athena): There is no server to keep on: you pay per query. Next: The company’s tables.
   - The company’s tables (Iceberg + S3): 18 tables with sample data from three industries.

## Across the whole system
- AWS and Azure as code (Terraform)
- 30 questions compared with the correct SQL
- Secrets kept encrypted (SSM)

## Why it is built this way
The permissions are in the data and not in the prompt. If the AI makes a mistake or someone tries to trick it, AWS still says no.

## What was decided and why
- **One adapter per channel**: The agent never knows whether it is being spoken to from Teams or WhatsApp. Adding a channel doesn’t touch it.
- **Permissions by labels**: Three rules replace more than 18, and a new table only needs its label.
- **One database per company**: It is easier to understand and audit than a shared table with a filter.
- **Buttons that don’t call the AI**: Sorting or changing page uses what was already queried. It costs almost nothing.

## What went wrong and how it was solved
- **The permissions weren’t being applied**: The service comes with an inherited permission that lets everyone through. It was removed from every database and table, and then tested case by case.
- **The AI made up calls to its tools**: They were declared in a way the framework didn’t recognize. The declaration was corrected.
- **Slow queries**: We gave it the valid ways of joining the tables, so it doesn’t have to guess them.

## Components
- **Channel adapters**: One for Teams and one for WhatsApp. They receive, translate and answer.
- **Amazon Bedrock AgentCore**: Runs the agent, which turns the question into SQL and explains the result.
- **Microsoft Entra ID + Amazon Cognito**: Confirm who is asking and what role they have.
- **AWS Lake Formation**: Decides which tables and columns each role can see.
- **Amazon S3 + Apache Iceberg + Athena**: S3 stores the data in Iceberg tables and Athena runs the query, with no server to look after.
- **Amazon DynamoDB**: Remembers the conversation and the last table.
- **Terraform**: Installs everything again in another company’s account, on AWS and Azure.

## Result
It works end to end in Teams and WhatsApp, with sample data from three kinds of company: retail, pharmacy and clinic. It is made to be installed in each company’s own account.

## What I learned
Permissions belong in the data, not in the instructions you give the AI.

## In more detail
- **Long answers**: the cloud entry point cuts off at 29 seconds and a query can take longer. So the channel says it is working on it, the agent keeps going in the background, and the answer arrives when it is ready.
- **One agent, many channels**: the agent never knows whether you write from Teams or WhatsApp. WhatsApp came later and nothing changed in the agent.
- **Damaged credentials**: a credential can be valid and damaged at the same time. The system tells both cases apart and recovers on its own.
- **How it got better**: with a fixed list of questions. In the first round it got a little over half right; each miss on the list said what to fix.
- **How the agent is put together**: with Strands Agents, on Bedrock AgentCore, with Claude as the model.
- **What I would do differently**: record usage and cost from day one.

## Tools
Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
- [[demo-lakehouse-analyst|Lakehouse Analyst demo]]
