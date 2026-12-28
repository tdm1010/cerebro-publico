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

## In more detail
- **Where the delay came from**: it wasn't training the model, it was building and certifying a whole app for each one. Certifying a single app and reusing it goes straight at that.
- **What triggers a prediction**: an event in the lakehouse layers. When the data updates, it runs on its own.

## Tools
Databricks · MLOps · MLflow · Delta Lake

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Low-Cost Cloud Base for a Store Site]]
