---
id: analytics-migration-to-databricks
tipo: proyecto
titulo: Analytics Migration to Databricks
resumen: From 4 weeks to 1 day
origen: pagina
---

# Analytics Migration to Databricks

## What it is
The advanced analytics team ran its analysis on the company’s own Windows servers, and it took four weeks. I moved it to Databricks, a cloud data platform, and it now takes one day. I did it at DataKnow.

## Project facts
- **Market**: Credit
- **Company**: A credit information company
- **Type of work**: Built in 2022
- **My role**: I moved the process and rewrote it
- **Size**: From four weeks to one day
- **Who it helps**: Analysis that takes days on a single server

## The challenge
The advanced analytics team ran its analysis in Python, on the company’s own Windows servers. It took four weeks.

## What I did
- I moved the whole process to Databricks, a cloud data platform.
- I rewrote its steps from Python to PySpark, so many machines work at the same time.
- I covered the full path: loading, statistics, correlations, new categories and classification models.
- I left the process more reliable and robust than it was on the servers.

## Architecture, step by step
1. **Before**
   - One task after another (Company’s own servers): Each cycle took about four weeks. If something failed, it had to start over. Next: The files, in the cloud.
2. **Load**
   - The files, in the cloud (Amazon S3): First we chose which history was needed, so as not to move everything. Next: Many machines at once.
3. **In parallel**
   - Many machines at once (Databricks + PySpark): Tomás rewrote the process so the work is shared among several machines. This is what made it fast. Next: One variable at a time.
4. **The analysis**
   - One variable at a time (Bivariate): How much does each piece of data help to predict? It was the longest stage. Next: All against all.
   - All against all (Multivariate): It removes the ones that repeat information. Next: Useful groups.
   - Useful groups (Recategorization): It joins values that behave the same. Next: Ready for the models.
5. **Result**
   - Ready for the models (Classification): With the chosen variables. The full cycle takes one day.

## Why it is built this way
Moving to the cloud doesn’t speed anything up by itself. What did was rewriting the process so it works in parallel.

## What was decided and why
- **Rewrite and not just move**: The same code in the cloud would still use a single machine.
- **Migrate in stages**: In the order of the analysis: load, one variable at a time, all together and groups.

## Components
- **Databricks**: The cloud platform where the analysis now runs.
- **PySpark**: Splits the work among many machines.
- **Loading and cleaning**: Gets the data ready before the analysis.
- **Statistics and correlations**: Find what is related to what.
- **Classification models**: Put each record in its group.

## Result
From four weeks to one day.

## The migration, stage by stage
| Stage | What it answers |
|---|---|
| Load | Which history is needed? |
| One variable at a time | Does this data help to predict? |
| Several together | Which ones repeat the same thing? |
| New categories | How should the values be grouped? |
| Models | Which group does each person fall into? |

## What made it faster, and what didn’t
| Change | Did it speed it up? |
|---|---|
| Uploading the same code to the cloud | No: one machine keeps working |
| Rewriting it in PySpark | Yes: many machines work at once |
| Separating storage from computing | It helps: each one grows on its own |

## In more detail
- **Moving to the cloud wasn’t enough**: The same Python code would have kept using one machine, only a rented one. What changed the time was rewriting it so the work is split among many. That’s why the project was more about rewriting than about moving.
- **The heaviest stage**: Comparing each variable with what you want to predict took the most work. There are many, and each one is reviewed separately. It is also where splitting the work among machines helps the most.

## Tools
Databricks · PySpark

## See also
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Low-Cost Cloud Base for a Store Site]]
