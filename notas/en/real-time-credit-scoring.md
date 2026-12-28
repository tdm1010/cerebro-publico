---
id: real-time-credit-scoring
tipo: proyecto
titulo: Real-Time Credit Scoring
resumen: For people with no credit history
origen: pagina
---

# Real-Time Credit Scoring

## What it is
People with no credit history are hard to evaluate. We built a credit score that is calculated in real time from mobile phone data. I did it at DataKnow.

## The challenge
People with no credit history are hard to evaluate for a loan, because there is nothing to look at in the credit bureau.

## What I did
- We built a credit score that uses only mobile phone and telecom data.
- We made the data arrive, get ready and reach the model in real time.
- We connected the model so it scores each person as their data arrives.
- We added a queue for the requests and monitoring for the whole flow.

## Architecture, step by step
1. **The person**
   - Shares phone data (With permission): The person installs an app and authorizes it. The data leaves the phone already encrypted. Next: Checks who is calling.
2. **Entry**
   - Checks who is calling (API manager): Only registered institutions and apps get in. Next: Receives as it arrives.
   - Receives as it arrives (Amazon Kinesis): It was designed for hundreds of requests per second, because the person is waiting. Next: Turns data into signals.
3. **Preparation**
   - Turns data into signals (Lambda + AWS Glue): A list of apps says nothing. The type of apps does. Next: Keeps raw and clean data.
   - Keeps raw and clean data (Amazon S3): With the raw data you can recalculate if the model changes. Next: The model scores, History to improve.
4. **Score and improve**
   - The model scores (Amazon SageMaker): It grows by itself when there are more requests. Next: Billing, separately, The institution consults.
   - Billing, separately (Amazon SQS): Charging never delays the answer.
   - History to improve (Databricks): A copy goes to another account to test the model with past data.
5. **Use**
   - The institution consults (One or many): One person at a time, or a file with many.

## Across the whole system
- Encrypted from start to finish (AWS KMS)
- Two accounts: application and data
- Each request can be traced (CloudWatch + X-Ray)

## Why it is built this way
The person is sitting in front of an advisor: the limit was 10 minutes. That is why everything moves as it arrives and not in batches.

## What was decided and why
- **Data in motion, not by files**: The person is waiting. The limit was 10 minutes.
- **Two separate paths**: One for a single person and another for large lists: they have different times.
- **Charging apart from scoring**: If billing is slow, the answer doesn’t wait.
- **Also keep the original data**: If the model changes, it can be calculated again.

## What went wrong and how it was solved
- **Computing power almost instantly**: The hard part was having enough within the limit. It was solved with entry by events and machines that grow on their own.
- **Very delicate data**: They are encrypted from the phone and stay encrypted.

## Components
- **Amazon API Gateway + AWS KMS**: The way in for each request, with the data encrypted.
- **Amazon Kinesis**: Receives the data at the moment it is sent.
- **AWS Lambda + AWS Glue**: Prepare the data for the model.
- **Amazon SageMaker**: Runs the model that calculates the score.
- **Amazon SQS**: Keeps each request in line until it is handled.
- **Amazon DynamoDB**: Stores what has to be read fast.
- **Amazon CloudWatch**: Watches that everything keeps running.

## Result
A score calculated in real time for people with no credit history.

## Tools
Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

## See also
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
