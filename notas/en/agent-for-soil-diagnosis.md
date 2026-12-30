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

## Project facts
- **Market**: Agricultural technology
- **Company**: An agricultural technology company that analyzes soil
- **Stage**: Proof of concept, delivered and accepted
- **My role**: I led the project
- **Size**: 2 search engines compared with the same 16 questions, and 41 test cases designed
- **Who it helps**: Any company that mixes manuals with its own measurements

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

## Numbers
- **16** questions asked to both search engines
- **41** test cases designed
- **7** kinds of failures found in the earlier chat
- **30** recent messages it keeps in mind

## What I learned
Before adding another search engine, compare it with the database you already have.

## What was failing in the earlier chat
| What happened | How often | How serious |
|---|---|---|
| It answered in another language | Often | High |
| Each answer had a different structure | Very often | High |
| It forgot the conversation | Often | High |
| It answered topics outside farming | Sometimes | High |
| The answer didn’t match the question | Sometimes | High |
| The answer was cut off | Rarely | Medium |

## Two search engines, the same questions
| What was compared | Database with vectors | Separate search engine |
|---|---|---|
| Detail | More complete, sometimes repetitive | Shorter and more general |
| Questions it refused | None in this test | One |
| Response time | Similar | Similar |
| Rows inside a data file | Didn’t find them | Didn’t find them |
| Large volume and many users | Not tested | Not tested |

## In more detail
- **The dairy answer**: We asked about biological products made with bacteria, meaning products for the soil. Both search engines brought back text about dairy. The words were close and the topic was wrong. That is why similar text is only a candidate, and the agent has to check it answers the question.
- **The field first, then the manual**: When the question is about a specific plot, the agent loads that soil result before it opens any technical document. This way it searches with the real data in hand. Doing it the other way around gives advice that is correct in general and useless for that plot.
- **Neither one reads spreadsheets as documents**: Neither search engine found answers that lived inside rows of a data file. A search by meaning works on text, not on rows of numbers. This supports the two separate tools: one for documents and another that queries the measurements directly.
- **What it says when it doesn’t know**: It is limited to one document search per turn, so it doesn’t circle around looking for something. If it finds nothing, it says what it tried and asks for one useful piece of data, only one. It never shows the user its internal steps.
- **A manual of manners**: The manual describes six moments of a conversation, from the greeting to an open ending. It also lists what is forbidden: ignoring the farmer’s experience, promising results, recommending without data, talking down to people or drifting off topic. It is as much a deliverable as the code.
- **Test cases by risk**: We designed 41 cases, 22 for the chat and 19 for the recommendations, in three groups: everyday questions, questions at the edge of what it knows, and critical ones. The last two groups matter most, because an ordinary question almost always goes well.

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
