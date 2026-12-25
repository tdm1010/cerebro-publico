---
id: global-financial-lakehouse
tipo: proyecto
titulo: Global Financial Lakehouse
resumen: A new platform, the same numbers
origen: pagina
---

# Global Financial Lakehouse

## What it is
A global consumer goods company moved the data behind its financial planning to a new platform. I handled the reconciliation from silver to gold, and compared old and new results until they were identical. Dates: 2025 – 2026.

## The challenge
A global consumer goods company was moving the data behind its financial planning to a new platform. Hundreds of processes in several markets had to keep giving the same results.

## What I did
- I was responsible for the reconciliation from silver to gold, from clean data to data ready for finance.
- I moved processes from Hive Metastore to Unity Catalog, the catalog that controls who uses each table.
- I validated with an A/B comparison: the old and the new process run on the same data until the results are identical.
- I worked with a framework that reads the settings of each market, so one process does the job of many custom ones.
- I covered sales, cost of goods sold and operating expenses.

## Architecture, step by step
1. Each load starts by itself (Azure Data Factory)
2. One orchestrator reads each market’s settings (Databricks)
3. Two layers: Clean data (Silver); Ready for finance (Gold)
4. Old and new results, compared (A/B validation)
5. Identical numbers

## Why it is built this way
One set of steps reads the settings of each market, so there is no custom code per market.

## Components
- **Azure Data Factory**: Starts each load and passes its settings.
- **Azure Databricks**: Processes the data of every market, in bronze, silver and gold layers.
- **Settings for each market**: Tell the process which steps to run, with no custom code.
- **PySpark**: Transforms the data and compares both results.
- **Unity Catalog**: Keeps the tables in order and decides who can use them.

## Result
A new platform with identical numbers.

## Tools
Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
