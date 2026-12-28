---
id: low-cost-cloud-base-for-a-store-site
tipo: proyecto
titulo: Low-Cost Cloud Base for a Store Site
resumen: A single server that rebuilds itself
claves: store, tienda, website, sitio, kubernetes, k3s, eks, server, servidor, cheap, barato, small, nextjs, fastapi, postgres, rds, deployment, pharmacy
origen: pagina
---

# Low-Cost Cloud Base for a Store Site

## What it is
A pharmacy chain needed its own site without paying for the infrastructure of a large company. The team built the application. I set up the cloud base, the database and the rules for deploying. Dates: 2026.

## The challenge
The first version used managed Kubernetes. For a single server, managing it cost more than the server.

## What I did
- I prepared the production account and network, and the shared database.
- I set up access to the database without opening it to the internet.
- I made changes get deployed with no stored keys, and stop if they are about to delete something delicate.
- The team moved the site to a lighter Kubernetes, on a single server.

## Architecture, step by step
1. **What comes in**
   - The visitors (HTTPS): Catalog, content and sign-up form. Next: Light Kubernetes.
   - Each change (GitHub Actions): With no stored keys. If the plan deletes something delicate, it stops and a person reviews it. Next: Light Kubernetes.
2. **One small server**
   - Light Kubernetes (k3s + EC2): The managed version cost about 73 dollars a month before running anything. For a single server, it didn’t make sense. Next: The application.
   - The application (Next.js + FastAPI): The browser only talks to the site. The API isn’t exposed. Next: Shared database, Images.
3. **Data**
   - Shared database (Amazon RDS): One database and one separate space for each application, on a private network.
   - Images (Amazon S3): Private: they are served by the application.

## Across the whole system
- If the server is lost, another one builds itself in about 4 minutes (Terraform)
- Secrets kept separately (Secrets Manager)
- Access with no open ports (Session Manager)

## Why it is built this way
With a single server, the expensive part was managing it. Doing the math first changed the design.

## What was decided and why
- **A light Kubernetes on a single server**: In exchange, there are a few minutes of downtime if it fails. For a new site, it was accepted.
- **A disposable server**: Everything important lives outside. If it breaks, it isn’t repaired: another one is created.

## What went wrong and how it was solved
- **Signing in didn’t work without HTTPS**: The session only travels encrypted. It had to wait for the domain and its certificate.
- **Very heavy photos**: The team changed their format, and they went from about 156 to 14 MB in total.

## Result
We terminated the server on purpose and the site came back on its own in about 4 minutes. It had a catalog and content. The cart and payments weren’t built.

## Numbers
- **4 min** to come back on its own

## What I learned
Do the math before the first deployment, not after the first bill.

## Tools
k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
