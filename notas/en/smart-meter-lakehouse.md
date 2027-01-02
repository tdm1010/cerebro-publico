---
id: smart-meter-lakehouse
tipo: proyecto
titulo: Smart Meter Lakehouse
resumen: From a reading every 5 minutes to the consumption of each day
origen: pagina
---

# Smart Meter Lakehouse

## What it is
The meters of an energy company send a reading every 5 minutes. The totals didn’t match what the business needed, and the charges are calculated with them. I designed in Databricks the new pipeline that takes those readings, leaves only one for each moment and adds them up by 15 minutes, by hour and by day. I did it at EY.

## Project facts
- **Market**: Energy
- **Company**: An electricity and gas company, at EY
- **Type of work**: Taken to production. December 2023 to October 2024
- **My role**: Data engineer, in charge of the design of the new pipeline
- **Size**: 3 billion rows in the largest table, with new data every 4 hours
- **Who it helps**: Businesses with sensors, meters or machines that measure all day

## The challenge
Each meter sends a loose value every 5 minutes, and not all of them mean the same: some homes only use energy and others, with solar panels, also give it back to the grid. The existing processes lost information, took too long and added up with rules that weren’t the ones of the business. Without the right totals by hour and by day, the charges couldn’t be calculated well.

## What I did
- I was part of a team of data engineers, and I designed the complete new pipeline.
- I learned the rules of the business and turned them into aggregations, with Spark SQL and PySpark.
- I organized the data in layers: raw, bronze, silver and gold.
- I replaced slow calculations with window functions, which take advantage of Spark’s parallel processing.
- While the new one was being built, I tracked the lost data of the old one, layer by layer.
- I also took part in the nightly releases with GitLab and in moving data to the new tables.

## Architecture, step by step
1. **Electric grid**
   - Consumption meters (Every 5 minutes): They measure what each home takes from the grid. Next: Files with readings.
   - Meters with solar (In two directions): They measure what the home takes from the grid and also what its panels give back. Next: Files with readings.
2. **Amazon S3**
   - Files with readings (CSV): The company’s own software gathers the readings and leaves them here. It is the landing zone. Next: Takes each new file.
3. **Raw**
   - Takes each new file (Auto Loader · every 4 hours): It is semi-streaming: every 4 hours it takes only the new files, and keeps control of the ones that were already loaded. Next: Keeps everything.
   - Keeps everything (3 billion rows): Each reading is added as it arrived, without checking if it is repeated. Next: Leaves one per moment.
4. **Bronze**
   - Leaves one per moment (Merge · upsert): The meter, the contract and the time identify each reading. If it already exists it is updated, and if it is new it is added. Next: Unique readings.
   - Unique readings (Every 5 minutes): The detail of each meter, with nothing repeated. The totals start from here. Next: Joins every 3 readings.
5. **Silver**
   - Joins every 3 readings (Window functions): It takes the readings in order of time and turns them into consumption, with the rules of the business. Next: Consumption.
   - Consumption (Every 15 minutes): It is also loaded with upsert, so a correction doesn’t duplicate anything. Next: Adds by hour and day.
6. **Gold**
   - Adds by hour and day (Spark SQL · PySpark): It goes from 15 minutes to the hour, and from the hour to the day. Next: Final consumption.
   - Final consumption (By hour and by day): The tables the business uses. Next: Calculates charges, Decides.
7. **Control**
   - Runs each layer (Databricks Jobs): The jobs start each layer. Next: Takes each new file.
   - Finds what doesn’t match (Layer by layer): When a total doesn’t match, it is compared table by table until the cause is found. The correction is made in raw or in bronze. Next: Keeps everything, Leaves one per moment.
   - Rules of the business (By type of meter): They say what each reading means and how it is added up. Next: Joins every 3 readings, Adds by hour and day.
8. **GitLab**
   - Releases the changes (At night): The code and the jobs go to production from GitLab, at night. Next: Runs each layer.
9. **Business**
   - Calculates charges (With real consumption): The charges are calculated with the consumption by hour and by day.
   - Decides (Dashboards): The dashboards read the gold layer.

## Across the whole system
- Code and jobs go to production at night (GitLab)
- Every layer updates without repeating (Merge · upsert)

## Why it is built this way
Each layer starts from one that was already checked. If a total doesn’t match, it is possible to go back step by step until the original reading.

## What was decided and why
- **Keep everything first, and clean it later**: The raw layer receives each file without checking if it is repeated. If something doesn’t match later, the original is there to compare.
- **The time of the reading is part of the ID**: The same meter can’t have two readings at the same moment. With the meter, the contract and the time, each reading is unique.
- **Add up in steps**: From 5 to 15 minutes, from 15 minutes to the hour and from the hour to the day. Each layer starts from one that was already checked.

## The hardest part
To find where a number stopped matching. While the new pipeline was being built, the old one kept losing information, and I had to compare layer by layer and table by table until I reached the cause. Sometimes it was an aggregation, and sometimes the file had already arrived wrong.

