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
1. Where you ask: Teams (Azure); WhatsApp
2. Each channel has its own translator (AWS Lambda)
3. It confirms who you are (Entra ID + Cognito)
4. The agent turns the question into SQL (Bedrock AgentCore)
5. What your role lets you see (Lake Formation)
6. The query runs on the data (Athena + Iceberg)
7. The result, in the format of each channel

## Why it is built this way
The agent doesn’t know which channel you ask from, and it can’t show what your role doesn’t allow, because permissions live in the data.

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
- [[demo-lakehouse-analyst|Lakehouse Analyst demo]]
