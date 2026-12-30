---
id: llm-evaluation-for-voice-ai
tipo: proyecto
titulo: LLM Evaluation for Voice AI
resumen: Cheaper and almost twice as fast
origen: pagina
---

# LLM Evaluation for Voice AI

## What it is
A voice AI company wanted to spend less without losing quality. We tried five models and ran the two finalists on 700 real conversations. The company got both sides, cost and quality, so it could decide. Dates: 2026.

## Project facts
- **Market**: Voice AI
- **Company**: A voice AI company
- **Type of work**: Test finished and delivered
- **My role**: I designed the test and led the team
- **Size**: 700 real conversations, scored on 11 criteria
- **Who it helps**: Anyone who wants a cheaper AI model without guessing what is lost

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
The winner cost 54% less and took 7.8 seconds instead of 13.9. Since it caught fewer mistakes, we recommended running it in parallel with the current one before switching.

## Numbers
- **−54%** cost
- **7.8 s** instead of 13.9
- **700** real conversations
- **108 / 130** real failures found by the winner and by the current model, out of 263
- **11** criteria per conversation, 5 of them critical
- **93–95%** agreement between double labels

## What I learned
Small tests hide big differences.

## Current model and winner, side by side
| Measure | GPT-4o mini | Nova Lite |
|---|---|---|
| Real failures detected, out of 263 | 130 | 108 |
| Correct answers, all 11 criteria | 78% | 87% |
| Correct answers, 5 critical criteria | 89% | 88% |
| Of 100 alarms, how many were right | 48 | 42 |
| Time for the slowest 5% | 17.1 s or more | 11.2 s or more |
| Answers in the wrong format | None | None |

## What each model costs in comparison
| Model | Cost per conversation | Went on to 700? |
|---|---|---|
| GPT-4o mini, the current one | 1×, the reference | Yes, to compare |
| Nova Micro | 0.25× | Yes |
| Nova Lite | 0.46× | Yes |
| Nova Pro | 5.8× | No, because of cost |
| Claude Sonnet 4.6 | 28× | No, because of cost |

## In more detail
- **Why two rounds**: the first, small and cheap, rules out. The second, large, decides between those left. With 40 conversations the difference in quality didn't show; with 700 it did.
- **The change that mattered most**: removing the automatic jump to another model when something failed. With it, a result could belong to a model that wasn't being measured.
- **What was compared**: cost, response time, whether it follows the format, and how well it catches the assistant's mistakes.
- **The limit of the test**: the labels for what is correct came from another AI, so the recommendation was to have a person review part of them.
- **What I would do differently**: have a person review those labels, and have access and data before starting.
- **How a small sample can mislead**: With the first 40 conversations, the cheap models looked as good as the current one or better at finding failures. With 200, the chance that the winner met the agreed limit was 38%. With 700 it dropped to 3%. The gap was there from the start, but few failures appear in 40 conversations.
- **The rule was agreed before measuring**: A new model could lose at most two points on the critical criteria. The winner lost 0.6 points recognizing what the assistant did well, so it passed there. Recognizing what it did badly, it lost 7.3 points and didn’t pass. The report says the goal was only half met.
- **Where the gap was**: It wasn’t spread over everything. Most of it came from one criterion: whether the assistant handles repetitions well. The other critical criteria were similar in the three models, and all of them missed many failures. That is why the first recommendation was to write a clearer definition of a repetition.
- **Checking the copy first**: Before comparing models, the copy scored 40 conversations that the real product had already scored. All 40 were processed, and in 36 the score was within 10 points out of 100. Without that check, a difference could come from the copy and not from the model.
- **How much to trust the labels**: Eighty conversations were labeled twice, separately, and the labels agreed between 93% and 95% of the time. That shows they are consistent, not that a person would agree. That is why the report recommends, first of all, having a person review part of them.
- **What was recommended next**: Not changing the model right away. First, run the winner in parallel with the current one, without customers noticing, and compare. Also have a person review part of the labels, and measure other uses separately, because a model that works for one task may not work for another.

## Tools
Amazon Bedrock

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
