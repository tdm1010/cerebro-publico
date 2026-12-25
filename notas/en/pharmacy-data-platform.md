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
1. Two sources: The pharmacy’s products; The official drug registry
2. The original, untouched (Amazon S3)
3. Three layers: Raw; Clean and matched; Ready
4. Tests before publishing (dbt · Athena)
5. The catalog the agent consults (WhatsApp)

## Why it is built this way
The agent reads a copy of the products that was already checked, and only when it is complete. The pharmacy’s system is left alone.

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
