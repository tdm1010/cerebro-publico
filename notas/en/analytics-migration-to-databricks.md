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

## The challenge
The advanced analytics team ran its analysis in Python, on the company’s own Windows servers. It took four weeks.

## What I did
- I moved the whole process to Databricks, a cloud data platform.
- I rewrote its steps from Python to PySpark, so many machines work at the same time.
- I covered the full path: loading, statistics, correlations, new categories and classification models.
- I left the process more reliable and robust than it was on the servers.

## Architecture, step by step
1. The analysis ran on Windows servers (Python)
2. It moved to the cloud (Databricks)
3. Many machines at the same time: Prepare the data (PySpark); Calculate statistics and correlations; Run the classification models
4. The analysis, ready (1 day)

## Why it is built this way
One server does the work in line. Many machines share it and do it at the same time.

## Components
- **Databricks**: The cloud platform where the analysis now runs.
- **PySpark**: Splits the work among many machines.
- **Loading and cleaning**: Gets the data ready before the analysis.
- **Statistics and correlations**: Find what is related to what.
- **Classification models**: Put each record in its group.

## Result
From four weeks to one day.

## Tools
Databricks · PySpark

## See also
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
