---
id: sales-data-warehouse
tipo: proyecto
titulo: Sales Data Warehouse
resumen: From Excel by hand to a report that is already done
claves: salesforce, redshift, warehouse, almacen, power, bi, sales, ventas, excel, csv, stored, procedures, procedimientos, pharmaceutical, farmaceutica
origen: pagina
---

# Sales Data Warehouse

## What it is
In a pharmaceutical company, each analyst downloaded sales files and transformed them by hand in Excel. I helped build the warehouse where the rules live in one place and the report arrives ready. I did it at DataKnow.

## Project facts
- **Market**: Pharma, sales
- **Company**: A pharmaceutical company
- **Type of work**: Built
- **My role**: Data mapping, migration and rules
- **Size**: Hundreds of tables in a few; 4 kinds of user
- **Who it helps**: Sales teams where everyone has their own Excel

## The challenge
With the rules in each person’s Excel, two people could give two different numbers. And making each report took a good part of the day.

## What I did
- I mapped and migrated the data.
- I wrote the rules in SQL, inside the warehouse.
- I joined hundreds of tables into a few, to group customers and salespeople.
- I connected the warehouse to Power BI.

## Architecture, step by step
1. **Source**
   - Sales data (Salesforce): Each analyst downloaded files and transformed them by hand in Excel. Next: Files arrive.
2. **Entry**
   - Files arrive (Amazon S3): In one place and with their history. Next: Reviewed before loading.
   - Reviewed before loading (AWS Lambda): A bad file doesn’t get in, and it lets someone know. Next: They wait their turn.
3. **Process**
   - They wait their turn (Amazon SQS): The queue keeps track of what is still pending. Next: One step after another.
   - One step after another (Step Functions): If one fails, the next one doesn’t start. Next: Hundreds of tables, in a few.
4. **Warehouse**
   - Hundreds of tables, in a few (Amazon Redshift): The rules live here, in stored procedures, and not in each person’s Excel. Next: The report is already done.
5. **Use**
   - The report is already done (Power BI): It receives the data ready to use.

## Across the whole system
- Four types of user
- An alert for each file (Amazon SNS)

## Why it is built this way
With the rules in a single place, two people asking the same question get the same number.

## What was decided and why
- **The rules inside the warehouse**: And not in the report. That way, any tool sees the same number.
- **Review before loading**: A bad file doesn’t get in.
- **A few wide tables**: Hundreds of tables are hard to use for someone who only wants to answer a question.

## Result
The reports stopped being made by hand and everyone looks at the same number.

## An analyst’s day, before and after
| Task | Before | After |
|---|---|---|
| Get the data | Download files one by one | They arrive in one place |
| Apply the rules | In each person’s Excel | In the warehouse |
| Catch a bad file | When the report came out wrong | Before loading it |
| Make the report | Every time, by hand | It’s ready in Power BI |

## In more detail
- **Why a queue between files**: Several files can arrive at the same time. The queue lets them wait their turn and keeps track of what is still pending. If something stops, it picks up where it was, without anyone having to remember.

## Tools
Amazon Redshift · AWS Step Functions · AWS Lambda · Amazon SQS · Amazon S3 · SQL · Power BI

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[ask-your-dashboard|Ask Your Dashboard]]
- [[sales-counter-copilot|Sales Counter Copilot]]
