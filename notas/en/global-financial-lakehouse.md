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
1. **Start**
   - Each load starts by itself (Azure Data Factory): It starts the load and passes its settings along. Next: One process for every market.
2. **Orchestrator**
   - One process for every market (Databricks): It reads what to run and in what order. One process does the work of many made to measure. Next: Clean data.
   - Each market’s settings (Metadata): A new market is a new configuration, not new code. Next: One process for every market.
3. **Layers**
   - Clean data (Silver · PySpark): The same names and formats for all markets. Next: Ready for finance.
   - Ready for finance (Gold · PySpark): Sales, cost of sales and operating expenses. The reconciliation from silver to gold was my part. Next: Before and after, compared.
4. **Validation**
   - Before and after, compared (A/B validation): The old process and the new one run with the same data, and every difference is explained. Next: Identical numbers.
5. **Result**
   - Identical numbers: Only then is the old one turned off.

## Across the whole system
- Who can use each table (Unity Catalog)
- The data lives in Azure (Azure)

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
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
