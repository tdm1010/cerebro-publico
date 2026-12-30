---
id: encrypted-credit-scoring-api
tipo: proyecto
titulo: Encrypted Credit Scoring API
resumen: The score is ready before anyone asks for it
origen: pagina
---

# Encrypted Credit Scoring API

## What it is
Credit data is sensitive. I helped build the service that delivers each score through a private API: the score is calculated beforehand in Databricks, and the API only looks it up. The data is stored encrypted. I did it at DataKnow.

## The challenge
Credit data is sensitive: it has to be used to calculate a score without leaving it exposed.

## What I did
- I helped build the service that delivers the scores, together with the team.
- We calculated the scores beforehand in Databricks and kept them ready to look up.
- We stored the data encrypted.
- We delivered each score through a private REST API, only for systems inside the network.

## Architecture, step by step
1. **Before anyone asks**
   - New data arrives (Amazon S3): The file itself starts the process. Next: Calculates the score.
   - Calculates the score (Databricks): For everyone, ahead of time. The base data doesn’t change every minute. Next: Organizes it by person.
2. **Ready to query**
   - Organizes it by person (AWS Glue): It builds the keys used to search. Next: Finds it instantly.
   - Finds it instantly (DynamoDB): The search is always by document. The same table works for more countries and more scores. Next: Searches and answers.
3. **The service**
   - Searches and answers (AWS Lambda): It gives the score, or the reason there isn’t one. Next: Private API, Billing, separately.
   - Private API (API Gateway): It can only be reached from inside the network. Next: Institutions.
4. **Who uses it**
   - Institutions: One person at a time or a file with many.
   - Billing, separately (Asynchronous): If billing takes a while, the answer doesn’t get stuck.

## Across the whole system
- Keys that change on their own (AWS KMS)
- One role per function (IAM)
- One alarm per function (CloudWatch)
- Quality and security reviewed with each change (Jenkins)

## Why it is built this way
The score is calculated beforehand and the API only looks it up: it is faster and cheaper. If the calculation fails, the API keeps answering with the last one.

## What was decided and why
- **Calculate before, not when asked**: The base data doesn’t change every minute. This way, answering is only a quick read.
- **A private API**: It is only used by systems inside the network.
- **Say why there is no score**: If someone can’t be scored, the answer explains the reason instead of returning empty.

## What went wrong and how it was solved
- **Reaching the company’s systems from the cloud**: It took weeks of network rules in each environment. It is what is most underestimated.
- **Charging what shouldn’t be charged**: An automatic check could generate a charge. Now it is billed only if the one asking is registered.

## Components
- **Amazon S3**: Receives the files.
- **AWS KMS**: Keeps the keys that encrypt the data.
- **AWS Glue + Databricks**: Prepare the data and calculate the score.
- **AWS Lambda**: Looks up the score when someone asks for it. It doesn’t calculate it.
- **Amazon DynamoDB**: Stores what has to be read fast.
- **Amazon API Gateway**: The door each customer uses to receive theirs.

## Result
Each customer gets the score of who they ask about, and the data is stored encrypted.

## Tools
AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

## See also
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
