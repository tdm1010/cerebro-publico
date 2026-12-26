---
id: data-lake-assessment-for-energy
tipo: proyecto
titulo: Data Lake Assessment for Energy
resumen: Is the design right before investing more?
origen: pagina
---

# Data Lake Assessment for Energy

## What it is
An energy company wanted to know if its data lake design was right before investing more. I delivered the recommended design, a cost calculator and a 22-week plan. Dates: 2026.

## The challenge
An energy company wanted to know if the design of its data lake was right before investing more in it.

## What I did
- I reviewed 14 areas in 2 weeks, as lead architect: how data comes in, how it is processed, who can see it, how it is monitored and what it costs.
- I recommended keeping the full history in the clean layer, because auditors use it.
- I recommended one tool to transform the data instead of three.
- I worked out the cost of 3 scenarios, according to how much the data grows.
- I turned the recommendations into a 22-week plan, in the order that makes sense.

## Architecture, step by step
1. The changes in the source databases (AWS DMS)
2. The data lake, in layers: Raw (Amazon S3); Clean, with its full history (Apache Iceberg)
3. One tool to transform it, instead of three (dbt)
4. Who can see each table (Lake Formation)
5. Who uses it: Audits; Analysis

## Why it is built this way
Audits look at the past, so the full history stays in the clean data. And one tool is easier to maintain than three.

## Components
- **AWS DMS**: Copies the changes from the source databases.
- **Amazon S3 + Apache Iceberg**: Store the data in layers, with its history.
- **dbt**: The one tool that transforms the data.
- **AWS Step Functions**: Puts the steps in order and retries the ones that fail.
- **AWS Lake Formation**: Decides who sees each table and column.
- **Cost calculator**: Compares 3 scenarios before spending.

## Result
In 2 weeks the company had the design, its cost and a 22-week plan to decide with.

## Numbers
- **14** areas reviewed
- **2** weeks
- **3** cost scenarios

## What I learned
When every decision cites its source, the gaps come to light.

## In more detail
- **The history**: it is kept in the clean layer and not only in the raw one, because auditors need data that is already readable and has all its changes.
- **One tool instead of three**: each transformation engine needs its own knowledge, tests and way of failing. With dbt, the rules live in one place.
- **How I worked**: a log where every decision says where it comes from.
- **What I would do differently**: cross-check all the documents before delivering, and review the team's workload before committing to weeks.

## Tools
AWS · Apache Iceberg · dbt · AWS Lake Formation

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
