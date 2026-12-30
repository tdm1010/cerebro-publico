---
id: finops-dashboards-on-aws
tipo: proyecto
titulo: FinOps Dashboards on AWS
resumen: Goal: see the spending in less than a day
origen: pagina
---

# FinOps Dashboards on AWS

## What it is
A logistics software company found out what it spent on the cloud 20 to 30 days later. I led the plan and the dashboards to see it in less than 24 hours. We tested the solution from end to end. Dates: 2026.

## Project facts
- **Market**: Logistics software
- **Company**: A logistics software company
- **Type of work**: Designed and tested from end to end
- **My role**: I led the plan and the dashboards
- **Size**: 3 official AWS dashboards and one for leadership
- **Who it helps**: Companies with several AWS accounts and a bill nobody can explain

## The challenge
A logistics software company found out what it spent on the cloud 20 to 30 days later, when it was too late to act.

## What I did
- I led the project: the proposal, the plan and the method.
- We started from AWS’s own open dashboards instead of building them from zero.
- We designed how to bring together the spending of 3 accounts in one place.
- That place was planned as an account of the client, so the solution stays theirs even if they change providers.
- We rehearsed it in our own environment first, permissions and costs included.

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
The solution was tested from end to end, with the three official AWS dashboards working. The goal: see the spending in less than 24 hours.

## Numbers
- **3** official AWS dashboards working in the test
- **15 min** starting limit for each job, by design

## What I learned
Rehearse at home before asking the client for access.

## Three places to keep the data
| Place | In favor | Against |
|---|---|---|
| The provider’s billing account | It sees the full bill | The client loses it when changing providers |
| The client’s network account | It already belonged to the client | The client named another as its main account |
| The client’s production account | The client keeps data and dashboards | Some discounts may arrive incomplete |

## What each source can explain
| Source | What it tells | What it leaves out |
|---|---|---|
| Cost Explorer | Daily spending, with 12 months of history | The detail of each resource |
| Budget alerts | That the limit was passed | Why it happened |
| The detailed export | Each charge, resource and discount | Anything before it was turned on |

## In more detail
- **The source**: the Cost and Usage Report, version 2.0, which has spending resource by resource. Glue organizes it, Athena queries it and QuickSight shows it.
- **The hard decision**: where the solution lives. If it stays in the account of the provider that does the billing, the client loses it when they change provider. So it goes in an account of the client's.
- **What I would do differently**: confirm in the first conversation who owns the billing, because permissions come from there.
- **The case that explains the need**: A test machine left on over a weekend used to be found only when the bill arrived. A budget alert says that spending went up, but not which machine did it. With the detailed export, that machine appears with its own charge when the data is updated.
- **Why it runs before dawn**: The plan was to organize the data between 2 and 3 in the morning. AWS needs time to settle the previous day’s charges, and people look at the dashboard when they start work. Running it several times a day would cost more and show almost the same.
- **A brake for stuck jobs**: The client worried that a job could get stuck and keep charging. The design starts with a 15-minute limit. Once there are real runs to measure, the limit becomes one and a half times the average, so a slow day fits and a stuck job stops.
- **Three folders, in order**: The delivery came in three numbered folders: permissions, data export and dashboards. Each one can be installed, checked and removed separately. Removing the dashboards doesn’t erase the spending data, and the dashboard service needs an explicit confirmation because it charges every month.
- **What was left out on purpose**: An early draft had several data layers, an orchestrator and tables that accept changes. It was dropped because spending data arrives once a day and is only read. A daily crawler and SQL views answered the same questions with fewer parts to look after.
- **Where the discounts are checked**: Discounts, such as savings plans and credits, only show up in an account that has them, and they depend on who pays the bill. That is why that part of the dashboard is checked in the client’s account, and not in the test one.

## Tools
FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

## See also
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
- [[sales-counter-copilot|Sales Counter Copilot]]
