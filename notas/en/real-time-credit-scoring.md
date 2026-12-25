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
1. Mobile phone data
2. A way in with encrypted data (API Gateway + KMS)
3. They arrive in real time (Amazon Kinesis)
4. They are prepared (Lambda + Glue)
5. A model scores them (Amazon SageMaker)
6. A credit score

## Why it is built this way
Everything runs as the data arrives, so the score is ready in real time.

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
