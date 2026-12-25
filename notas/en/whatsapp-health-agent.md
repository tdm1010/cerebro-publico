---
id: whatsapp-health-agent
tipo: proyecto
titulo: WhatsApp Health Agent
resumen: From a question to the nearest pharmacy
origen: pagina
---

# WhatsApp Health Agent

## What it is
A pharmacy chain wanted to guide its customers without the risk of unsafe advice. The agent takes allergies into account, and its safety rules are written in code. It was tested in an internal pilot, with no real patients. Dates: 2026.

## The challenge
A pharmacy chain wanted to guide its customers on WhatsApp without the risk of unsafe advice.

## What I did
- I built an agent that answers from medical documents, not from memory.
- I connected it to the product catalog and the branches.
- I wrote the safety rules in code, allergies included.
- I prepared 102 test cases that check its answers before every change.

## Architecture, step by step
1. A question (WhatsApp)
2. Safety rules and allergies (Written in code)
3. The agent looks for the answer (Amazon Bedrock)
4. What it checks: 1,000+ medical documents; 21,000 products; The nearest branches
5. Guidance, and a map to get there

## Why it is built this way
The safety rules are in code because the model skipped them twice when they were only in the prompt. 102 test cases check its answers before every change.

## Components
- **WhatsApp**: Where the customer asks.
- **Amazon Bedrock**: The AI model that understands the question and writes the answer.
- **Medical library**: More than 1,000 documents, searched by meaning.
- **Product catalog**: More than 21,000 products to search.
- **Safety rules in code**: Decide what the agent can’t say or recommend.
- **Branches and map**: Send the nearest ones, with a link to get there.

## Result
It was tested in an internal pilot, with no real patients.

## Numbers
- **102** test cases
- **21,000** products
- **1,000+** medical documents

## What I learned
Critical rules belong in code. When they were only in the prompt, the model skipped them twice.

## Tools
Amazon Bedrock · WhatsApp

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[demo-dra-alba|Dr. Alba demo]]
