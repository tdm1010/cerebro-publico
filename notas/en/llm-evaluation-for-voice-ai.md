---
id: llm-evaluation-for-voice-ai
tipo: proyecto
titulo: LLM Evaluation for Voice AI
resumen: Cheaper and almost twice as fast
origen: pagina
---

# LLM Evaluation for Voice AI

## What it is
A voice AI company wanted to spend less without losing quality. We tried five models and ran the two finalists on 700 real conversations. The trade-off: the winner caught fewer mistakes, and we said so. Dates: 2026.

## The challenge
A voice AI company wanted to spend less on the model that reviews its assistant’s conversations, without losing quality.

## What I did
- I designed the test and led the team.
- We made a copy of the real engine, to measure what would really happen.
- We turned off the automatic switch to another model when something fails, so each result belongs to the model being measured.
- We tried five models on 40 conversations, and then the two finalists on 700 real ones.
- We also reported what the winner did worse.

## Architecture, step by step
1. Real conversations
2. A copy of the real engine
3. Two rounds: Five models, 40 conversations (Amazon Bedrock); Two finalists, 700 conversations
4. Cost, speed and quality, side by side
5. A decision with numbers (54% cheaper)

## Why it is built this way
The test runs on a copy of the real engine, so what we measure is what would happen in real life.

## Components
- **Copy of the engine**: Repeats the real work without touching what is in use.
- **Amazon Bedrock**: Gives access to the five models that were compared.
- **Test conversations**: The same ones for every model, so the comparison is fair.
- **Results table**: Cost, speed and quality, side by side.

## Result
The winner cost 54% less and took 7.8 seconds instead of 13.9. The trade-off: it caught fewer mistakes, and we told the client.

## Numbers
- **−54%** cost
- **7.8 s** instead of 13.9
- **700** real conversations

## What I learned
Small tests hide big differences.

## In more detail
- **Why two rounds**: the first, small and cheap, rules out. The second, large, decides between those left. With 40 conversations the difference in quality didn't show; with 700 it did.
- **The change that mattered most**: removing the automatic jump to another model when something failed. With it, a result could belong to a model that wasn't being measured.
- **What was compared**: cost, response time, whether it follows the format, and how well it catches the assistant's mistakes.
- **The limit of the test**: the labels for what is correct came from another AI.
- **What I would do differently**: have a person review those labels, and have access and data before starting.

## Tools
Amazon Bedrock

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
