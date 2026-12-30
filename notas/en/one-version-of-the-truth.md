---
id: one-version-of-the-truth
tipo: proyecto
titulo: One Version of the Truth
resumen: A proposal: the report and the dashboard agree
claves: truth, verdad, version, report, reporte, dashboard, tablero, mismatch, no, coincide, cuadra, cuadran, data, quality, calidad, de, datos, glue, athena, voice, analytics, analitica, de, voz, single, source, una, sola, fuente
origen: pagina
---

# One Version of the Truth

## What it is
In a voice analytics company, the downloaded report didn’t match the dashboard. When two numbers don’t agree, the customer stops believing both. The team proposed that both come from the same source. Dates: 2026.

## Project facts
- **Market**: Voice analytics
- **Company**: A voice analytics company
- **Type of work**: Architecture proposal
- **My role**: The team proposed it
- **Size**: A plan with 12 milestones and three fronts in parallel
- **Who it helps**: Companies whose download and dashboard show different numbers

## The challenge
The report and the dashboard came from two different systems, and there were two dates that could be taken as the official one.

## What I did
- The team looked for the causes before proposing the solution.
- We proposed a single final version of the data for the report and for the dashboard.
- We added quality rules that check the data, and alerts when something doesn’t add up.
- We chose to complete the platform that already existed, without redoing it.

## Architecture, step by step
It is an architecture design.
1. **The data**
   - As they arrive (Amazon S3): The original is kept, so you can always go back to it. Next: Cleaned.
   - Cleaned (AWS Glue): Formats are corrected before calculating anything. Next: The official version.
2. **A single source**
   - The official version (AWS Glue): The totals are calculated here once, with a single official date. Next: Checks the quality.
   - Checks the quality (Glue Data Quality): The rules review the data and leave a record that can be consulted. Next: The report, The dashboard.
3. **Two outputs**
   - The report (API Gateway + Athena): It queries the official version and delivers the file with a temporary link. Next: Sees the same number.
   - The dashboard (QuickSight): It uses the same version and only updates what is new. Next: Sees the same number.
4. **The customer**
   - Sees the same number: In the file and on the screen.

## Across the whole system
- Metrics and alerts to the team (CloudWatch + SNS)

## Why it is built this way
Two reports that calculate separately end up disagreeing. If the total is calculated once, there is nothing to reconcile.

## What was decided and why
- **A single source for both**: Correcting the report and the dashboard separately would have left the same problem for later.
- **A single official date**: There were two. With different dates, two correct totals don’t match.
- **Complete, and not redo**: The platform already existed. What was missing was added.
- **Don’t promise real time**: For each table it is decided whether to use a saved copy or query directly.

## What could fail and how the design handles it
- **Each customer has different fields**: If one of them renames a field, the dashboard ends up with gaps. The proposed rules check those joins and warn the team before the customer notices.
- **There was no place to test**: There was no development environment. That is why the plan only adds to the platform, without redoing it, and tries each rule first on a small part of the data.

## Result
A proposal in 12 milestones for the report and the dashboard to read the same table. The goal: update critical data every 15 minutes, and not once a night.

## Numbers
- **15 min** update goal for critical data, by design
- **12** milestones in the plan
- **10–90** custom fields per document

## What I learned
If two reports calculate the same thing separately, sooner or later they will disagree.

## Why the two numbers didn’t match
| Cause | What was proposed |
|---|---|
| The file and the dashboard read different systems | Both read the same final table |
| Two date columns | The closing date; without it, the record date |
| Nobody checked the data formally | Written rules with their own results table |
| The dashboard updated once a night | The goal: every 15 minutes for critical data |

## What was in and what was out
| Topic | In the first version | Left out |
|---|---|---|
| Reports | A prototype with the 3 to 5 most used | Replacing all of them |
| Data platform | One new column and one results table | Rebuilding its layers |
| Speed | Updates every 15 minutes, as a goal | Strict real time |
| Indicators | A catalog and a check of the top 10 | Predictions |

## In more detail
- **How two correct totals can differ**: Imagine a call that starts on Monday night and closes on Tuesday. If one report counts by start and the other by closing, that call falls on different days. Both add correctly and still don’t match. That is why the design uses one official date and writes down the rule.
- **What a quality rule would record**: Each time a rule runs, it would save which table it checked, the value it found, the limit it had and whether it passed. That record would be kept for 12 months. So when someone asks since when a number has been wrong, there is a history to look at.
- **Three levels of severity**: Not every failure deserves waking someone up. The rules would be critical, high or low, and a critical failure would send a message to the team’s channel. The design also included a way to approve new rules and handle false alarms, so people wouldn’t end up ignoring the warnings.
- **When a customer renames a field**: Each customer can have from 10 to 90 fields of its own per document. If one changes a name, the join that depends on it breaks and the dashboard shows gaps. The proposed rules would check those joins and warn the team before the customer noticed.
- **How to change things without a test environment**: There was no separate place to test, so the plan set two limits. New rules would run first on a small part of the data. And changes to tables could only add columns, never replace one, so what already worked would keep reading the same thing as before.
- **Saved copy or direct query**: A saved copy opens fast, but it takes up space and gets old. A direct query is always current, but it can be slow and charges for each use. The plan was to measure table by table: critical data in a copy, and large tables that few people open, directly.

## Tools
AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
