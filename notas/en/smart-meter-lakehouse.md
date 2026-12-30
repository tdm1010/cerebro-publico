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

## Project facts
- **Market**: Energy
- **Company**: An electric utility, at EY
- **Type of work**: Built
- **My role**: From the files to the business tables
- **Size**: Readings that arrive all day
- **Who it helps**: Businesses with sensors, meters or machines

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
1. **Source**
   - Meter readings (Flat files): They arrive as files, over and over, all day long. Next: The files as they came.
2. **Landing**
   - The files as they came (Amazon S3): The original is kept, so everything can be processed again. Next: Picks up each new file.
   - Picks up each new file (Auto Loader): It knows which files it has already read and only takes the new ones. Next: Updates without duplicates.
3. **Layer by layer**
   - Updates without duplicates (Merge · Delta Lake): What already exists is updated and what is new is added. Next: One single way to add up.
   - One single way to add up (Window functions): Every layer groups the readings with the same functions, so the numbers match. Next: Facts and dimensions.
4. **Model**
   - Facts and dimensions (SQL): Tables designed for the questions the business asks. Next: Reviewed data for the business.
5. **Use**
   - Reviewed data for the business: The data is checked in each layer before it gets here.

## Across the whole system
- Jobs and clusters sized for each load (Databricks)
- Data checks in every layer

## Why it is built this way
Every layer adds up with the same functions, so a number means the same from the first layer to the last.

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

## What was wrong and what I did
| Problem | What I did |
|---|---|
| Numbers didn’t match between layers | The same functions in all of them |
| A reading could be added twice | Update what exists, add what’s new |
| Processing took too long | Jobs and clusters sized for each load |

## What a reading goes through
| Layer | What it keeps | What it is for |
|---|---|---|
| Arrival | The original file | Process everything again if needed |
| Clean | Readings with no duplicates | Trust the detail |
| Business | Facts and dimensions | Answer questions fast |

## Tools
Databricks · SQL · Delta Lake · AWS

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
