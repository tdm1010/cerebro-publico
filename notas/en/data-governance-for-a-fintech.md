---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Data Governance for a Fintech
resumen: Loan data that checks its own quality
origen: pagina
---

# Data Governance for a Fintech

## What it is
A lending fintech couldn’t tell if its data was complete and correct. I led the project that added a catalog, automatic change detection and quality rules that run on their own and leave a record. Dates: 2025 – 2026.

## The challenge
A lending fintech had a data lake, but no automatic way to know if its data was complete and correct.

## What I did
- I led the project.
- We made a catalog of every table.
- We added automatic detection when the structure of the data changes.
- We wrote quality rules that run on their own and leave a record that can be audited.
- We separated loading, checking and using the data, so a problem stops before it reaches the business.
- I designed the next phase, so business teams could find the data on their own.

## Architecture, step by step
1. Loan data comes in (AWS Glue)
2. Three checks: A catalog of every table; Changes in structure; Quality rules
3. A record that can be audited
4. Data ready to use

## Why it is built this way
Loading, checking and using the data are separate steps, so a problem stops before it reaches the business.

## Components
- **AWS Glue Data Catalog**: Says which tables there are and what each one has.
- **AWS Glue Data Quality**: Runs the quality rules on each load.
- **Change detector**: Warns when a table arrives with a different shape.
- **Audit record**: Keeps what was checked and what came out.
- **Pulumi**: Keeps the infrastructure in code, to build it again the same way.

## Result
The data is checked on its own, and every check leaves a record that can be audited.

## What I learned
Good data isn’t enough if the business can’t find it.

## Tools
AWS Glue · Data Quality · Pulumi

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
