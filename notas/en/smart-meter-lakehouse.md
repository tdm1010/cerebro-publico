---
id: smart-meter-lakehouse
tipo: proyecto
titulo: Smart Meter Lakehouse
resumen: A US power company
origen: pagina
---

# Smart Meter Lakehouse

## What it is
From the files that land in S3 to the tables the business uses, all in Databricks. I corrected rules that aggregated wrong between layers and brought processing times down. I did it at EY.

## The challenge
Smart meters in homes send readings all day. When the files reached the cloud, some business rules didn’t aggregate the data correctly from one layer to the next, and processing took too long.

## What I did
- I took the data from the moment the flat files landed in Amazon S3 until it was ready for the business, all in Databricks.
- I found the business rules that aggregated wrong between layers, and corrected them.
- I standardized the functions and aggregations with window functions, which calculate over a group of readings without losing the detail.
- I loaded the data with merge and upsert: what exists gets updated and what is new gets added, with no duplicates.
- I designed the jobs, the clusters and their capacity.
- I modeled the fact and dimension tables, and reviewed the data in each layer.

## Architecture, step by step
1. The flat files land (Amazon S3)
2. Each new file comes in (Auto Loader)
3. Layer by layer, in Databricks: Update and add, no duplicates (Merge / upsert); Business rules and aggregations (Window functions)
4. Fact and dimension tables (SQL)
5. Reviewed data, ready for the business

## Why it is built this way
Every layer aggregates with the same functions, so a number means the same thing from the first layer to the last.

## Components
- **Amazon S3**: The landing layer, where the flat files arrive.
- **Auto Loader**: Takes each new file into Databricks as it arrives.
- **Aggregation layers**: Go from the raw reading to the number the business uses.
- **Window functions**: One standard way to group readings over time.
- **Merge / upsert**: Updates and adds without duplicating.
- **Jobs and clusters**: Decide what runs, when, and with how much power.
- **Facts and dimensions**: The tables the business analyzes.

## Result
Processing times went down, the numbers match from one layer to the next, and the processes hold up better against failures and interruptions.

## Tools
Databricks · SQL · Delta Lake · AWS

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
