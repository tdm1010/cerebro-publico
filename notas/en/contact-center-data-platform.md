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

## Project facts
- **Market**: Contact centers
- **Company**: A contact center that serves many companies
- **Type of work**: In production
- **My role**: I led it; the team wrote the code
- **Size**: 4 databases, 5 processes, two runs a day
- **Who it helps**: Operations whose reports slow down the system they work with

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

## Numbers
- **4** databases copied continuously
- **391** runs without a failed status, in the closing report
- **2** updates a day

## What I learned
A process that says “success” may not have written anything. You have to check the data, not only the status.

## How each indicator is calculated
| Indicator | What it counts | Out of |
|---|---|---|
| Attention | Calls answered | All incoming calls |
| Abandonment | Calls abandoned plus calls missed | All incoming calls |
| Service level | Answered within the campaign’s time limit | All incoming calls |
| Contact rate | Answered calls longer than 10 seconds | All outgoing calls |
| First-contact resolution | Contacts with exactly one call in 24 hours | All calls |

## What the process does if something fails
| Situation | What it does |
|---|---|
| Another run is using the same table | It leaves it alone; the lock expires in an hour |
| The table should exist but doesn’t | It loads it again from the start |
| The same record arrives twice | It keeps only one, using its key |
| A record doesn’t pass the checks | It is set aside for review |
| The run fails halfway | It doesn’t move the mark, so it repeats |

## In more detail
- **One run, step by step**: The process looks for new files and puts a lock on each table. It reads the mark that says where it stopped, takes what arrived later and applies deletions, changes and additions. Only then does it move the mark. An hour after it starts, the boards load the new data.
- **Why it was split into two parts**: Sources, copy and organized tables came first. The boards waited, because the business hadn’t defined all its indicators yet. The team preferred to stop rather than build charts on rules that could change. Once the definitions were agreed, the views, the automation and the boards followed.
- **What counts as contacting someone**: A call that is answered and hung up right away isn’t a contact. The agreed rule counts outgoing calls that were answered and lasted more than 10 seconds, divided by all outgoing calls. Changing those 10 seconds would change the result, so the rule is written in only one place.
- **How the numbers were checked**: One client and one full month were chosen, and each cell of the new board was compared with the report already in use. The totals matched. Some figures per agent can differ, and that was written down. From then on, a change that alters a checked number is treated as an error.
- **Five processes, a single program**: The five processes run the same program with different settings: which source to read, which tables and which key to use. A fix is made once and reaches all of them. The cost is that a change has to be tested against every source before it is released.
- **How a board is published**: A script first checks the definition without touching anything. If it is correct, it creates the draft, turns it into a template and publishes the board from there. At the end a person opens it and looks at it, because a chart can be valid and still show the wrong thing.

## Tools
AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
