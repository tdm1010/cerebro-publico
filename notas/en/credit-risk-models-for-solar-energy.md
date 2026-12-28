---
id: credit-risk-models-for-solar-energy
tipo: proyecto
titulo: Credit Risk Models for Solar Energy
resumen: Four questions, four models, one person who approves
claves: solar, energy, energia, renewable, renovable, credit, credito, loans, prestamos, sagemaker, autogluon, retrain, reentrenar, risk, riesgo, rejected, rechazados, bias, sesgo
origen: pagina
---

# Credit Risk Models for Solar Energy

## What it is
A fintech that finances solar energy wanted models to support its credit decisions, without depending on a consultant to train them again. I led both phases: now they upload a file and the four models train themselves. Dates: 2025 – 2026.

## The challenge
There was a prototype, but training it again was a task of notebooks and scripts that only an expert could do.

## What I did
- I led the first phase and looked after the plan and the client in the second. The team built it.
- We separated the problem into four questions: pre-approve, approve, probability of default and amount.
- We trained the four at the same time, instead of one after another.
- We made it mandatory for a person to review and approve before publishing a model.

## Architecture, step by step
1. **One file**
   - The team uploads an Excel (Amazon S3): They don’t have to touch the machine learning console. Next: Starts on its own.
   - Starts on its own (AWS Lambda): The arrival of the file launches everything. Next: Prepares the data.
2. **Cleaning**
   - Prepares the data (SageMaker Processing): The four models learn from the same clean data. Next: Pre-approve?, Approve?, Will they pay?, How much?.
3. **Four questions at once**
   - Pre-approve? (AutoGluon): A first filter with little data. Next: Reviews and approves.
   - Approve? (AutoGluon): With the complete application. Next: Reviews and approves.
   - Will they pay? (AutoGluon): The probability of default. Next: Reviews and approves.
   - How much? (AutoGluon): The amount that could be lent. Next: Reviews and approves.
4. **A person decides**
   - Reviews and approves (Model Registry): No model is published on its own. Not approving it is also the way to go back. Next: The app asks.
5. **Service**
   - The app asks (Serverless endpoint): It costs only when it is used.

## Why it is built this way
In credit, a model shouldn’t be approved by itself. And training the four at the same time brought it down from about 60 to 20 minutes.

## What was decided and why
- **Four models and not one**: Each question of the business has its own answer.
- **Uploading a file is the button**: The team doesn’t have to learn a machine learning console.
- **A person approves**: A process that ends well can still give a bad model.

## What went wrong and how it was solved
- **The model approved too much**: It had learned almost only from good cases. We added about 280 rejected applications and trained it again.
- **Training failed at 7 minutes**: Time ran out installing libraries. We used an image that already has them.
- **The file arrived and nothing happened**: The storage didn’t have permission to notify the function.

## Result
Training went from about 60 to 20 minutes, and the four models were deployed. We didn’t measure the effect on the business.

## Numbers
- **20 min** to train, instead of 60
- **4** models at once

## What I learned
The most serious problem wasn’t the algorithm: it was the data that was missing.

## Tools
Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