## What went wrong and how it was solved
- **A table with 3 billion rows**: The raw layer was heavy and hard to maintain. Bronze keeps only the unique readings, so the next layers work with less data.
- **Homes that also produce energy**: Their meters measure in two directions. One of the many rules separates what they take from the grid and what they give back.
- **Changing a pipeline that is being used**: The changes went to production at night with GitLab, and the data was moved to the new tables.

## Components
- **Amazon S3**: Where the files with the readings arrive, in CSV.
- **Auto Loader**: Every 4 hours it takes the new files and keeps control of which ones were already loaded (semi-streaming).
- **Merge / upsert**: Updates what already exists and adds what is new, with no repeated readings.
- **Window functions**: Add up groups of readings in order of time.
- **Spark SQL · PySpark**: The rules of the business, written as code.
- **Databricks Jobs**: Run each layer.
- **GitLab**: Takes each change of code and of jobs to production.

## Result
The new pipeline ended up in production and the tickets for incorrect data dropped sharply. The business received its totals by hour and by day for its dashboards and to calculate charges. At the end I was named MVP of the project.

## What I learned
To understand what each reading means before adding it up. If the rule is wrong, the total comes out wrong even if the process is fast.

## What a reading goes through
| Layer | What it keeps | What is done there |
|---|---|---|
| Raw | Everything that arrives | It is kept without checking if it is repeated |
| Bronze | One reading for each moment, every 5 minutes | Repeated ones are removed with merge and upsert |
| Silver | Totals every 15 minutes | Every 3 readings are joined, with the rules of the business |
| Gold | Totals by hour and by day | They feed the dashboards and the calculation of charges |

## Two types of meter
| Type | What it measures | What to take care of |
|---|---|---|
| Consumption | What the home takes from the grid | That no reading is missing or repeated |
| With solar panels | What it takes and also what it gives back | Not to mix the two directions when adding up |

## What was wrong and what I did
| Problem | What I did |
|---|---|
| The totals didn’t match | The rules of the business in each layer |
| Information was lost | A layer that keeps everything that arrives |
| A reading could be counted twice | One per meter, contract and moment |
| Processing took too long | Window functions that run in parallel |

## In more detail
- **My role**: data engineer, part of a team. I designed the complete new pipeline and supported the old one while the new one was being built. It was my first project at EY, from December 2023 to October 2024.
- **Whose data it is**: a company that sells electricity and gas. The name is confidential. Each home with a contract has a meter.
- **What it is used for**: to calculate charges with the real consumption by hour and by day, and for the dashboards the business uses to decide.
- **How it was before**: information was lost, the aggregations weren’t the ones the business needed and the processes took a long time, because they didn’t take advantage of Spark’s parallel processing.
- **What a meter sends**: a loose value every 5 minutes. To be useful, it has to be turned into accumulated consumption.
- **The types of meter**: some only measure consumption. Others are in homes with solar energy, which take from the grid and also give back. Each type has its own rules; separating the two directions is one of many.
- **How the data arrives**: the company’s software leaves CSV files in S3, in the landing zone. Auto Loader takes each new file and controls which ones were already loaded.
- **How often the data comes in**: the process is semi-streaming. The meters measure every 5 minutes, and Auto Loader runs every 4 hours and loads only the new files.
- **The raw layer**: it keeps everything that arrives, without checking if it is repeated. It reached 3 billion rows, which made it heavy and hard to maintain.
- **The bronze layer**: it keeps the 5-minute detail, but with unique readings. The merge with upsert starts here.
- **How a reading is identified**: by the meter, the contract and the time it was measured. A meter can’t have two readings at the same moment.
- **The silver layer**: it joins every 3 readings into a 15-minute total, with the rules of the business. It is also loaded with upsert.
- **The gold layer**: it has the totals the business uses. It goes from 15 minutes to the hour, and from the hour to the day.
- **What it is calculated with**: Spark SQL and PySpark, with many window functions to control the totals at each stage.
- **The hardest part**: to understand the business rules, and to find where a number stopped matching. It was compared layer by layer and table by table. Sometimes the cause was an aggregation and sometimes the file had already arrived wrong; then it was reported.
- **Maintaining the tables**: many times data had to be corrected in raw or in bronze. They were the hardest to touch, because they have the most rows.
- **How changes were released**: with GitLab, both the code and the jobs. Releases to production were at night: correcting data, testing new versions of the pipeline, adding columns and moving data to new tables.
- **The result**: the new pipeline finished successfully and the tickets for incorrect data dropped sharply. There is no public figure of how much.
- **Recognition**: at the end I was named MVP collaborator of the project.
- **What I learned**: with this project I improved in data engineering and data architecture. The first thing is to understand what each reading means, before adding it up.

## Tools
Databricks · Auto Loader · Spark SQL · PySpark · Delta Lake · Amazon S3 · GitLab

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
