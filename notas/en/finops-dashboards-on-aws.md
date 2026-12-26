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
1. What each account spends (AWS cost report)
2. Everything goes to one account of the client (Amazon S3)
3. It is ordered into tables (AWS Glue)
4. It can be searched (Amazon Athena)
5. Dashboards to decide (Amazon QuickSight)

## Why it is built this way
The goal was to see the spending in less than a day, while there is still time to do something about it.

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
