---
id: data-lake-assessment-for-energy
tipo: proyecto
titulo: Data Lake Assessment for Energy
resumen: Is the design right before investing more?
origen: pagina
---

# Data Lake Assessment for Energy

## What it is
An energy company wanted to know if its data lake design was right before investing more. I delivered the recommended design, a cost calculator and a 22-week plan. Dates: 2026.

## Project facts
- **Market**: Energy
- **Company**: An energy company with a data lake under construction
- **Stage**: Assessment delivered; building it wasn’t part of the job
- **My role**: I was the lead architect of the assessment
- **Size**: About 17 data sources, 11 business areas and 14 technical topics in 2 weeks
- **Who it helps**: Any company about to invest in a data platform

## The challenge
An energy company wanted to know if the design of its data lake was right before investing more in it.

## What I did
- I reviewed 14 areas in 2 weeks, as lead architect: how data comes in, how it is processed, who can see it, how it is monitored and what it costs.
- I recommended keeping the full history in the clean layer, because auditors use it.
- I recommended one tool to transform the data instead of three.
- I worked out the cost of 3 scenarios, according to how much the data grows.
- I turned the recommendations into a 22-week plan, in the order that makes sense.

## Architecture, step by step
1. **Sources**
   - Systems with an API (EventBridge + Lambda): A schedule wakes up a small function that asks for the new data. Next: As it arrived.
   - Operational database (AWS DMS): It reads the change log, not the tables, so it doesn’t slow down the operation. Next: As it arrived.
   - Apps with a connector (Amazon AppFlow): For CRM and documents: less code to maintain. Next: As it arrived.
2. **Landing and bronze**
   - As it arrived (Amazon S3): The original is never touched. After 30 days it goes to cheaper storage. Next: With structure.
   - With structure (Apache Iceberg): It allows simultaneous writes and seeing how the data was on any date. Next: Clean and with history.
3. **Silver**
   - Clean and with history (dbt + Fargate): One model per domain, with quality tests and history ready for an audit. Next: Ready for each project.
4. **Gold**
   - Ready for each project (Star schema): Tables designed for the questions of each area. Next: Queries.
5. **Use**
   - Queries (Amazon Athena): With few users, paying per query costs less than a warehouse that is always on. Next: Dashboards.
   - Dashboards (Power BI): They connect to the same tables everyone uses.

## Across the whole system
- Order and retries (Step Functions)
- Permissions by sensitivity (Lake Formation)
- An alert if data is late (DynamoDB + SNS)
- One key per layer (AWS KMS)

## Why it is built this way
The cheapest option doesn’t always win: the cost of maintaining it counts too. Each decision was written down with what was ruled out and why.

## What was decided and why
- **History in the clean layer**: An auditor needs understandable data with all its changes, not the raw file.
- **Pay per query instead of a warehouse**: There were few users. The other option stayed open for when they grow.
- **The one that costs less to maintain**: For documents I first recommended the cheapest option. We ended up with the connector, because it needs less looking after.

## What went wrong and how it was solved
- **There were no volumes**: Instead of making them up, I left three scenarios that can be edited.
- **The plan didn’t fit**: In 20 weeks the team was over 100% of its capacity. By crossing the plan with the document, it went to 22.
- **Two documents contradicted each other**: I delivered an appendix with each difference and the change it needed.

## Components
- **AWS DMS**: Copies the changes from the source databases.
- **Amazon S3 + Apache Iceberg**: Store the data in layers, with its history.
- **dbt**: The one tool that transforms the data.
- **AWS Step Functions**: Puts the steps in order and retries the ones that fail.
- **AWS Lake Formation**: Decides who sees each table and column.
- **Cost calculator**: Compares 3 scenarios before spending.

## Result
In 2 weeks the company had the design, its cost and a 22-week plan to decide with.

## Numbers
- **14** areas reviewed
- **2** weeks
- **3** cost scenarios
- **~17** data sources, in 5 groups
- **11** business areas with their own data
- **68** tasks in the plan
- **7** diagrams delivered

## What I learned
When every decision cites its source, the gaps come to light.

## 22 weeks in four parts
| Part | Weeks | It ends when |
|---|---|---|
| Fix the essentials | 1 to 4 | Rules are up to date and each area has an owner |
| The first 4 sources | 3 to 13 | They travel the whole path, with tests |
| The other 12 sources | 10 to 22 | The 11 areas have their own tables |
| Ongoing improvements | 10 to 22 | Storage, permissions and monitoring are adjusted |

## Not everyone should see everything
| Level | Examples | Who should see it |
|---|---|---|
| Restricted | Salaries, addresses and phone numbers | Only the area that owns them |
| High | Profitability and detailed costs | The owner area and whoever it authorizes |
| Medium | Sales totals | Areas that need them for analysis |
| Low | Public data about the sector | Anyone with access to the lake |

## In more detail
- **The history**: it is kept in the clean layer and not only in the raw one, because auditors need data that is already readable and has all its changes.
- **One tool instead of three**: each transformation engine needs its own knowledge, tests and way of failing. With dbt, the rules live in one place.
- **How I worked**: a log where every decision says where it comes from.
- **What I would do differently**: cross-check all the documents before delivering, and review the team's workload before committing to weeks.
- **How 14 topics were closed in 3 sessions**: Each session had its written questions and ended with a list: closed, partial or pending. After the third, 10 topics were closed and 4 partial. The partial ones weren’t hidden: they went into the document as recommendations, saying what information was missing to decide.
- **Sources grouped by how they deliver**: Designing about 17 separate connections would have been endless. We grouped them by how they deliver data: ready-made connector, API, file server, database and public web pages. That leaves five designs, not seventeen, and a new source almost always fits into one of them.
- **The tool that had a bad reputation**: The team had already tried copying changes from its database and removed it because it slowed things down. Talking it over, it pointed to the configuration, not the tool. Instead of discarding it, the plan starts by preparing the database and testing the copy with one table.
- **Two ways of running the same thing**: Daily loads are short and frequent; the first load is long and happens once. The service that puts the steps in order charges differently for each case. I recommended the quick mode for the daily ones and the long mode for the first, and the calculator compares three combinations.
- **The person who owns the data**: For the 11 areas I recommended an owner from the business, not from technology. That person defines what each figure means and who can see it. The data team makes sure it is carried out. Without that name, permissions end up being decided by whoever installs the tables.
- **Counting the work before promising**: The plan has 68 tasks for three people. At 20 weeks they would have needed 110 percent of their time; at 22 it drops to 102. It is still tight and the document says so. If the team is smaller or shared with other projects, the weeks grow.
- **What I didn’t get to see**: The review was done with what the team declared in the sessions and in its documents; I didn’t inspect the live system. That is why the document separates what was confirmed from what was assumed. It is a design to decide with, not a certification of what is installed.

## Tools
AWS · Apache Iceberg · dbt · AWS Lake Formation

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
