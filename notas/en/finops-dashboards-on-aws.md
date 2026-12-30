---
id: finops-dashboards-on-aws
tipo: proyecto
titulo: FinOps Dashboards on AWS
resumen: Goal: see the spending in less than a day
origen: pagina
---

# FinOps Dashboards on AWS

## What it is
A logistics software company found out what it spent on the cloud 20 to 30 days later. I led the plan and the dashboards to see it in less than 24 hours. The solution worked in a test environment. Dates: 2026.

## The challenge
A logistics software company found out what it spent on the cloud 20 to 30 days later, when it was too late to act.

## What I did
- I led the project: the proposal, the plan and the method.
- We started from AWS’s own open dashboards instead of building them from zero.
- We designed how to bring together the spending of 3 accounts in one place.
- I decided that place should be an account of the client, so the solution stays theirs even if they change providers.
- We tried it in our own test environment first, permissions and costs included.

## Architecture, step by step
1. **The accounts**
   - Several AWS accounts: Each one spends on its own and nobody sees the total until the end of the month. Next: Each charge, every day.
2. **The detail**
   - Each charge, every day (AWS Data Exports): The official billing detail: which resource, how much and with which discount. Next: In one place.
   - In one place (Amazon S3): Only the export service and those accounts can write there. Next: Recognizes the tables.
3. **Order**
   - Recognizes the tables (AWS Glue): Once a day it recognizes what is new. Next: The questions, in SQL.
   - The questions, in SQL (Amazon Athena): Views from the official AWS framework, instead of inventing them. Next: The technical team, Management.
4. **To decide**
   - The technical team (QuickSight): Which resource went up and why.
   - Management (Five questions): Spending for the month, savings, before and after taxes, real use and main services.

## Across the whole system
- A single access, with no stored keys (IAM Identity Center)
- Deploy, validate and remove, with scripts (CloudFormation)

## Why it is built this way
We rehearsed in our own account first. That is where the permission errors showed up, and not in the client’s.

## What was decided and why
- **The official AWS dashboards**: They are maintained by AWS. The effort goes into understanding the spending, not into drawing charts.
- **Rehearse in our own account**: The permission errors came up at home and not in the client’s account.
- **Don’t promise real time**: AWS takes about a day to settle the spending. Promising more would have been false.

## What went wrong and how it was solved
- **There was no history**: The detail starts on the day it is activated. For the past, there is another source with less detail.
- **The dashboard cost more than what it watched**: In the test account, when the free period ended. We turned it off, and that is where the daily email came from.
- **The deployment got stuck**: A permission was missing for one path. It was added, without giving administrator access.

## Components
- **AWS Cost and Usage Report**: The detail of what each service spends, resource by resource.
- **Amazon S3**: Gathers the reports from every account.
- **AWS Glue**: Organizes the reports into tables.
- **Amazon Athena**: Lets you ask about the spending with SQL.
- **Amazon QuickSight**: Shows it with the Cloud Intelligence Dashboards.

## Result
The solution worked in a test environment. The goal: see the spending in less than 24 hours.

## What I learned
Rehearse at home before asking the client for access.

## In more detail
- **The source**: the Cost and Usage Report, version 2.0, which has spending resource by resource. Glue organizes it, Athena queries it and QuickSight shows it.
- **The hard decision**: where the solution lives. If it stays in the account of the provider that does the billing, the client loses it when they change provider. So it goes in an account of the client's.
- **What I would do differently**: confirm in the first conversation who owns the billing, because permissions come from there.

## Tools
FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

## See also
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
- [[sales-counter-copilot|Sales Counter Copilot]]
