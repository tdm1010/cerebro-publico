---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Data Governance for a Fintech
resumen: Loan data that checks its own quality
origen: pagina
---

# Data Governance for a Fintech

## What it is
A lending fintech couldn’t tell if its data was complete and correct. I led the project that added a catalog of its tables and quality rules that run on their own and leave a record, in a test environment. Dates: 2025 – 2026.

## The challenge
A lending fintech had a data lake, but no automatic way to know if its data was complete and correct.

## What I did
- I led the project.
- We made a catalog of every table.
- We described the structure of each table every day, so a change can be seen.
- We wrote quality rules that run on their own and leave a record that can be audited.
- We made it observe without stopping anything: first you learn which rules are useful.
- I designed the next phase, so business teams could find the data on their own.

## Architecture, step by step
1. **The lake that existed**
   - The loan data (Amazon S3): It already arrived every day. Nothing is moved or copied: it is reviewed where it is. Next: Looks at each table.
2. **Catalog**
   - Looks at each table (Glue Crawler): One per table. If one fails, the others continue. Next: What there is and its shape.
   - What there is and its shape (Glue Data Catalog): If a column changes, you can see it here. It never deletes what was already described. Next: Applies them to each table.
3. **Quality**
   - The rules, as code (JSON): With versions and review. One rule is reused on many tables. Next: Applies them to each table.
   - Applies them to each table (Glue Data Quality): To an explicit list of critical tables. The system doesn’t guess which ones matter. Next: What was reviewed and what came out.
4. **Record**
   - What was reviewed and what came out (CloudWatch): Table, rules, result and error of each run.

## Across the whole system
- Minimum permissions, in two layers (IAM + Lake Formation)
- Everything as code (Pulumi)

## Why it is built this way
It observes first, without stopping anything. A new rule can be wrong, and stopping the operation for it would cost more than the error it looks for.

## What was decided and why
- **Observe without stopping**: First you learn which rules are good. Stopping a load comes later.
- **Rules with history**: They live in files with versions, so you know who changed what.
- **A written list of critical tables**: The business decides which ones matter, not the system.

## What went wrong and how it was solved
- **The service asks for one set of rules per table**: We wrote general rules that expand on their own when deploying.
- **Order matters**: A rule can’t be created if its table isn’t in the catalog yet. The sequence was fixed: catalog, rules, evaluation.

## Components
- **AWS Glue Data Catalog**: Says which tables there are and what each one has.
- **AWS Glue Data Quality**: Runs the quality rules on the critical tables.
- **AWS Glue Crawler**: Goes through each table every day and describes its shape.
- **Audit record**: Keeps what was checked and what came out.
- **Pulumi**: Keeps the infrastructure in code, to build it again the same way.

## Result
It ran in a test environment: the data is checked on its own, and every check leaves a record that can be audited. Automatic alerts were left for the next phase.

## What I learned
Good data isn’t enough if the business can’t find it.

## Tools
AWS Glue · Data Quality · Pulumi

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
