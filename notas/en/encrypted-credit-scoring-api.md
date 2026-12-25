---
id: encrypted-credit-scoring-api
tipo: proyecto
titulo: Encrypted Credit Scoring API
resumen: Credit data, encrypted from the moment it arrives
origen: pagina
---

# Encrypted Credit Scoring API

## What it is
Credit data is sensitive. I helped build the services that take it in compressed and encrypted, calculate the score and deliver it to each customer. I did it at DataKnow.

## The challenge
Credit data is sensitive: it has to be used to calculate a score without leaving it exposed.

## What I did
- I helped build the services that take in the data, calculate the score and deliver it.
- We received the data compressed and encrypted, so nobody can read it without the key.
- We joined the preparation of the data and the model in the same flow.
- We delivered each score through a REST API, a door that only opens with permission.

## Architecture, step by step
1. Data arrives compressed and encrypted (S3 + KMS)
2. It is prepared (AWS Glue)
3. The score is calculated (AWS Lambda)
4. One door, only with permission (API Gateway)
5. Each customer receives theirs

## Why it is built this way
Credit data is sensitive, so it arrives and is stored encrypted.

## Components
- **Amazon S3**: Receives the files.
- **AWS KMS**: Keeps the keys that encrypt the data.
- **AWS Glue + Databricks**: Prepare the data for the model.
- **AWS Lambda**: Runs each step, with no servers to look after.
- **Amazon DynamoDB**: Stores what has to be read fast.
- **Amazon API Gateway**: The door each customer uses to receive theirs.

## Result
Each customer receives their score, and the data arrives and is stored encrypted.

## Tools
AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

## See also
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
