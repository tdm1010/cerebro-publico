---
id: mlops-orchestrator-on-databricks
tipo: proyecto
titulo: MLOps Orchestrator on Databricks
resumen: Goal: 2 months instead of 6 to 9
origen: pagina
---

# MLOps Orchestrator on Databricks

## What it is
Putting a new credit model into production took 6 to 9 months, because each one was certified from scratch. I helped design and build the app that moves models between environments and runs the predictions when the data changes. I did it at DataKnow.

## Project facts
- **Market**: Credit
- **Company**: A credit information company
- **Stage**: Deployed to production in October 2023
- **My role**: Part of the design and development
- **Size**: Two models connected, three environments
- **Who it helps**: Companies where each new model starts from zero

## The challenge
Putting a new credit model into production took 6 to 9 months, because each one had to be built and certified from scratch.

## What I did
- I took part in the design and development of the orchestrator, an app inside Databricks that coordinates all the steps.
- We made it export the models from one environment to another, always by the same path.
- We made the predictions run on their own when the layers of the lakehouse are updated.
- The idea: certify the app once and reuse it for each new model.

## Architecture, step by step
1. **Something changes**
   - New data arrives (S3 + Lambda): The arrival of the file starts everything. Next: One app for all the models.
2. **Orchestrator**
   - One app for all the models (Databricks): It is certified only once. A new model is a new configuration. Next: Variables ready to use.
   - Each model’s settings (Configuration): Which tables, which keys, which variables and what to run. Next: One app for all the models.
3. **Only what changed**
   - Variables ready to use (Feature Store): It compares and updates only the people whose data changed. Next: Scores.
   - Scores (MLflow + PySpark): The model travels with its recipe: to score, the list of people is enough. Next: The latest score.
4. **Delivery**
   - The latest score (Delta Lake): One table with the latest one for each person. Next: Online or in a file.
   - Online or in a file (API Gateway + DynamoDB): The same result feeds both.

## Across the whole system
- The same model moves from one environment to another (MLflow Registry)
- Development, testing and production, separate
- Each change goes through review (Jenkins)

## Why it is built this way
What took months wasn’t the model but certifying each application. With a single app, it is certified once.

## What was decided and why
- **Move the model, not train it again**: What was tested is what gets used.
- **Settings instead of code**: Adding a model means declaring its tables and variables.
- **Process only what changed**: There are tens of millions of people: recalculating everyone every time doesn’t make sense.

## What went wrong and how it was solved
- **Empty values hid changes**: The comparison didn’t treat two empty values as equal. Another way of comparing was used.
- **Libraries that didn’t match**: Between training and use. The model registry warned about it.

## Components
- **Orchestrator**: Decides what runs, and in what order.
- **MLflow**: Keeps each version of each model.
- **Delta Lake**: Stores the data in layers. When they are updated, the predictions run.
- **Separate environments**: Let you test without touching what is in use.
- **Databricks**: Where the models and the data live.

## Result
The goal: a new model in production in 2 months instead of 6 to 9.

## What a new model needs
| Step | Before | With the orchestrator |
|---|---|---|
| The application | Build one for each model | The same for all |
| Certification | From the beginning, each time | Once |
| The variables | Prepared again | Taken from the Feature Store |
| What is new | Almost everything | The model and its settings |

## What runs when the data changes
| Step | What it does |
|---|---|
| Compare | Finds only what changed |
| Update | Leaves the variables ready |
| Check the model | Registers the new version, if there is one |
| Score | Only the people with changes |
| Publish | Leaves the latest score ready to look up |

## In more detail
- **Where the delay came from**: it wasn't training the model, it was building and certifying a whole app for each one. Certifying a single app and reusing it goes straight at that.
- **What triggers a prediction**: an event in the lakehouse layers. When the data updates, it runs on its own.
- **Only what changed**: The table had tens of millions of people. Scoring all of them each time was slow and expensive, so the process compares the new data with what it already had and works only with those who changed. In one run with no changes, it finished in about 7 minutes.
- **The empty value that hid changes**: When comparing two tables, the usual way doesn’t treat two empty values as equal. It hid some changes and invented others. We changed the way of comparing and left the reason written in the code.
- **The model moves, it isn’t trained again**: Between environments, the same model travels. If it were trained again in each one, what reaches production wouldn’t be what was tested. On arrival it is tried with a saved example.
- **From design to production**: The platform went from design to production in about five months of 2023. The two-month figure for each new model was the goal; I don’t have a measurement of it.

## Tools
Databricks · MLOps · MLflow · Delta Lake

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Low-Cost Cloud Base for a Store Site]]
