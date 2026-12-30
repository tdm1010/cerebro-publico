---
id: children-s-health-assistant
tipo: proyecto
titulo: Children’s Health Assistant
resumen: It guides parents, it doesn’t diagnose
claves: pediatric, pediatria, pediatrico, children, ninos, infantil, fever, fiebre, parents, padres, papas, health, salud, langgraph, pgvector, migration
origen: pagina
---

# Children’s Health Assistant

## What it is
A digital health company wanted to guide parents who ask about fever at any hour. I led two phases: the assistant that answers with the company’s own medical content, and its move to a managed platform. Dates: 2025 – 2026.

## Project facts
- **Market**: Digital health
- **Company**: A digital health company that guides parents
- **Type of work**: Two phases, delivered and accepted
- **My role**: I led both phases; the team wrote the code
- **Size**: 1 topic, fever; 3 possible routes per message and 12 pieces of information to collect
- **Who it helps**: Any service that has to spot what can’t wait before answering

## The challenge
Parents ask late at night, and a general chat can answer with anything. The guidance had to come from reviewed content.

## What I did
- I led both phases. The team wrote the code.
- We tried two paths before choosing: open source models and managed services.
- We connected the assistant to the chat the company already used.
- In the second phase, we caused failures on purpose to check that the alarms went off.

## Architecture, step by step
1. **Where parents ask**
   - The chat they already use (The company’s platform): There is no new app: the assistant connects to the existing one. Next: Only authorized systems.
2. **Door**
   - Only authorized systems (With a token): No one else can use the assistant. Next: Understands and guides.
3. **Agent**
   - Understands and guides (LangGraph + AgentCore): In the second phase we moved it to a managed platform without touching the clinical logic. Next: Writes the answer, Its own medical content, The conversation so far.
   - Writes the answer (Claude + Bedrock): With what the agent found, not from memory.
4. **What it consults**
   - Its own medical content (PostgreSQL + pgvector): The company’s documents, searched by meaning.
   - The conversation so far (DynamoDB): So parents don’t have to repeat themselves.

## Across the whole system
- Its own metrics and alarms (CloudWatch)
- We caused failures to see if it warned
- Everything as code (Terraform)

## Why it is built this way
Platform and medical logic are separate. That is why we could change one without having to validate the other again.

## What was decided and why
- **Try before choosing**: Open source models and managed services, with the same case.
- **Move the platform without touching the medical part**: That way it isn’t necessary to validate everything again.
- **Its own metrics**: The ones from the service say whether it is on. Ours say whether it is answering.

## Result
Both phases were delivered and accepted, with manuals and training for the company’s team.

## Numbers
- **3** routes after each message
- **12** pieces of information it tries to collect
- **8** measures of its own

## What I learned
If the platform and the medical logic are separate, you can change one without touching the other.

## Three routes after each message
| Route | When | What the parent gets |
|---|---|---|
| Ask | Something important is missing or doesn’t add up | One question at a time |
| Guide | The key information is complete | Guidance in parts, and when to seek care |
| Urgent | There is a serious warning sign | Go to the emergency room now, and what to bring |

## What the team can see
| What is counted | What it tells you |
|---|---|
| Conversations and messages | How much it is used |
| Messages with a technical error | Whether parents were left without an answer |
| Conversations that reach each step | Where people give up |
| Conversations marked urgent | Whether serious cases suddenly go up |
| Guidance given without a real fever | Whether it recommends more than it should |

## In more detail
- **What happens with a warning sign**: After each message, fixed rules in the code look for warning signs. If they find a serious one, the assistant skips the remaining questions and says to go to the emergency room. On that route it gives no doses and never suggests waiting to see how it goes.
- **Tired parents type wrong numbers**: At three in the morning anyone can type an impossible temperature. The assistant checks that age and temperature make sense together. If someone says they have no thermometer and then gives an exact number, it asks how they measured it before deciding anything.
- **If there is no thermometer**: It doesn’t get stuck. It asks whether they can get one and, if not, explains how to estimate by touch. It treats that estimate as approximate, answers more carefully and keeps insisting on getting a thermometer. A form would have stopped at the empty field.
- **Twelve pieces of information, three weights**: Not everything weighs the same. Age, temperature and how long the fever has lasted are essential. Then come six important ones, such as breathing and hydration, and three that complete the picture. Without the essential ones there is no guidance, even if all the rest is there.
- **Another agent plays the worried parent**: To test it, a second agent plays a parent with a made-up case. It writes with typos, gets impatient and doesn’t tell everything at once. At the end it compares the expected route with the one it got. This tests the conversation; it doesn’t replace a medical review.
- **How the counts reach the alarm**: A small function reads the conversation database inside the private network, does the math and publishes each number to the monitoring service. The part that calculates doesn’t know where it is published. Adding a new measure means writing one query, not redoing the monitoring.

## Tools
Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
