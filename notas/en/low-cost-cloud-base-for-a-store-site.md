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

## Project facts
- **Market**: Pharmacy retail
- **Company**: A pharmacy chain that needed its own website
- **Stage**: Built and in production for a few weeks; no online sales
- **My role**: I set up the cloud base, the database and the rules; the team built the application
- **Size**: One server and one shared database; the first load had 57 products and 249 images
- **Who it helps**: Any new site that doesn’t have many visits yet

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
- **247 s** to come back alone after losing the server
- **6.4 → 1.2 s** to load the home page images
- **22 / 19** pieces created and deleted when changing approach

## What I learned
Do the math before the first deployment, not after the first bill.

## Fixed costs we didn’t need
| Piece | List price per month | What was used |
|---|---|---|
| Managed Kubernetes | About $73 | A light version inside the server |
| Outbound gateway (NAT) | About $33 | The server has its own way out |
| Load balancer | From $16 | An entry point inside the server |
| Security certificate | No charge | A free one that renews itself |

## How fast images loaded, before and after
| Page | Before | After |
|---|---|---|
| Home (29 images) | 6.4 seconds | 1.2 seconds |
| Catalog (60 images) | 6.2 seconds | 2.7 seconds |
| Promotions (22 images) | 3.4 seconds | 1.2 seconds |

## In more detail
- **The server falls, step by step**: In the test, the team removed the server on purpose. About 15 seconds later another was starting. The new one installs what it needs, reads its passwords from a safe place, brings the last version of the site and takes the same address. At 247 seconds it was serving again.
- **The change took one day**: Three days after the first deployment, the team moved from managed Kubernetes to the single server. It created 22 pieces and deleted 19. Then it looked for anything left behind: servers, disks, addresses and permissions. Nothing from the old setup was left charging. With no users yet, it could be done all at once.
- **An old version can cost six times more**: The code asked for a version of Kubernetes that was already out of regular support. In that case the list price per hour goes from 10 to 60 cents. It was noticed when checking the prices before creating anything, and a current version was used.
- **One database, separate spaces**: Instead of one database per application, there was one for all. Each application has its own space and its own user, and only encrypted connections are accepted. People enter through a tunnel that turns itself off 20 minutes after the last session.
- **The brake that does get in the way**: If a change was going to delete something important, the deployment stopped and waited for a person. It also stopped the move to the single server, which did have to delete things. That time it was applied by hand, in two steps and with the plan reviewed.
- **What would change with more visits**: First, a larger server. Then, several servers with a balancer in front, which would remove the minutes of downtime. As the site already runs on Kubernetes, the application wouldn’t have to be rewritten. There was no load test, so I can’t say how many visits it could take.

## Tools
k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
- [[ci-cd-for-databricks|CI/CD for Databricks]]
