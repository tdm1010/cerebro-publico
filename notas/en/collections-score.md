---
id: collections-score
tipo: proyecto
titulo: Collections Score
resumen: Who to call first
claves: collections, cobranza, collection, debt, deuda, deudores, lightgbm, overdue, atraso
origen: pagina
---

# Collections Score

## What it is
A financial institution with overdue accounts wants to know who to call first. I integrated the models into the platform and built the process that receives a file and returns it with the score. I did it at DataKnow.

## Project facts
- **Market**: Credit and collections
- **Company**: A credit information company
- **Stage**: Tested in production in October 2023
- **My role**: I connected the models and built the process
- **Size**: 4 models and about 160 variables
- **Who it helps**: Teams that have to decide who to contact first

## The challenge
Someone who is a few days late doesn’t behave like someone who is months late. And the result depends on which institution is asking.

## What I did
- I integrated the score into the same orchestrator the other models used.
- I built the process by files: it receives, crosses the data, scores and delivers.
- The data science team trained the four models, one for each stage of the delay.
- We rewrote one model so it would run on the platform, and compared it with the original.

## Architecture, step by step
1. **The file**
   - The list of accounts (Secure mailbox): The financial institution leaves its file, and that starts the process. Next: A folder for each one.
   - A folder for each one (S3 + Lambda): The folder says whose file it is. Next: Crosses their accounts.
2. **Context**
   - Crosses their accounts (Delta Lake): How much of the debt is with that institution and how much with others. Next: Adds the variables.
   - Adds the variables (Feature Store): With only the person’s document. Next: Who can be scored?.
3. **Four models**
   - Who can be scored? (Rules): It first separates the ones it shouldn’t score, and says why. Next: One for each stage.
   - One for each stage (LightGBM): Someone who is a few days late behaves differently from someone who is months late. Next: Who to call first.
4. **Delivery**
   - Who to call first: Score and group, with the same columns the client sent.

## Why it is built this way
It wasn’t calculated in advance because the result depends on who is asking. That is why it works with files.

## What was decided and why
- **Four models and not one**: One for each stage of the delay.
- **By files, not calculated in advance**: The result depends on which institution asks.
- **Return the client’s columns**: That way they don’t have to join two files.

## What went wrong and how it was solved
- **The model didn’t speak the same language as the platform**: It had to be rewritten. We compared the two versions before switching.

## Result
It was tested in production in 2023. In a sample of 50 cases, the new version matched the original in all of them. I have no measurement of how much more was collected.

## Four stages, four models
| Stage | Who is there |
|---|---|
| Preventive | Still up to date, but could fall behind |
| Early | Just fell behind |
| Middle | Has been behind for a while |
| Late | Has gone a long time without paying |

## What goes in and what comes out
| Moment | File | What it has |
|---|---|---|
| Goes in | The list of accounts | Its own columns too |
| Comes out | The scored list | Score, group and its columns |
| Comes out | The summary | How many were scored and how many weren’t |

## In more detail
- **The same person, two answers**: Someone can owe a lot to one lender and almost nothing to another. The process calculates how much of the debt is with whoever asks and how much is with the rest. That’s why the result can’t be prepared beforehand.
- **The rules travel with the model**: Before scoring, it separates those who shouldn’t be scored, such as companies or people with no active accounts. Those rules live inside the model, so nobody can use it without them.
- **Each model carries its explanation**: Along with each model we kept what weighs most in its result. In credit, a number nobody can explain is hard to defend in front of whoever receives it.

## Tools
Databricks · LightGBM · MLflow · Delta Lake · AWS Lambda · Amazon S3

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
