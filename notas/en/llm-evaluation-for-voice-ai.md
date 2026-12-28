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
1. **The sample**
   - Real conversations (700 at random): Taken at random and always the same ones, so the test can be repeated. Next: A copy of the product.
2. **The mirror**
   - A copy of the product (Same code, same prompts): Before comparing models, we checked that the copy scored like the original. Next: The current one, The candidates, The quality ceiling.
3. **Five models**
   - The current one (GPT-4o mini): It is the reference: cost, speed and quality are measured against it. Next: Blind reference labels.
   - The candidates (Nova Micro · Lite · Pro): The three sizes, to know what each extra cent buys. Next: Blind reference labels.
   - The quality ceiling (Claude Sonnet): To know how much quality you stop buying with a cheaper one. Next: Hits and misses, separately.
4. **The measurement**
   - Blind reference labels (Without knowing which model): Another AI labeled the correct answer without knowing who had answered. It is a limit of the test, and we said so. Next: Hits and misses, separately.
   - Hits and misses, separately (F1 per class): A single average hid that the cheap model caught fewer mistakes. Next: Cost, speed and quality.
5. **The decision**
   - Cost, speed and quality (Nova Lite): 54% cheaper at list price and almost twice as fast, but it catches fewer mistakes. We recommended testing it in the shadows before switching.

## Why it is built this way
First 40 conversations for all five models and then 700 for the finalists: money is spent only where there is doubt.

## What was decided and why
- **A copy of the real product**: With its code and its prompts. Testing the model on its own says little about how it will do in the product.
- **Two rounds**: 40 conversations for all five and 700 for the finalists: you spend only where there is doubt.
- **Measure hits and misses separately**: A single average hid that the cheaper model detected fewer mistakes.

## What went wrong and how it was solved
- **The times came out inflated**: The limit on simultaneous requests was applied in the wrong place. It was corrected and measured again.
- **The product changed models without warning**: After three failures it jumped to another one. In the test it was turned off, and we reported it.
- **The first savings figure was too optimistic**: It included the usage of another product. We corrected it before delivering.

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
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
