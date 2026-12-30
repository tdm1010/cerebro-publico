---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Data Governance for a Fintech
resumen: Loan data that checks its own quality
origen: pagina
---

# Data Governance for a Fintech

## What it is
A lending fintech couldn’t tell if its data was complete and correct. I led the project that added a catalog of its tables and quality rules that leave a record. Dates: 2025 – 2026.

## Project facts
- **Market**: Digital lending
- **Company**: A lending fintech with a data lake already running
- **Type of work**: Built, tested and delivered
- **My role**: I led the project
- **Size**: A daily check of each table’s structure, on a data lake that already existed
- **Who it helps**: Any company that finds data errors only when they reach a report

## The challenge
A lending fintech had a data lake, but no automatic way to know if its data was complete and correct.

## What I did
- I led the project.
- We made a catalog of every table.
- We described the structure of each table every day, so a change can be seen.
- We wrote quality rules that leave a record that can be audited.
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
It was built, tested and delivered: the data is checked, and every check leaves a record that can be audited. The next phase, with a portal to find the data, was left designed.

## Numbers
- **1** structure check a day for each table
- **0** copies of the data to review it

## What I learned
Good data isn’t enough if the business can’t find it.

## What it catches and what it doesn’t
| Problem | Does it catch it? | How, or why not |
|---|---|---|
| A new or changed column | Yes | The catalog is updated every day |
| Repeated records | Yes, with a rule | It checks that the key isn’t repeated |
| Blank values | Yes, with a rule | It checks required columns |
| A value out of range | Yes, with a rule | Someone has to define the range |
| A table outside the list | No | Only the critical tables are evaluated |
| A wrong figure that looks normal | No | It meets every written rule |

## What changes in the next phase
| Topic | Today | Designed for the next phase |
|---|---|---|
| Finding data | Ask the technical team | Search a portal by business topic |
| Asking for access | Through the technical team | Request and approval in the same portal |
| Knowing if it can be trusted | Read a technical log | See a visible sign of its quality |
| Knowing where it came from | It isn’t shown | See the path from source to table |

## In more detail
- **One table, step by step**: The data arrives through a process that already existed. At 2 a.m. each table gets its own review of columns and types, and the catalog is updated. A separate process, launched on its own, takes the critical tables, applies each one’s rules and writes down the result, with a number to trace it.
- **Adding a table without programming**: The list of tables and the rules live in a text file. To add a table you write its name, choose which rules apply and send the change for review. Nobody touches the code. A sample file shows how to fill it in, to avoid format mistakes.
- **One bad table doesn’t stop the rest**: Each table is evaluated on its own. If one has a problem or its rule is badly written, that error is noted and the process moves on to the next. With a single review for everything, the first failure would leave the others unchecked.
- **When a column disappears**: If a column stops arriving, the catalog doesn’t delete it. It looks odd, but it is on purpose: deleting it could break a report that still names it and would erase the trace of the change. First you see it, then a person decides what to do.
- **Settings are checked before anything is created**: The settings are kept apart from the code. Before installing, a layer checks that nothing is missing and fixes simple details, such as the format of a path or a schedule. A typo is caught there and not when half the pieces have already been created.
- **What would change with more tables**: One review per table is clear and keeps failures apart. With many more tables, the number of pieces to manage would also grow. The structure check runs at a fixed time; the next step would be to start it as soon as the data arrives.

## Tools
AWS Glue · Data Quality · Pulumi

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
