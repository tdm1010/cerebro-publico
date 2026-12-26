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
1. The layers of the lakehouse are updated (Delta Lake)
2. An orchestrator takes over (Databricks)
3. What it does: Exports models between environments (MLflow); Runs the predictions
4. A new model in production sooner

## Why it is built this way
The app is certified once and reused, so a new model doesn’t start from scratch.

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
