---
id: contact-center-data-platform
tipo: proyecto
titulo: Contact Center Data Platform
resumen: Every campaign, with the same numbers
claves: contact, center, call, center, llamadas, calls, telephony, telefonia, campaigns, campanas, quicksight, dms, cdc, iceberg, multicliente
origen: pagina
---

# Contact Center Data Platform

## What it is
A contact center serves many clients, and its data was spread across several databases. I led the platform that joins it twice a day and shows it in dashboards. It is in use. Dates: 2026.

## The challenge
There was no single place for the data, and a previous attempt had been stopped because of its cost.

## What I did
- I led the project. The code was written by the team.
- We chose services that are paid per use, instead of a warehouse that is always on.
- We copied only what changes in each database, instead of loading everything again.
- We generated the dashboards with code, so that all of them are the same.

## Architecture, step by step
1. **Four sources**
   - Calls and campaigns (Aurora PostgreSQL): Three databases, with one space for each client. Next: Copies once and then what changes.
   - The agents’ activity (DocumentDB): Minute by minute, in another type of database. Next: Copies once and then what changes.
2. **Only the changes**
   - Copies once and then what changes (AWS DMS): It reads the change log, so it doesn’t slow down the calls. Next: As it arrived.
   - As it arrived (Amazon S3): The original is kept in case something has to be redone. Next: Joins without duplicates.
3. **Twice a day**
   - Joins without duplicates (Glue + PySpark): It moves forward only if everything was written correctly. If it fails, that batch is repeated and nothing is lost. Next: Reliable tables.
   - Reliable tables (Apache Iceberg): They accept additions, changes and deletions. Next: The rules, in one place.
4. **To decide**
   - The rules, in one place (Amazon Athena): What counts as an “answered call” is defined only once. Next: A dashboard per client.
   - A dashboard per client (QuickSight): Generated with code, about 100 calculations each. Not by hand.

## Across the whole system
- Everything as code (Terraform)
- Checked cell by cell against the previous report
- Private network and limited permissions (VPC + IAM)

## Why it is built this way
A warehouse that was always on had already been cancelled because of its cost. This one is only used when it runs.

## What was decided and why
- **Twice a day, not in real time**: It was enough to run the operation, and it costs much less.
- **Tables that accept changes**: A call is corrected or deleted at its source, and here too.
- **Move forward only if it finished well**: If a batch fails, it is repeated. Nothing is lost.

## What went wrong and how it was solved
- **A process said “success” without having written anything**: Now it tells apart “I couldn’t read” from “it was empty”.
- **Two dashboards were left without data**: Because of a security rule that also applied to those who had no label. We went back and changed how the filter is applied.
- **Thousands of tiny files**: Reading them one by one was slow. They were grouped into larger batches.
- **Two definitions of “contacted”**: The business has to define it before the code. It was agreed on and written in a single place.

## Result
The six milestones were delivered and accepted. Before switching, we compared the numbers cell by cell with the report they already used.

## What I learned
A process that says “success” may not have written anything. You have to check the data, not only the status.

## Tools
AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
