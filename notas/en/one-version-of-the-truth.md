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
In a voice analytics company, the downloaded report didn’t match the dashboard. When two numbers don’t agree, the customer stops believing both. The team proposed that both come from the same source. It was a proposal: it wasn’t built. Dates: 2026.

## The challenge
The report and the dashboard came from two different systems, and there were two dates that could be taken as the official one.

## What I did
- The team looked for the causes before proposing the solution.
- We proposed a single final version of the data for the report and for the dashboard.
- We added quality rules that check the data, and alerts when something doesn’t add up.
- We chose to complete the platform that already existed, without redoing it.

## Architecture, step by step
It is a design: it was not built.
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
- **Each customer has different fields**: It was noted as one of the hardest parts, because a single source has to accept those differences.
- **There was no place to test**: There was no development environment. Adding to the platform, without redoing it, reduces what gets touched.

## Result
It stayed as a proposal. There are no measured results.

## What I learned
If two reports calculate the same thing separately, sooner or later they will disagree.

## Tools
AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
