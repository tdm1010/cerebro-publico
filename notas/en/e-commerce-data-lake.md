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
1. Three systems: The app; Its database; The CRM
2. They load by themselves (AWS Glue)
3. Three layers: Raw; Clean; Ready
4. One place to ask (Athena)
5. The dashboards they already used (Metabase)

## Why it is built this way
The team kept its dashboards. What changed was underneath: one version of the truth.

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
