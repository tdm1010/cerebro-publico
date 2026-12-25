---
id: ci-cd-for-databricks
tipo: proyecto
titulo: CI/CD for Databricks
resumen: The same steps every time
origen: pagina
---

# CI/CD for Databricks

## What it is
Together with the DevSecOps team, I designed the process that installs each change to the data platform on its own, always with the same steps. I did it at DataKnow.

## The challenge
When the infrastructure of a data platform is installed by hand, a forgotten step can break it.

## What I did
- I designed the pipelines together with the DevSecOps team, which looks after development, security and operations.
- We put the platform’s settings in code.
- We used Jenkins and the Databricks command line, so each change installs itself with the same steps.

## Architecture, step by step
1. Someone needs to change the platform
2. The change is written in code
3. The same steps run every time (Jenkins)
4. The change is applied (Databricks CLI)
5. The platform, up to date (Databricks)

## Why it is built this way
If nobody installs by hand, nobody forgets a step.

## Components
- **Settings in code**: Shows what changed, and who changed it.
- **Jenkins**: Runs the steps, one after another.
- **Databricks CLI**: Applies each change to the platform.
- **Databricks**: The platform that receives the change.

## Result
Every change follows the same path, with no manual steps.

## Tools
CI/CD · Jenkins · Databricks

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
