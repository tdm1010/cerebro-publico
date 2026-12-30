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

## What I learned
If the platform and the medical logic are separate, you can change one without touching the other.

## Tools
Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
