---
id: orderly-platform-shutdown
tipo: proyecto
titulo: Orderly Platform Shutdown
resumen: Back up, verify, turn off and then delete
claves: closing, cierre, cerrar, shut, down, apagar, decommission, offboarding, backup, respaldo, archive, archivo, handover, entrega
origen: pagina
---

# Orderly Platform Shutdown

## What it is
When a project ended, the code had to be handed over, the data kept and the spending stopped. I did it in days: every table was compared with its copy before turning anything off. Dates: 2026.

## The challenge
Turning off is easy. The hard part is not losing data, not leaving visitors in front of an error and not leaving something charging.

## What I did
- I did the inventory, the plan, the backups, the verification and the removal on AWS.
- I moved the data to an open format that can be queried without a server running.
- I counted the rows on both sides, table by table.
- I removed the infrastructure in order, with the same code that created it.

## Architecture, step by step
1. **Take stock**
   - What there is and who owns it: Code, cloud, domain, email and messaging. Next: The code.
2. **Back up**
   - The code (Git): Full copy of each repository, verified before handing it over. Next: The data.
   - The data (RDS → Parquet): It moves to an open format that can still be queried without a server running. Next: Row by row.
3. **Verify**
   - Row by row (Amazon Athena): 45 of 45 tables matched between the original and the copy. Next: First, the visitors.
4. **Turn off**
   - First, the visitors (DNS): The address changes before turning off the server, so nobody finds an error. Next: Then, in order.
   - Then, in order (Terraform): From what depends to what supports. The other way around, it breaks. Next: An archive you can query.
5. **What remains**
   - An archive you can query (S3 + Athena): It costs a few dollars a month and the data is still there.

## Why it is built this way
Back up, verify, turn off and only then delete. Every step before the last one can be undone.

## What was decided and why
- **Change the address before turning off**: So that no visitor finds an error.
- **Remove with code, not by hand**: By hand, something always stays on.

## What went wrong and how it was solved
- **We turned off a server and another one appeared**: The system replaced it, as it was designed to do. The number of servers had to be set to zero.
- **Everything depends on something**: The site read data from the database. That forced the order: first the site, then the data and at the end the account.

## Result
45 of 45 tables matched. The archive can still be queried and costs a few dollars a month.

## Numbers
- **45 / 45** tables verified

## What I learned
Plan the exit from the start: who owns it, who has access and in what format it is handed over.

## Tools
Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
