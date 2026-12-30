---
id: e-commerce-data-lake
tipo: proyecto
titulo: E-commerce Data Lake
resumen: From handmade reports to one source of truth
origen: pagina
---

# E-commerce Data Lake

## What it is
A B2B e-commerce company had its data in three systems, and every report told a different story. I led the project that joined them in one data lake that loads by itself. Dates: 2025 – 2026.

## The challenge
A B2B e-commerce company had its data in three systems. Reports were put together by hand, and each one told a different story.

## What I did
- I led the project.
- We connected the app, its database and the CRM, the system where customers are managed.
- We organized the data in three layers: raw, clean and ready to analyze.
- We kept the dashboards the team already used.

## Architecture, step by step
1. **Three systems**
   - The sales app (No-code app): Its columns had coded names that changed. A small dictionary turns them back into readable ones. Next: Asks page by page.
   - Its database (MySQL): Where orders and products live. Next: Copies what changed.
   - Customer service (CRM): Contacts, companies and deals. Next: Built-in connector.
2. **Each one its own way**
   - Asks page by page (AWS Lambda): Twice a day. It controls how many requests go at once, retries and sends an email. Next: As it arrived.
   - Copies what changed (AWS DMS): First everything, and then only the changes. Next: As it arrived.
   - Built-in connector (Amazon AppFlow): Once a day, what changed in the last 24 hours. Next: As it arrived.
3. **Clean and join**
   - As it arrived (Amazon S3): The original is kept, so it can be processed again. Next: No duplicates.
   - No duplicates (AWS Glue + Iceberg): Iceberg lets you update a row and add columns without starting over. Next: One sales model.
4. **One truth**
   - One sales model (Iceberg): The three sources tell the same story. Next: Queries.
5. **Use**
   - Queries (Amazon Athena): You pay per query. There is no server to look after. Next: The dashboards they knew.
   - The dashboards they knew (Metabase): The team didn’t have to learn another tool.

## Across the whole system
- Each change deploys itself (CodePipeline)
- Permissions on the data (Lake Formation)
- Email when a load ends or fails

## Why it is built this way
One tool per source instead of one for everything: each system delivers its data in a different way.

## What was decided and why
- **One tool per source**: A small function for the app, a copy of changes for the database and a connector for the CRM.
- **Pay per query**: There is no cluster to keep on.
- **Separate who creates from who deploys**: The high permissions are used only once. After that, each change goes in with limited ones.

## What went wrong and how it was solved
- **Columns with coded names**: And they changed. We made a tool that reads the structure and gives them back their readable name.
- **It failed even with the right permissions**: Permission was missing in the second layer, the one for the data. Having one isn’t enough.
- **Schedules out of step**: Because of the scheduler’s time zone. It is now written explicitly.

## Components
- **Amazon S3**: Stores the three layers of data.
- **AWS Glue**: Loads and cleans the data automatically.
- **Amazon Athena**: Queries the data without setting up a server.
- **Metabase**: The dashboards the team already knew.

## Result
One version of the truth, which loads by itself.

## Tools
Amazon S3 · AWS Glue · Athena · Metabase

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
- [[sales-counter-copilot|Sales Counter Copilot]]
