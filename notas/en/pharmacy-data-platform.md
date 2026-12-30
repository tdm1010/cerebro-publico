---
id: pharmacy-data-platform
tipo: proyecto
titulo: Pharmacy Data Platform
resumen: The catalog an AI agent consults
origen: pagina
---

# Pharmacy Data Platform

## What it is
A pharmacy chain had its products written as short labels. I built the platform that cleans them, matches them with the official drug registry and publishes the catalog its AI agent consults. Dates: 2026.

## The challenge
The products were short labels like the ones on a receipt. They didn’t say clearly the substance, the brand or whether they need a prescription, and an AI agent can’t guess that.

## What I did
- I keep every original file untouched, with a record of where it came from.
- I built three layers with dbt: raw, clean and ready to use. Every row says which file and which run it came from.
- I matched the products with the official drug registry to get the substance, the brand and whether they need a prescription. When in doubt, it says prescription.
- I wrote a test that fails if a single row is missing between the original file and the first layer.
- I publish the catalog by versions: the agent only moves to a new one when it is complete.
- I added the branch directory, with the location of each one on the map.

## Architecture, step by step
1. **Sources**
   - Copy of the operating system (RDS Snapshot Export): It is exported from a backup: without touching the live database and without using its password. Next: Each batch, untouched.
   - Official drug registry (Public file): It says what each medicine contains and whether it needs a prescription. Next: Each batch, untouched.
   - Branches (Amazon Location): Each address is turned into coordinates to find the nearest one. Next: Each batch, untouched.
2. **As it arrived**
   - Each batch, untouched (Amazon S3): With its origin, date and fingerprint. Everything can be processed again. Next: Bronze: with its history.
3. **Cleaning**
   - Bronze: with its history (Iceberg + Athena): All the batches, and where each row came from. Next: Silver: a clean product.
   - Silver: a clean product (dbt): Substance, brand and prescription. When two sources disagree, the safer option wins. Next: Gold: only what is served.
4. **Delivery**
   - Gold: only what is served (Iceberg): Active products, with no prices or stock: what isn’t needed doesn’t travel. Next: Publishes without surprises, The analysts.
   - Publishes without surprises (Python): It uploads the new batch and only at the end changes the pointer. If something fails, the previous one stays. Next: The AI agent.
5. **Use**
   - The AI agent (WhatsApp): It checks the fingerprint and updates itself in less than an hour.
   - The analysts (Amazon Athena): With a limit on how much each query can read.

## Across the whole system
- Everything as code (Terraform)
- Encrypted with its own key (AWS KMS)
- Record of who read what (CloudTrail)

## Why it is built this way
We started with the data someone needed right away. The catalog was useful from day one, and the agent’s answers with no support went down from about 20% to 11%.

## What was decided and why
- **Export a backup instead of connecting**: No network was opened and no password was used. And it leaves a copy.
- **Pay per query, not for a cluster**: We estimated the data for the next few years, and it was medium-sized: it didn’t justify something always on.
- **Only the catalog at the start**: Sales, customers and prescriptions bring legal obligations. What nobody needs yet doesn’t get copied.

## What went wrong and how it was solved
- **The export failed and everything looked fine**: We added a check: if it doesn’t finish completely, the deployment fails.
- **The registry contradicted itself**: The same substance appeared with and without a prescription. The majority wins, and if there is a tie, it asks for a prescription.
- **The same brand, written in several ways**: The most registered form is used.

## Components
- **Amazon S3**: Keeps the original files and every layer.
- **Official drug registry**: Public source to know what each medicine is.
- **dbt**: Transforms the data layer by layer and runs the tests.
- **Amazon Athena**: Runs the queries without a server that is always on.
- **Apache Iceberg**: Table format that keeps the previous versions.
- **AWS Glue Data Catalog**: Says which tables exist and what they contain.
- **Terraform**: The infrastructure, written as code.

## Result
More than 21,000 products were ready to search, and the WhatsApp agent used them in its internal pilot.

## Numbers
- **21,000+** products ready to search
- **~15,000** official drug registrations matched

## Tools
Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
- [[sales-counter-copilot|Sales Counter Copilot]]
