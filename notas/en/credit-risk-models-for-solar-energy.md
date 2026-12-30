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

## Project facts
- **Market**: Clean energy lending
- **Company**: A fintech that finances solar energy
- **Type of work**: Two phases delivered, four models deployed
- **My role**: I led phase one and managed phase two; the team built it
- **Size**: About 1,100 past records with 55 columns, for 4 models
- **Who it helps**: Any company that retrains models with data that changes over time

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
   - The app asks (Endpoint): It answers each request with the approved version.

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
Training went from about 60 to 20 minutes, and the four models were deployed. Now the company can retrain them by uploading a file.

## Numbers
- **20 min** to train, instead of 60
- **4** models at once
- **~1,100** past records to learn from and test
- **55** columns in the file
- **30 %** of the data set aside to test
- **10 min** limit per model to try methods

## What I learned
The most serious problem wasn’t the algorithm: it was the data that was missing.

## What each model gives back
| Question | What comes out | Data it uses |
|---|---|---|
| Is it pre-approved? | A score | 22, the shortest list |
| Is it approved? | A score | 30 |
| Will they pay? | Yes or no, with its probability | 37, the longest list |
| How much? | A suggested amount | 30 |

## What happens if data is missing
| Case | What the model does | What to do |
|---|---|---|
| A blank cell | It answers, with less certainty | Accept it if the data weighs little |
| A very important value is blank | It also answers | Don’t use that result |
| A whole column is missing | It stops with an error | Fix the file |
| The data doesn’t exist yet | It can’t be used at that stage | Retrain without that column |

## In more detail
- **The number that looks good and misleads**: In the last documented run, the model that predicts missed payments was right most of the time. Even so, it missed a good part of the real cases. Since most people pay, being right is easy. What needed watching was how many of the bad ones it found.
- **Data from the future**: One model used information that exists only once the loan is running, such as payments already made. It helps to follow a live loan, but it isn’t there when someone applies. The recommendation was to train without it if the model was to be used early.
- **Cleaning one file, four times differently**: The file is cleaned once: names without accents or spaces, and text turned into numbers. Then each model removes what doesn’t serve it. There were details only people know, such as a grade typed with two extra zeros. That fix is written in the code.
- **How each model was tested**: Of the records, 70 percent were used to learn and 30 percent were set aside to test. In the missed payments model, both parts kept the same proportion of good and bad cases. Each model had 10 minutes to try several methods and combine the best ones.
- **Why it died at minute seven**: Each training started on an empty machine and tried to download between 3 and 4 GB of libraries. On top of that, two of them asked for versions that don’t work together, so the installer went in circles. With an image that already has everything, it starts in 2 to 3 minutes.
- **The history of each model**: Each run adds a new version to a registry, with its results attached and the status “pending approval”. The earlier ones stay there. A copy of the clean data is also kept with its date, so it is possible to know what each version learned from.

## Tools
Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
